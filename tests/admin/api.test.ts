/**
 * Chạy backend trên một PostgreSQL tạm (initdb trong thư mục tạm, cổng ngẫu nhiên), không đụng dữ liệu đang có.
 * Không tìm thấy PostgreSQL trên máy thì bỏ qua. Đặt PG_BIN nếu cài ở chỗ khác.
 */
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync } from 'node:fs';
import { mkdtemp, rm, mkdir, writeFile, stat } from 'node:fs/promises';
import type { AddressInfo } from 'node:net';
import { createServer } from 'node:net';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { createApp, purgeExpired } from '../../server/app.ts';
import { asUser, hashPassword, makePool, setup } from '../../server/db.ts';

function findBin() {
  if (process.env.PG_BIN) return process.env.PG_BIN;
  const root = 'C:/Program Files/PostgreSQL';
  if (!existsSync(root)) return null;
  const version = readdirSync(root).sort((a, b) => Number(b) - Number(a)).find((v) => existsSync(`${root}/${v}/bin/initdb.exe`));
  return version ? `${root}/${version}/bin` : null;
}
const bin = findBin();

const freePort = () =>
  new Promise<number>((resolve) => {
    const s = createServer().listen(0, '127.0.0.1', () => {
      const { port } = s.address() as AddressInfo;
      s.close(() => resolve(port));
    });
  });

const JPEG = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 1, 2, 3]);

test('backend phân quyền admin, nhân viên, khách', { skip: !bin && 'không có PostgreSQL', timeout: 180_000 }, async (t) => {
  const dir = await mkdtemp(path.join(tmpdir(), 'pixaid-pg-'));
  const data = path.join(dir, 'data');
  const pgPort = await freePort();
  const run = (name: string, args: string[]) => execFileSync(path.join(bin!, name), args, { stdio: 'ignore' });
  run('initdb', ['-D', data, '-U', 'postgres', '-A', 'trust', '-E', 'UTF8', '--locale=C']);
  run('pg_ctl', ['-D', data, '-o', `-p ${pgPort} -h 127.0.0.1`, '-l', path.join(dir, 'log'), '-w', 'start']);
  const config = { host: '127.0.0.1', port: pgPort, user: 'postgres', database: 'pixaid_test' };
  const pool = makePool(config);
  const uploads = path.join(dir, 'photos');
  const mails: { to: string; text: string }[] = [];
  const server = createApp({ pool, uploads, sendMail: async (m) => void mails.push(m) });
  t.after(async () => {
    server.close();
    await pool.end();
    run('pg_ctl', ['-D', data, '-m', 'immediate', '-w', 'stop']);
    await rm(dir, { recursive: true, force: true, maxRetries: 5 });
  });

  assert.equal(await setup(config), true);
  assert.equal(await setup(config), false, 'chạy lại không đổi gì');
  await pool.query(`insert into users (email, password_hash, role) values ('admin@x.vn', $1, 'admin')`, [await hashPassword('mat-khau-admin')]);
  await new Promise<void>((r) => server.listen(0, '127.0.0.1', r));
  const KEY = 'khoa-test';
  for (const code of ['PX-1', 'PX-2', 'PX-IN-0', 'GIA-MOI', 'HET-GIO', 'MY-ORD', 'PX-MAIL'])
    await pool.query(`insert into order_keys values ($1, encode(sha256($2::bytea), 'hex'))`, [code, KEY]);
  const base = `http://127.0.0.1:${(server.address() as AddressInfo).port}/api`;

  function client() {
    let cookie = '';
    const call = async (method: string, url: string, payload?: unknown, headers: Record<string, string> = {}) => {
      const isForm = payload instanceof FormData;
      const res = await fetch(base + url, {
        method,
        headers: { cookie, ...(payload && !isForm ? { 'content-type': 'application/json' } : {}), ...headers },
        body: isForm ? payload : payload ? JSON.stringify(payload) : undefined,
      });
      const set = res.headers.get('set-cookie');
      if (set) cookie = set.split(';')[0];
      const type = res.headers.get('content-type') ?? '';
      return { status: res.status, set, body: type.includes('json') ? await res.json() : new Uint8Array(await res.arrayBuffer()) };
    };
    return call;
  }
  const [guest, admin, staff, user] = [client(), client(), client(), client()];

  const login = await admin('POST', '/auth/login', { email: 'ADMIN@x.vn', password: 'mat-khau-admin' });
  assert.equal(login.status, 200);
  assert.match(login.set!, /HttpOnly; SameSite=Strict/);
  assert.equal((await guest('POST', '/auth/login', { email: 'admin@x.vn', password: 'sai-mat-khau' })).status, 401);

  assert.equal((await user('POST', '/auth/register', { email: 'u@x.vn', password: 'mat-khau-user', name: 'U', role: 'admin' })).body.role, 'user', 'đăng ký không tự chọn được vai trò');
  assert.equal((await guest('POST', '/auth/register', { email: 'u@x.vn', password: 'mat-khau-user' })).status, 409);

  assert.equal((await admin('POST', '/admin/users', { email: 's@x.vn', password: 'mat-khau-nv', role: 'staff' })).status, 200);
  assert.equal((await staff('POST', '/auth/login', { email: 's@x.vn', password: 'mat-khau-nv' })).body.role, 'staff');

  // đơn của khách: máy chủ tính giá, bỏ qua giá và trạng thái khách gửi
  assert.equal((await guest('POST', '/order-codes')).body.code, 'PX001');
  assert.equal((await guest('POST', '/order-codes')).body.code, 'PX002');
  const order = { key: KEY, code: 'PX-1', docName: 'CCCD', sizeLabel: '3x4', plan: 'startup', qty: 2, delivery: 'digital', total: 1, status: 'paid' };
  assert.equal((await guest('POST', '/orders', order)).status, 200);
  assert.equal((await guest('POST', '/orders', order)).status, 409);
  assert.equal((await guest('POST', '/orders', { ...order, code: 'PX-2', qty: -1 })).status, 400);

  const form = (meta: object, files: Record<string, Uint8Array>) => {
    const f = new FormData();
    f.set('meta', JSON.stringify(meta));
    for (const [name, bytes] of Object.entries(files)) f.set(name, new Blob([bytes as BlobPart]), name);
    return f;
  };
  const meta = { consent: true, orderKey: KEY, orderCode: 'PX-1', docName: 'CCCD', sizeLabel: '3x4', settings: { a: 1 } };
  assert.equal((await guest('POST', '/photos', form({ ...meta, consent: false }, { original: JPEG, result: JPEG }))).status, 400, 'không đồng ý thì không nhận');
  assert.equal((await guest('POST', '/photos', form(meta, { original: new TextEncoder().encode('<script>'), result: JPEG }))).status, 400);
  const sent = await guest('POST', '/photos', form(meta, { original: JPEG, result: JPEG }));
  assert.equal(sent.status, 200);
  const id = sent.body.id as string;

  // khách và người dùng thường không xem được gì
  for (const [who, status] of [[guest, 401], [user, 403]] as const) {
    for (const url of ['/photos', `/photos/${id}/files/original`, '/admin/stats', '/admin/users', '/admin/orders', '/admin/audit'])
      assert.equal((await who('GET', url)).status, status, url);
    assert.equal((await who('DELETE', `/photos/${id}`)).status, status);
  }

  // nhân viên: xem và sửa, không vào phần admin, không xóa
  assert.equal((await staff('GET', '/photos')).body.length, 1);
  assert.deepEqual((await staff('GET', `/photos/${id}/files/original`)).body, JPEG);
  assert.equal((await staff('GET', `/photos/${id}/files/..%2f..%2f.env`)).status, 404);
  assert.equal((await staff('PUT', `/photos/${id}/edit`, form({ settings: { b: 2 } }, { edited: JPEG }))).status, 200);
  const [row] = (await staff('GET', '/photos')).body;
  assert.deepEqual(row.settings, { a: 1, edited: { b: 2 } });
  assert.ok(row.edited_at);
  assert.equal((await staff('PUT', `/photos/${id}/edit`, form({ settings: { b: 3 } }, { edited: JPEG }))).status, 409, 'đã sửa thì khóa');
  for (const url of ['/admin/stats', '/admin/users', '/admin/orders', '/admin/audit']) assert.equal((await staff('GET', url)).status, 403);
  assert.equal((await staff('DELETE', `/photos/${id}`)).status, 403);
  assert.equal((await staff('PUT', `/photos/${id}/edit`, form({ settings: {} }, { edited: JPEG }), { 'sec-fetch-site': 'cross-site' })).status, 403);

  // luật theo hàng vẫn chặn dù mã backend có sót kiểm tra
  const staffId = (await staff('GET', '/auth/me')).body.id;
  assert.equal((await asUser(pool, staffId, (q) => q.query('select * from orders'))).rowCount, 0);
  await assert.rejects(asUser(pool, staffId, (q) => q.query(`update users set role = 'admin' where id = $1`, [staffId])), /Không thể tự đổi quyền/);
  assert.equal((await asUser(pool, staffId, (q) => q.query(`update users set role = 'admin' where id <> $1`, [staffId]))).rowCount, 0);
  await assert.rejects(asUser(pool, staffId, (q) => q.query('select password_hash from users')), /permission denied/);
  await assert.rejects(asUser(pool, null, (q) => q.query('select * from photos')), /permission denied/);

  // số liệu: chỉ tính tiền sau khi admin xác nhận
  const visitor = '00000000-0000-4000-8000-000000000001';
  for (const kind of ['visit', 'visit', 'photo_created', 'photo_saved', 'saved_file', 'saved_print']) assert.equal((await guest('POST', '/events', { kind, visitor })).status, 200);
  assert.equal((await admin('GET', '/admin/stats')).body.revenue, 0);
  assert.equal((await admin('PATCH', '/admin/orders/PX-1', { status: 'paid' })).status, 200);
  assert.deepEqual((await admin('GET', '/admin/stats?days=7')).body, { revenue: 20000, pending: 0, visitors: 1, creators: 1, created: 1, stored: 1 });

  // đơn hàng phân trang, tìm kiếm, lọc; khách hàng; chỉ admin được xem
  const found = await admin('GET', '/admin/orders?page=1&size=5&q=cccd&status=paid');
  assert.equal(found.status, 200);
  assert.equal(found.body.total, 1);
  assert.equal(found.body.items[0].code, 'PX-1');
  assert.equal((await admin('GET', '/admin/orders?page=1&status=pending')).body.total, 0);
  assert.equal((await admin('GET', '/admin/orders?page=1&status=hack')).status, 400);
  assert.equal((await guest('POST', '/orders', { key: KEY, code: 'PX-IN-0', docName: 'cccd', sizeLabel: '3x4', plan: 'startup', qty: 1, delivery: 'print' })).status, 400, 'đơn in thiếu địa chỉ');
  assert.equal((await admin('GET', '/admin/orders?page=1&from=2000-01-01&to=2999-12-31')).body.total, 1);
  assert.equal((await admin('GET', '/admin/orders?page=1&to=2000-01-01')).body.total, 0);
  assert.equal((await admin('GET', '/admin/orders?page=1&from=hack')).status, 400);
  assert.equal((await admin('GET', '/admin/orders?page=1&q=%25')).body.total, 0, '% trong ô tìm không phải ký tự đại diện');
  const customers = await admin('GET', '/admin/customers?page=1&q=U@X');
  assert.equal(customers.body.total, 1);
  assert.equal(customers.body.items[0].email, 'u@x.vn');
  assert.equal(customers.body.items[0].orders, 0);
  assert.equal((await admin('GET', '/admin/customers?page=1&q=U@X&from=2000-01-01&to=2999-12-31')).body.total, 1);
  assert.equal((await admin('GET', '/admin/customers?page=1&to=2000-01-01')).body.total, 0);
  assert.equal((await admin('GET', '/admin/customers?page=1&from=hack')).status, 400);
  const customerId = customers.body.items[0].id as string;
  const detail = await admin('GET', `/admin/customers/${customerId}`);
  assert.equal(detail.status, 200);
  assert.equal(detail.body.user.email, 'u@x.vn');
  assert.equal((await admin('GET', '/admin/customers/not-a-uuid')).status, 404);
  assert.equal((await admin('GET', `/admin/customers/${staffId}`)).status, 404, 'chỉ xem khách, không xem nhân viên');
  for (const [who, status] of [[guest, 401], [user, 403], [staff, 403]] as const) {
    assert.equal((await who('GET', '/admin/customers?page=1')).status, status);
    assert.equal((await who('GET', '/admin/orders?page=1')).status, status);
    assert.equal((await who('GET', '/admin/photos?page=1')).status, who === staff ? 200 : status, 'nhân viên có quyền images.view');
  }

  // thư viện ảnh chỉ nhận ảnh đã được duyệt đạt
  const inLibrary = async () => (await admin('GET', '/admin/photos?page=1&q=px-1')).body.total;
  assert.equal(await inLibrary(), 0, 'ảnh chưa kiểm duyệt không vào thư viện');
  assert.equal((await admin('POST', `/admin/quality/${id}`, { verdict: 'redo', reason: 'edges' })).status, 200);
  assert.equal(await inLibrary(), 0, 'ảnh cần chỉnh lại không vào thư viện');
  assert.equal((await admin('POST', `/admin/quality/${id}`, { verdict: 'approved' })).status, 200);

  // thư viện ảnh: tìm, lọc, dung lượng tệp; không lộ nội dung ảnh trong danh sách
  const lib = await admin('GET', '/admin/photos?page=1&q=px-1');
  assert.equal(lib.status, 200);
  assert.equal(lib.body.total, 1);
  assert.equal(lib.body.items[0].id, id);
  assert.equal(lib.body.items[0].status, 'edited', 'nhân viên đã sửa ảnh này');
  assert.equal(lib.body.items[0].files.original, JPEG.length);
  assert.equal(lib.body.items[0].files.cutout, null, 'tệp không có thì null');
  assert.deepEqual(lib.body.sizes, ['3x4']);
  assert.equal((await admin('GET', '/admin/photos?page=1&status=stored')).body.total, 0);
  assert.equal((await admin('GET', '/admin/photos?page=1&status=expired')).status, 400, 'ảnh quá hạn tự xóa nên không còn bộ lọc này');
  assert.equal((await admin('GET', '/admin/photos?page=1&label=4x6')).body.total, 0);
  assert.equal((await admin('GET', '/admin/photos?page=1&order=PX-1')).body.total, 1);
  assert.equal((await admin('GET', '/admin/photos?page=1&size=10&order=PX-1')).body.total, 1, 'số ảnh mỗi trang không được lọc theo kích thước ảnh');
  assert.equal((await admin('GET', '/admin/photos?page=1&from=2999-01-01')).body.total, 0);
  assert.equal((await admin('GET', '/admin/photos?page=1&from=khong-phai-ngay')).status, 400);
  assert.equal((await admin('GET', '/admin/photos?page=1&status=hack')).status, 400);

  // báo cáo cho trang Tổng quan
  const report = (await admin('GET', '/admin/report')).body;
  assert.equal(report.series.length, 30);
  const sum = (key: string) => report.series.reduce((n: number, d: Record<string, number>) => n + d[key], 0);
  assert.deepEqual([sum('revenue'), sum('orders'), sum('paidOrders'), sum('visitors')], [20000, 1, 1, 1]);
  assert.deepEqual(report.docs, [{ doc: 'CCCD', size: '3x4', orders: 1, qty: 2, revenue: 20000, pending: 0, paidOrders: 1 }]);
  assert.equal(report.split.paid, 1);
  assert.equal(report.people.staff, 1);
  assert.deepEqual(report.totals, { revenueToday: 20000, revenueMonth: 20000, users: 1, buyers: 0 }, 'doanh thu hôm nay, tháng này và tổng khách');
  assert.equal(sum('newUsers'), 1, 'u@x.vn đăng ký hôm nay; admin và nhân viên không tính là khách mới');
  assert.equal((await admin('GET', '/admin/report?plan=pro')).body.split.paid, 0);
  assert.ok((await admin('GET', '/admin/report?from=2026-01-01&to=2026-12-31')).body.series.length <= 12);
  assert.equal((await admin('GET', "/admin/report?from=x'&to=y")).status, 200);
  assert.equal((await staff('GET', '/admin/report')).status, 403);

  // quản lý tài khoản
  const people = (await admin('GET', '/admin/users')).body as { id: string; email: string }[];
  assert.ok(people.every((p) => !('password_hash' in p)));
  const adminId = people.find((p) => p.email === 'admin@x.vn')!.id;
  assert.equal((await admin('PATCH', `/admin/users/${adminId}`, { locked: true })).status, 400, 'không tự khóa mình');
  assert.equal((await admin('PATCH', `/admin/users/${staffId}`, { password: 'mat-khau-moi' })).status, 200);
  assert.equal((await staff('GET', '/photos')).status, 401, 'đổi mật khẩu thì phiên cũ hết hiệu lực');
  assert.equal((await staff('POST', '/auth/login', { email: 's@x.vn', password: 'mat-khau-moi' })).status, 200);
  assert.equal((await admin('PATCH', `/admin/users/${staffId}`, { locked: true })).status, 200);
  assert.equal((await staff('GET', '/photos')).status, 401);
  assert.equal((await staff('POST', '/auth/login', { email: 's@x.vn', password: 'mat-khau-moi' })).status, 401);

  assert.equal((await admin('DELETE', `/photos/${id}`)).status, 200);
  assert.equal(existsSync(path.join(uploads, id)), false, 'tệp ảnh bị xóa cùng bản ghi');
  const actions = ((await admin('GET', '/admin/audit')).body as { action: string }[]).map((l) => l.action);
  for (const a of ['order:paid', 'photo:view', 'photo:edit', 'photo:delete', 'user:staff:locked', 'user:staff:password']) assert.ok(actions.includes(a), a);

  // phân quyền theo vai trò và theo từng quyền
  const [boss, help] = [client(), client()];
  await pool.query(`insert into users (email, password_hash, role) values ('boss@x.vn', $1, 'super_admin')`, [await hashPassword('mat-khau-boss')]);
  assert.equal((await boss('POST', '/auth/login', { email: 'boss@x.vn', password: 'mat-khau-boss' })).status, 200);
  assert.equal((await admin('POST', '/admin/users', { email: 'h@x.vn', password: 'mat-khau-hotro', role: 'support' })).status, 200);
  assert.equal((await admin('POST', '/admin/users', { email: 'a2@x.vn', password: 'mat-khau-a2', role: 'admin' })).status, 403, 'admin không tạo được admin');
  assert.equal((await admin('POST', '/admin/users', { email: 'a2@x.vn', password: 'mat-khau-a2', role: 'root' })).status, 400, 'vai trò lạ');
  assert.equal((await boss('POST', '/admin/users', { email: 'a2@x.vn', password: 'mat-khau-a2', role: 'admin' })).status, 200);
  const staffList = (await boss('GET', '/admin/users')).body as { id: string; email: string; role: string }[];
  const idOf = (e: string) => staffList.find((p) => p.email === e)!.id;
  assert.equal((await admin('PATCH', `/admin/users/${idOf('a2@x.vn')}`, { locked: true })).status, 403, 'admin không sửa admin khác');
  assert.equal((await admin('PATCH', `/admin/users/${idOf('h@x.vn')}`, { role: 'admin' })).status, 403, 'admin không nâng ai lên admin');
  assert.equal((await boss('PATCH', `/admin/users/${idOf('a2@x.vn')}`, { locked: true })).status, 200);

  assert.equal((await help('POST', '/auth/login', { email: 'h@x.vn', password: 'mat-khau-hotro' })).body.role, 'support');
  assert.ok((await help('GET', '/auth/me')).body.perms.includes('orders.view'));
  assert.equal((await help('GET', '/admin/orders?page=1')).status, 200, 'hỗ trợ xem được đơn');
  assert.equal((await help('PATCH', '/admin/orders/PX-1', { status: 'done' })).status, 403, 'hỗ trợ không sửa đơn');
  assert.equal((await help('GET', '/admin/audit')).status, 403);
  assert.equal((await help('GET', '/admin/users')).status, 403);
  assert.equal((await help('GET', `/photos/${id}/files/original`)).status, 403, 'hỗ trợ không xem ảnh gốc');

  // ma trận quyền: chỉ Super Admin đổi, đổi xong có hiệu lực ngay
  assert.equal((await admin('GET', '/admin/permissions')).status, 200);
  assert.equal((await admin('PUT', '/admin/permissions', { role: 'support', module: 'orders', action: 'update', granted: true })).status, 403);
  assert.equal((await boss('PUT', '/admin/permissions', { role: 'support', module: 'orders', action: 'update', granted: true })).status, 200);
  assert.equal((await help('PATCH', '/admin/orders/PX-1', { status: 'done' })).status, 200);
  assert.equal((await help('PATCH', '/admin/orders/PX-1', { status: 'refunded' })).status, 403, 'hoàn tiền cần quyền riêng');
  assert.equal((await boss('PUT', '/admin/permissions', { role: 'support', module: 'orders', action: 'nope', granted: true })).status >= 400, true);
  const logs = ((await boss('GET', '/admin/audit')).body as { action: string }[]).map((l) => l.action);
  assert.ok(logs.some((l) => l.startsWith('perm:grant')));

  // xóa tài khoản nội bộ: chỉ Super Admin, không tự xóa, tài khoản đã có lịch sử thì chỉ khóa
  assert.equal((await boss('POST', '/admin/users', { email: 'xoa@pixaid.test', password: 'mat-khau-thu-123', role: 'staff' })).status, 200);
  const team = (await boss('GET', '/admin/users')).body as { id: string; email: string }[];
  const teamId = (mail: string) => team.find((u) => u.email === mail)!.id;
  assert.equal((await help('DELETE', `/admin/users/${teamId('xoa@pixaid.test')}`)).status, 403);
  assert.equal((await boss('DELETE', `/admin/users/${(await boss('GET', '/auth/me')).body.id}`)).status, 400);
  assert.equal((await boss('DELETE', `/admin/users/${teamId('xoa@pixaid.test')}`)).status, 200);
  assert.equal((await boss('DELETE', `/admin/users/${teamId('xoa@pixaid.test')}`)).status, 404);

  // cấu hình: khách xem được, chỉ Super Admin đổi, giá mới áp cho đơn đặt sau đó
  const shop = (await guest('GET', '/settings')).body as Record<string, unknown>;
  assert.equal(shop.priceStartup, 10000);
  assert.equal((await help('PUT', '/admin/settings', shop)).status, 403);
  assert.equal((await boss('PUT', '/admin/settings', { ...shop, retentionDays: 31 })).status, 400);
  assert.equal((await boss('PUT', '/admin/settings', { ...shop, bankAccount: 'abc' })).status, 400);
  assert.equal((await boss('PUT', '/admin/settings', { ...shop, priceStartup: 35000, retentionDays: 7 })).status, 200);
  assert.equal((await guest('POST', '/orders', { key: KEY, code: 'GIA-MOI', docName: 'CCCD', sizeLabel: '3x4', plan: 'startup', qty: 2, delivery: 'digital' })).status, 200);
  assert.equal((await guest('GET', '/orders/GIA-MOI/status')).body.total, 70000);
  assert.equal((await boss('PUT', '/admin/settings', shop)).status, 200);
  await pool.query("delete from orders where code = 'GIA-MOI'");
  // đơn chờ chuyển khoản được giữ 15 phút rồi tự hủy
  // đơn chờ chuyển khoản được giữ 15 phút rồi tự hủy; nhân viên vẫn đổi lại thành đã thanh toán nếu khách chuyển muộn
  assert.equal((await guest('POST', '/orders', { key: KEY, code: 'HET-GIO', docName: 'CCCD', sizeLabel: '3x4', plan: 'startup', qty: 1, delivery: 'digital' })).status, 200);
  const fresh = (await guest('GET', '/orders/HET-GIO/status')).body as { status: string; secondsLeft: number };
  assert.equal(fresh.status, 'pending');
  assert.ok(fresh.secondsLeft > 14 * 60 && fresh.secondsLeft <= 15 * 60);
  await pool.query("update orders set created_at = now() - interval '16 minutes' where code = 'HET-GIO'");
  const late = (await guest('GET', '/orders/HET-GIO/status')).body as { status: string; secondsLeft: number };
  assert.equal(late.status, 'cancelled');
  assert.equal(late.secondsLeft, 0);
  await pool.query("delete from orders where code = 'HET-GIO'");

  // giỏ hàng của tài khoản: chỉ chủ đơn thấy đơn của mình
  assert.equal((await guest('GET', '/my-orders')).status, 401);
  assert.equal((await user('POST', '/orders', { key: KEY, code: 'MY-ORD', docName: 'CCCD', sizeLabel: '3x4', plan: 'startup', qty: 1, delivery: 'digital' })).status, 200);
  const cart = (await user('GET', '/my-orders')).body as { code: string; status: string; secondsLeft: number }[];
  assert.deepEqual(cart.map((o) => [o.code, o.status]), [['MY-ORD', 'pending']]);
  assert.ok(cart[0].secondsLeft > 0);
  assert.equal(((await admin('GET', '/my-orders')).body as unknown[]).length, 0, 'đơn của khách không hiện ở tài khoản khác');
  await pool.query("delete from orders where code = 'MY-ORD'");

  // danh mục ảnh: khách đọc được, chỉ Admin đổi, giá trị sai bị từ chối
  const list = (await guest('GET', '/catalog')).body as Record<string, unknown>;
  assert.deepEqual(list.sizes, []);
  assert.equal((await help('PUT', '/admin/catalog', list)).status, 403);
  assert.equal((await boss('PUT', '/admin/catalog', { ...list, backgrounds: [{ id: 'c1', label: 'Sai', color: 'red' }] })).status, 400);
  assert.equal((await boss('PUT', '/admin/catalog', { ...list, sizes: [{ label: 'to', wMm: 999, hMm: 40 }] })).status, 400);
  assert.equal((await boss('PUT', '/admin/catalog', { ...list, sizes: [{ label: '25×35 mm', wMm: 25, hMm: 35 }] })).status, 200);
  assert.equal(((await guest('GET', '/catalog')).body as { sizes: unknown[] }).sizes.length, 1);

  // sổ giao dịch: ghi khi đơn nhận tiền và khi hoàn tiền, chỉ người có payments.view đọc được
  assert.equal((await help('GET', '/admin/payments?page=1')).status, 403);
  assert.equal((await guest('GET', '/admin/payments?page=1')).status, 401);
  let ledger = (await admin('GET', '/admin/payments?page=1')).body;
  assert.equal(ledger.total, 1, 'PX-1 đã nhận tiền một lần, chuyển sang hoàn thành không ghi thêm');
  assert.deepEqual([ledger.items[0].kind, ledger.items[0].amount, ledger.items[0].method, ledger.items[0].backfilled], ['payment', 20000, 'manual', false]);
  assert.equal(ledger.items[0].actor_email, 'admin@x.vn');
  assert.deepEqual(ledger.summary, { received: 20000, refunded: 0, net: 20000, refunds: 0, allCount: 1, refundCount: 0 });
  assert.equal((await boss('PATCH', '/admin/orders/PX-1', { status: 'refunded' })).status, 200);
  ledger = (await admin('GET', '/admin/payments?page=1')).body;
  assert.deepEqual(ledger.items.map((i: { kind: string }) => i.kind), ['refund', 'payment']);
  assert.deepEqual(ledger.summary, { received: 20000, refunded: 20000, net: 0, refunds: 1, allCount: 2, refundCount: 1 });
  assert.equal((await admin('GET', '/admin/payments?page=1&kind=refund')).body.total, 1);
  assert.equal((await admin('GET', '/admin/payments?page=1&q=px-1')).body.total, 2);
  assert.equal((await admin('GET', '/admin/payments?page=1&q=khong-co')).body.total, 0);
  assert.equal((await admin('GET', '/admin/payments?page=1&kind=hack')).status, 400);
  assert.equal((await admin('GET', '/admin/payments?page=1&from=2999-01-01')).body.total, 0);
  await assert.rejects(pool.query('delete from payments'), /Sổ giao dịch/);

  // kết quả xử lý AI: khách ẩn danh gửi được, chỉ người có ai.view đọc được
  const sendRun = (o: object) => guest('POST', '/ai-runs', { engine: 'mediapipe-test', docName: 'CCCD', sizeLabel: '3x4', durationMs: 1200, ...o });
  assert.equal((await sendRun({ outcome: 'ok' })).status, 200);
  assert.equal((await sendRun({ outcome: 'ok', durationMs: 3000 })).status, 200);
  assert.equal((await sendRun({ outcome: 'fallback', cause: 'no_cutout' })).status, 200);
  assert.equal((await sendRun({ outcome: 'error', cause: 'exception', durationMs: 99999999 })).status, 200, 'thời gian quá lớn được cắt về giới hạn');
  assert.equal((await sendRun({ outcome: 'ok', cause: 'exception' })).status, 400, 'thành công thì không có nguyên nhân');
  assert.equal((await sendRun({ outcome: 'error' })).status, 400, 'lỗi thì phải có nguyên nhân');
  assert.equal((await sendRun({ outcome: 'hack', cause: 'exception' })).status, 400);
  assert.equal((await sendRun({ outcome: 'ok', durationMs: 'x' })).status, 400);
  assert.equal((await guest('GET', '/admin/ai')).status, 401);
  assert.equal((await help('GET', '/admin/ai')).status, 403);
  const ai = (await admin('GET', '/admin/ai')).body;
  assert.deepEqual([ai.summary.total, ai.summary.ok, ai.summary.fallback, ai.summary.error], [4, 2, 1, 1]);
  assert.equal(ai.summary.avg_ms, Math.round((1200 + 3000 + 1200 + 600000) / 4));
  assert.deepEqual(ai.causes.map((c: { cause: string }) => c.cause).sort(), ['exception', 'no_cutout']);
  assert.equal(ai.engines[0].engine, 'mediapipe-test');
  assert.equal(ai.recent.length, 2);
  assert.equal((await admin('GET', '/admin/ai?from=2999-01-01')).body.summary.total, 0);
  assert.equal((await admin('GET', '/admin/ai?from=x')).status, 400);
  await assert.rejects(pool.query('delete from ai_runs'), /Nhật ký xử lý AI/);
  await assert.rejects(asUser(pool, null, (q) => q.query('select * from ai_runs')), /permission denied/);

  // kiểm duyệt ảnh: ảnh mới là chờ kiểm duyệt; lịch sử chỉ thêm, dòng mới nhất là trạng thái hiện tại
  const reviewed = await guest('POST', '/photos', form({ ...meta, orderCode: 'PX-1' }, { original: JPEG, result: JPEG }));
  assert.equal(reviewed.status, 200);
  const rid = reviewed.body.id as string;
  // ảnh chỉ vào hàng kiểm duyệt khi đơn đã thanh toán
  await pool.query("update orders set status = 'pending' where code = 'PX-1'");
  assert.equal((await admin('GET', '/admin/quality')).body.total, 0, 'đơn chưa thanh toán thì chưa kiểm duyệt');
  await pool.query("update orders set status = 'paid' where code = 'PX-1'");
  assert.equal((await guest('GET', '/admin/quality')).status, 401);
  assert.equal((await help('GET', '/admin/quality')).status, 403);
  let queue = (await admin('GET', '/admin/quality')).body;
  assert.deepEqual([queue.total, queue.items[0].id, queue.items[0].verdict], [1, rid, null]);
  assert.deepEqual([queue.summary.pending, queue.summary.approved, queue.summary.rejected, queue.summary.avg_wait_hours], [1, 0, 0, 0]);
  assert.equal((await admin('POST', `/admin/quality/${rid}`, { verdict: 'rejected' })).status, 400, 'từ chối phải có lý do');
  assert.equal((await admin('POST', `/admin/quality/${rid}`, { verdict: 'rejected', reason: 'hack' })).status, 400);
  assert.equal((await admin('POST', `/admin/quality/${rid}`, { verdict: 'hack' })).status, 400);
  assert.equal((await admin('POST', '/admin/quality/00000000-0000-4000-8000-000000000009', { verdict: 'approved' })).status, 404);
  assert.equal((await help('POST', `/admin/quality/${rid}`, { verdict: 'approved' })).status, 403);
  assert.equal((await admin('POST', `/admin/quality/${rid}`, { verdict: 'rejected', reason: 'blurry', note: 'Mờ viền tóc' })).status, 200);
  assert.equal((await admin('GET', '/admin/quality')).body.total, 0, 'đã kiểm duyệt thì không còn chờ');
  queue = (await admin('GET', '/admin/quality?status=rejected')).body;
  assert.deepEqual([queue.total, queue.items[0].reason, queue.items[0].note, queue.items[0].reviewer_email, queue.items[0].reviews], [1, 'blurry', 'Mờ viền tóc', 'admin@x.vn', 1]);
  assert.equal((await admin('POST', `/admin/quality/${rid}`, { verdict: 'redo', reason: 'edges' })).status, 200);
  assert.equal((await admin('POST', `/admin/quality/${rid}`, { verdict: 'approved', reason: 'blurry' })).status, 200, 'đạt thì bỏ qua lý do');
  queue = (await admin('GET', '/admin/quality?status=all')).body;
  assert.deepEqual([queue.items[0].verdict, queue.items[0].reason, queue.items[0].reviews], ['approved', null, 3]);
  assert.deepEqual([queue.summary.pending, queue.summary.approved, queue.summary.rejected, queue.summary.redo], [0, 1, 0, 0], 'chỉ tính dòng mới nhất');
  assert.ok(queue.summary.avg_wait_hours >= 0);
  const history = (await admin('GET', `/admin/quality/${rid}`)).body as { verdict: string }[];
  assert.deepEqual(history.map((h) => h.verdict), ['approved', 'redo', 'rejected']);
  assert.equal((await admin('GET', '/admin/quality?status=hack')).status, 400);
  assert.equal((await admin('GET', '/admin/quality?status=all&q=khong-co-gi')).body.total, 0);
  assert.ok(((await boss('GET', '/admin/audit')).body as { action: string }[]).some((l) => l.action === 'review:approved'));
  await assert.rejects(pool.query(`update photo_reviews set verdict = 'approved'`), /Lịch sử kiểm duyệt/);
  assert.equal((await boss('DELETE', `/photos/${rid}`)).status, 200);
  assert.equal((await pool.query('select count(*)::int as n from photo_reviews')).rows[0].n, 0, 'xóa ảnh thì lịch sử đi theo');

  // nhật ký không sửa, không xóa được, kể cả bằng SQL của admin
  await assert.rejects(pool.query('delete from audit_log'), /Nhật ký/);
  await assert.rejects(pool.query(`update audit_log set action = 'x'`), /Nhật ký/);

  await admin('POST', '/auth/logout');
  assert.equal((await admin('GET', '/admin/stats')).status, 401);

  // ảnh quá hạn lưu: hệ thống tự xóa cả dữ liệu lẫn tệp, ảnh còn hạn giữ nguyên
  const before = (await pool.query('select id from photos')).rows.length;
  assert.equal(await purgeExpired(pool, uploads), 0, 'chưa ảnh nào quá hạn');
  const old = '00000000-0000-4000-8000-0000000000aa';
  await pool.query(`insert into photos (id, doc_name, size_label, settings, expires_at) values ($1, 'cccd', '3x4', '{}', now() - interval '1 day')`, [old]);
  await mkdir(path.join(uploads, old), { recursive: true });
  await writeFile(path.join(uploads, old, 'original'), JPEG);
  assert.equal(await purgeExpired(pool, uploads), 1);
  await assert.rejects(stat(path.join(uploads, old)), 'tệp trên đĩa cũng phải mất');
  assert.equal((await pool.query('select id from photos')).rows.length, before);
  assert.equal((await pool.query("select 1 from audit_log where action = 'photo:delete' and target = $1 and actor is null", [old])).rowCount, 1);

  // vòng duyệt: cần chỉnh lại -> nhân viên sửa -> quay lại hàng chờ -> đạt thì vào thư viện
  const loop = '00000000-0000-4000-8000-0000000000bb';
  await pool.query(`insert into photos (id, order_code, doc_name, size_label, settings) values ($1, 'PX-1', 'cccd', '3x4', '{}')`, [loop]);
  const mine = async (status: string) => (await boss('GET', `/admin/quality?status=${status}&q=${loop}`)).body.total;
  const staffView = async () => ((await boss('GET', '/photos')).body as { id: string; needs_fix: boolean }[]).find((p) => p.id === loop)!.needs_fix;
  assert.equal((await boss('POST', `/admin/quality/${loop}`, { verdict: 'redo', reason: 'edges' })).status, 200);
  assert.equal(await staffView(), true);
  assert.equal(await mine('redo'), 1);
  await pool.query(`update photos set settings = '{"edited":{}}' where id = $1`, [loop]); // trigger ghi edited_at như khi nhân viên lưu
  assert.equal(await staffView(), false, 'sửa xong thì rời danh sách cần chỉnh');
  assert.equal(await mine('redo'), 0);
  assert.equal(await mine('pending'), 1, 'quay lại hàng chờ duyệt');
  assert.equal((await boss('POST', `/admin/quality/${loop}`, { verdict: 'approved' })).status, 200);
  assert.equal((await boss('GET', `/admin/photos?page=1&q=${loop}`)).body.total, 1);

  // liên hệ khách: nhận số điện thoại hoặc email hợp lệ, từ chối chuỗi khác
  const send = (contact: string) => {
    const form = new FormData();
    form.set('meta', JSON.stringify({ consent: true, docName: 'cccd', sizeLabel: '3x4', settings: {}, contact }));
    form.set('original', new Blob([JPEG]));
    form.set('result', new Blob([JPEG]));
    return fetch(`${base}/photos`, { method: 'POST', body: form });
  };
  assert.equal((await send('khong-hop-le')).status, 400);
  const accepted = await send('0912 345 678');
  assert.equal(accepted.status, 200);
  const sentId = ((await accepted.json()) as { id: string }).id;
  assert.equal((await pool.query('select contact from photos where id = $1', [sentId])).rows[0].contact, '0912345678');
  assert.equal((await boss('GET', `/admin/quality?status=all&q=${sentId}`)).body.total, 0, 'ảnh gói miễn phí không có đơn thì không vào hàng kiểm duyệt');

  // đơn trả phí: khách chờ nhân viên kiểm tra; đạt và đã trả tiền thì xem được ảnh và nhận email một lần
  const guest2 = client();
  assert.equal((await guest2('POST', '/orders', { key: KEY, code: 'PX-MAIL', docName: 'cccd', sizeLabel: '3x4', plan: 'startup', qty: 1, delivery: 'digital' })).status, 200);
  const paidForm = new FormData();
  paidForm.set('meta', JSON.stringify({ consent: true, orderCode: 'PX-MAIL', orderKey: KEY, docName: 'cccd', sizeLabel: '3x4', settings: {}, contact: 'khach@example.test' }));
  paidForm.set('original', new Blob([JPEG]));
  paidForm.set('result', new Blob([JPEG]));
  const mailId = (await guest2('POST', '/photos', paidForm)).body.id as string;
  const state = async () => (await guest2('GET', `/photos/${mailId}/delivery`)).body.verdict;
  const file = async () => (await guest2('GET', `/photos/${mailId}/delivery/file`)).status;
  const settle = () => new Promise((r) => setTimeout(r, 300));
  assert.equal(await state(), 'pending');
  assert.equal(await file(), 403);
  assert.equal((await boss('POST', `/admin/quality/${mailId}`, { verdict: 'approved' })).status, 200);
  await settle();
  assert.equal(await state(), 'approved');
  assert.equal(await file(), 403, 'chưa trả tiền thì chưa giao ảnh');
  assert.equal(mails.length, 0);
  assert.equal((await boss('PATCH', '/admin/orders/PX-MAIL', { status: 'paid' })).status, 200);
  await settle();
  assert.equal(await file(), 200);
  assert.deepEqual(mails.map((m) => m.to), ['khach@example.test']);
  await boss('POST', `/admin/quality/${mailId}`, { verdict: 'approved' });
  await settle();
  assert.equal(mails.length, 1, 'không gửi lại');
  // khách yêu cầu sửa ảnh đã đạt: phải có ghi chú, rời thư viện, sang danh sách cần chỉnh, đạt lại thì gửi bản mới
  assert.equal((await boss('POST', `/admin/quality/${mailId}`, { verdict: 'redo', reason: 'customer' })).status, 400);
  assert.equal((await boss('POST', `/admin/quality/${mailId}`, { verdict: 'redo', reason: 'customer', note: 'đổi nền' })).status, 200);
  assert.equal((await boss('GET', `/admin/photos?page=1&q=${mailId}`)).body.total, 0);
  assert.equal(((await boss('GET', '/photos')).body as { id: string; needs_fix: boolean }[]).find((p) => p.id === mailId)!.needs_fix, true);
  await boss('POST', `/admin/quality/${mailId}`, { verdict: 'approved' });
  await settle();
  assert.equal(mails.length, 2);
  assert.equal((await guest2('GET', `/photos/${mailId}/files/result`)).status, 401, 'đường dẫn của nhân viên vẫn cần đăng nhập');

  // mã đơn không kèm đúng khóa thì không tạo đơn hay gắn ảnh được
  const stranger = client();
  assert.equal((await stranger('POST', '/orders', { code: 'PX-1', docName: 'a', sizeLabel: '3x4', plan: 'startup', qty: 1, delivery: 'digital' })).status, 403);
  assert.equal((await stranger('POST', '/photos', form({ ...meta, orderCode: 'PX-MAIL', orderKey: 'sai' }, { original: JPEG, result: JPEG }))).status, 403);
  const issued = (await stranger('POST', '/order-codes')).body as { code: string; key: string };
  assert.equal((await stranger('POST', '/orders', { ...issued, docName: 'a', sizeLabel: '3x4', plan: 'startup', qty: 1, delivery: 'digital' })).status, 200);

  // quên mật khẩu: liên kết dùng một lần, tài khoản nhân viên không dùng được
  await stranger('POST', '/auth/register', { email: 'quen@example.test', password: 'mat-khau-cu-123' });
  const mailCount = mails.length;
  assert.equal((await stranger('POST', '/auth/forgot', { email: 'admin@x.vn' })).status, 200);
  assert.equal((await stranger('POST', '/auth/forgot', { email: 'quen@example.test' })).status, 200);
  assert.equal(mails.length, mailCount + 1);
  const token = /token=([0-9a-f]+)/.exec(mails.at(-1)!.text)![1];
  assert.equal((await stranger('POST', '/auth/reset', { token, password: 'mat-khau-moi-123' })).status, 200);
  assert.equal((await stranger('POST', '/auth/reset', { token, password: 'mat-khau-moi-456' })).status, 400);
  assert.equal((await stranger('POST', '/auth/login', { email: 'quen@example.test', password: 'mat-khau-moi-123' })).status, 200);
});
