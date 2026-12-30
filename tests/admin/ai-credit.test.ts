/** Lượt AI: ba lượt thử, sau đó phải có đơn đã nhận tiền. Chạy trên PostgreSQL tạm, AI giả. */
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync } from 'node:fs';
import { mkdtemp, rm } from 'node:fs/promises';
import { createServer, type AddressInfo } from 'node:net';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { createApp } from '../../server/app.ts';
import { makePool, setup } from '../../server/db.ts';

const root = 'C:/Program Files/PostgreSQL';
const version = existsSync(root) ? readdirSync(root).sort((a, b) => Number(b) - Number(a)).find((v) => existsSync(`${root}/${v}/bin/initdb.exe`)) : undefined;
const bin = process.env.PG_BIN || (version ? `${root}/${version}/bin` : null);
const freePort = () =>
  new Promise<number>((ok) => {
    const s = createServer().listen(0, '127.0.0.1', () => {
      const { port } = s.address() as AddressInfo;
      s.close(() => ok(port));
    });
  });
const JPEG = new Uint8Array([0xff, 0xd8, 0xff, 0xe0, 1, 2, 3]);
// bài này gọi AI nhiều hơn trần theo giờ
process.env.AI_HOURLY_LIMIT = '100';

test('AI: ba lượt thử, lượt sau phải trả tiền', { skip: !bin && 'không có PostgreSQL', timeout: 180_000 }, async (t) => {
  const dir = await mkdtemp(path.join(tmpdir(), 'pixaid-pg-'));
  const data = path.join(dir, 'data');
  const port = await freePort();
  const run = (name: string, args: string[]) => execFileSync(path.join(bin!, name), args, { stdio: 'ignore' });
  run('initdb', ['-D', data, '-U', 'postgres', '-A', 'trust', '-E', 'UTF8', '--locale=C']);
  run('pg_ctl', ['-D', data, '-o', `-p ${port} -h 127.0.0.1`, '-l', path.join(dir, 'log'), '-w', 'start']);
  const config = { host: '127.0.0.1', port, user: 'postgres', database: 'pixaid_test' };
  const pool = makePool(config);
  let broken = false;
  const server = createApp({
    pool,
    uploads: path.join(dir, 'photos'),
    dress: async () => {
      if (broken) throw new Error('AI hỏng');
      return Buffer.from('png');
    },
  });
  t.after(async () => {
    server.close();
    await pool.end();
    run('pg_ctl', ['-D', data, '-m', 'immediate', '-w', 'stop']);
    await rm(dir, { recursive: true, force: true, maxRetries: 5 });
  });
  await setup(config);
  await new Promise<void>((r) => server.listen(0, '127.0.0.1', r));
  const base = `http://127.0.0.1:${(server.address() as AddressInfo).port}/api`;

  let cookie = '';
  const ai = async (headers: Record<string, string> = {}) => {
    const res = await fetch(`${base}/ai/outfit?style=shirt-white`, { method: 'POST', headers: { cookie, 'content-type': 'image/jpeg', ...headers }, body: JPEG });
    cookie = res.headers.get('set-cookie')?.split(';')[0] ?? cookie;
    await res.arrayBuffer();
    return { status: res.status, paid: res.headers.get('x-ai-paid') };
  };
  const json = async (url: string, payload?: unknown) => {
    const res = await fetch(base + url, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(payload ?? {}) });
    return { status: res.status, body: (await res.json()) as any };
  };

  // AI lỗi không mất lượt thử
  broken = true;
  assert.equal((await ai()).status, 500);
  broken = false;
  assert.deepEqual(await ai(), { status: 200, paid: '0' });
  assert.deepEqual(await ai(), { status: 200, paid: '0' });
  assert.deepEqual(await ai(), { status: 200, paid: '0' });
  assert.equal((await ai()).status, 402);

  const { body: id } = await json('/order-codes');
  const order = { ...id, docName: 'CCCD', sizeLabel: '3x4', plan: 'startup', qty: 1, delivery: 'digital', aiCredit: true };
  assert.equal((await json('/orders', { ...order, qty: 2 })).status, 400);
  assert.equal((await json('/orders', order)).status, 200);
  const credit = { 'x-order-code': id.code, 'x-order-key': id.key };
  assert.equal((await pool.query('select total from orders where code = $1', [id.code])).rows[0].total, 15000);
  const { body: review } = await json('/order-codes');
  assert.equal((await json('/orders', { ...review, docName: 'CCCD', sizeLabel: '3x4', plan: 'startup', qty: 1, delivery: 'digital', aiOutfit: true })).status, 200);
  assert.equal((await pool.query('select total from orders where code = $1', [review.code])).rows[0].total, 25000, 'thay trang phục 15k + kiểm duyệt 10k');
  assert.equal((await ai(credit)).status, 402, 'chưa nhận tiền');
  await pool.query("update orders set status = 'paid' where code = $1", [id.code]);
  assert.equal((await ai({ ...credit, 'x-order-key': 'sai' })).status, 403);
  assert.deepEqual(await ai(credit), { status: 200, paid: '1' });
  assert.equal((await ai(credit)).status, 402, 'một đơn một lượt');

  // đã trả tiền thay trang phục thì đơn Trọn gói được trừ, chỉ một lần
  const owed = async () => (await json(`/orders/${id.code}/credit`, { key: id.key })).body.amount;
  assert.equal(await owed(), 15000);
  const full = { docName: 'CCCD', sizeLabel: '3x4', plan: 'pro', qty: 1, delivery: 'print', address: '12 Lý Thường Kiệt, Hà Nội', outfitCode: id.code, outfitKey: id.key };
  const { body: pro } = await json('/order-codes');
  assert.equal((await json('/orders', { ...pro, ...full, outfitKey: 'sai' })).status, 403);
  assert.equal((await json('/orders', { ...pro, ...full })).status, 200);
  const row = (await pool.query('select total, (select price_pro + print_fee + ship_fee from app_settings) as full from orders where code = $1', [pro.code])).rows[0];
  assert.equal(row.total, row.full - 15000);
  assert.equal(await owed(), 0);
  const { body: again } = await json('/order-codes');
  assert.equal((await json('/orders', { ...again, ...full })).status, 400, 'đã trừ rồi');
  await pool.query("update orders set status = 'cancelled' where code = $1", [pro.code]);
  assert.equal(await owed(), 15000, 'hủy đơn thì được trừ lại');

  // xóa cookie thử lại được, nhưng tối đa 9 lượt thử mỗi địa chỉ một ngày
  for (const expected of [200, 200, 200, 200, 200, 200, 402]) {
    cookie = '';
    assert.equal((await ai()).status, expected);
  }
});
