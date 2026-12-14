/**
 * API của PixaID: đăng nhập bằng cookie phiên, phân quyền, đơn hàng, ảnh khách đồng ý lưu, số liệu.
 * Quyền được kiểm hai lớp: ở đây (trả 401/403 rõ ràng) và bằng luật theo hàng trong PostgreSQL.
 */
import { createHash, randomBytes, randomUUID } from 'node:crypto';
import { mkdir, readFile, rm, stat, writeFile } from 'node:fs/promises';
import { createServer, type IncomingMessage, type ServerResponse } from 'node:http';
import path from 'node:path';
import type pg from 'pg';
import { asUser, checkPassword, hashPassword } from './db.ts';
import { cleanContact } from '../src/features/upload/contact.ts';
import type { SendMail } from './mail.ts';

type Role = 'user' | 'staff' | 'support' | 'admin' | 'super_admin';
const ROLES: Role[] = ['user', 'staff', 'support', 'admin', 'super_admin'];
const TOP: Role[] = ['admin', 'super_admin'];
interface Account {
  id: string;
  email: string;
  role: Role;
  /** quyền dạng "module.hành động", lấy từ role_permissions; super_admin có tất cả */
  perms: string[];
}

class Fail extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

const COOKIE = 'pixaid_session';
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const FILES = ['original', 'cutout', 'result', 'edited'];
const MB = 1024 * 1024;

const sha = (s: string) => createHash('sha256').update(s).digest('hex');
const text = (v: unknown) => (typeof v === 'string' ? v : '');
const email = (v: unknown) => {
  const e = text(v).trim().toLowerCase();
  if (!/^\S+@\S+\.\S+$/.test(e) || e.length > 200) throw new Fail(400, 'Email không hợp lệ.');
  return e;
};
const password = (v: unknown) => {
  const p = text(v);
  if (p.length < 8 || p.length > 200) throw new Fail(400, 'Mật khẩu cần từ 8 ký tự.');
  return p;
};

/** Nhận diện ảnh theo byte đầu, không tin tên hay loại do trình duyệt khai. */
export function imageType(b: Buffer) {
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return 'image/jpeg';
  if (b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return 'image/png';
  if (b.toString('ascii', 0, 4) === 'RIFF' && b.toString('ascii', 8, 12) === 'WEBP') return 'image/webp';
  return null;
}

/** Giới hạn số lần trong một khoảng thời gian, giữ trong bộ nhớ (đủ cho một máy chủ). */
function limiter(max: number, windowMs: number) {
  const seen = new Map<string, { n: number; until: number }>();
  return (key: string) => {
    const now = Date.now();
    if (seen.size > 10_000) for (const [k, v] of seen) if (v.until < now) seen.delete(k);
    const hit = seen.get(key);
    if (!hit || hit.until < now) seen.set(key, { n: 1, until: now + windowMs });
    else if (++hit.n > max) throw new Fail(429, 'Bạn thử quá nhiều lần. Hãy đợi một lúc.');
  };
}

async function body(req: IncomingMessage, max: number) {
  const parts: Buffer[] = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > max) throw new Fail(413, 'Dữ liệu quá lớn.');
    parts.push(chunk);
  }
  return Buffer.concat(parts);
}

async function json(req: IncomingMessage): Promise<Record<string, unknown>> {
  if (!req.headers['content-type']?.startsWith('application/json')) throw new Fail(415, 'Cần dữ liệu JSON.');
  try {
    const v = JSON.parse((await body(req, MB)).toString('utf8'));
    if (v && typeof v === 'object') return v;
  } catch (e) {
    if (e instanceof Fail) throw e;
  }
  throw new Fail(400, 'Dữ liệu không đọc được.');
}

/** Đọc multipart: trường "meta" là JSON, các trường còn lại là tệp ảnh. */
async function upload(req: IncomingMessage) {
  const raw = await body(req, 30 * MB);
  let form: FormData;
  try {
    form = await new Response(raw, { headers: { 'content-type': req.headers['content-type'] ?? '' } }).formData();
  } catch {
    throw new Fail(400, 'Dữ liệu không đọc được.');
  }
  let meta: Record<string, any>;
  try {
    meta = JSON.parse(String(form.get('meta')));
  } catch {
    throw new Fail(400, 'Thiếu thông tin ảnh.');
  }
  const files = new Map<string, Buffer>();
  for (const [name, value] of form) {
    if (name === 'meta') continue;
    if (typeof value === 'string' || !FILES.includes(name)) throw new Fail(400, 'Tệp không hợp lệ.');
    const data = Buffer.from(await value.arrayBuffer());
    if (!imageType(data) || data.length > 10 * MB) throw new Fail(400, 'Tệp phải là ảnh dưới 10 MB.');
    files.set(name, data);
  }
  return { meta, files };
}

// ngày tính theo giờ Việt Nam
const LOCAL = (column: string) => `(${column} at time zone 'Asia/Ho_Chi_Minh')::date`;

/** Số liệu cho trang Tổng quan. Lọc gói và hình thức nhận chỉ áp cho đơn hàng; lượt truy cập không có hai thông tin đó. */
async function report(client: pg.PoolClient, from: string, to: string, plan: string | null, delivery: string | null) {
  const args = [from, to, plan, delivery];
  const match = '($3::text is null or plan = $3) and ($4::text is null or delivery = $4)';
  const created = `${LOCAL('created_at')} between $1::date and $2::date`;
  const paid = `status in ('paid', 'done')`;
  // quá hai tháng thì gộp theo tháng cho biểu đồ đọc được
  const unit = (Date.parse(to) - Date.parse(from)) / 86400_000 > 62 ? 'month' : 'day';
  const bucket = (column: string) => `date_trunc('${unit}', ${LOCAL(column)}::timestamp)::date`;
  const rows = async (sql: string, values: unknown[] = args) => (await client.query(sql, values)).rows;

  const series = await rows(
    `with buckets as (
       select distinct date_trunc('${unit}', d)::date as b from generate_series($1::date::timestamp, $2::date::timestamp, '1 day') d
     ), o as (
       select ${bucket('created_at')} as b, count(*) as orders, count(*) filter (where ${paid}) as paid_orders,
         count(*) filter (where delivery = 'digital') as digital_orders, count(*) filter (where delivery = 'print') as print_orders,
         count(*) filter (where status = 'cancelled') as cancelled, sum(total) filter (where status = 'pending') as pending,
         sum(total) filter (where status <> 'cancelled' and status <> 'refunded') as ordered
       from orders where ${created} and ${match} group by 1
     ), r as (
       select ${bucket('paid_at')} as b, sum(total) as revenue from orders
       where ${paid} and ${LOCAL('paid_at')} between $1::date and $2::date and ${match} group by 1
     ), e as (
       select ${bucket('created_at')} as b, count(distinct visitor) filter (where kind = 'visit') as visitors,
         count(distinct visitor) filter (where kind = 'photo_created') as creators,
         count(*) filter (where kind = 'photo_created') as created,
         count(distinct visitor) filter (where kind = 'photo_saved') as savers,
         count(*) filter (where kind = 'photo_saved') as saves,
         count(*) filter (where kind in ('saved_file', 'saved_print')) as paid_saves
       from events where ${created} group by 1
     ), n as (
       select ${bucket('created_at')} as b, count(*) as new_users from users where role = 'user' and ${created} group by 1
     )
     select to_char(b, '${unit === 'month' ? 'YYYY-MM' : 'DD/MM'}') as label,
       coalesce(revenue, 0)::int as revenue, coalesce(pending, 0)::int as pending, coalesce(ordered, 0)::int as ordered,
       coalesce(orders, 0)::int as orders, coalesce(paid_orders, 0)::int as "paidOrders", coalesce(digital_orders, 0)::int as "digitalOrders", coalesce(print_orders, 0)::int as "printOrders", coalesce(cancelled, 0)::int as cancelled,
       coalesce(visitors, 0)::int as visitors, coalesce(creators, 0)::int as creators, coalesce(created, 0)::int as created,
       coalesce(new_users, 0)::int as "newUsers", coalesce(savers, 0)::int as savers, coalesce(saves, 0)::int as saves, coalesce(paid_saves, 0)::int as "paidSaves"
     from buckets left join o using (b) left join r using (b) left join e using (b) left join n using (b) order by b`,
  );
  const docs = await rows(
    `select doc_name as doc, size_label as size, count(*)::int as orders, sum(qty)::int as qty,
       coalesce(sum(total) filter (where ${paid}), 0)::int as revenue,
       coalesce(sum(total) filter (where status = 'pending'), 0)::int as pending,
       count(*) filter (where ${paid})::int as "paidOrders"
     from orders where ${created} and ${match} group by 1, 2 order by orders desc, doc limit 50`,
  );
  const [split] = await rows(
    `select count(*) filter (where status = 'pending')::int as pending, count(*) filter (where ${paid})::int as paid,
       count(*) filter (where status = 'cancelled')::int as cancelled, count(*) filter (where status = 'refunded')::int as refunded,
       count(*) filter (where plan = 'startup')::int as startup, count(*) filter (where plan = 'pro')::int as pro
     from orders where ${created} and ${match}`,
  );
  const byDelivery = await rows(
    `select delivery, coalesce(sum(total) filter (where ${paid}), 0)::int as revenue, count(*) filter (where ${paid})::int as "paidOrders"
     from orders where ${created} and ${match} group by 1`,
  );
  const [people] = await rows(
    `select count(distinct visitor) filter (where kind = 'visit')::int as visitors,
       count(distinct visitor) filter (where kind = 'photo_created')::int as creators,
       count(distinct visitor) filter (where kind = 'photo_saved')::int as savers,
       (select count(*) from photos where ${created})::int as stored,
       (select count(*) from users where role = 'user')::int as users,
       (select count(*) from users where role = 'staff')::int as staff
     from events where ${created}`,
    [from, to],
  );
  // mốc "hôm nay" và "tháng này" không theo bộ lọc khoảng thời gian
  const today = LOCAL('now()');
  const [totals] = await rows(
    `select coalesce(sum(total) filter (where ${paid} and ${LOCAL('paid_at')} = ${today}), 0)::int as "revenueToday",
       coalesce(sum(total) filter (where ${paid} and date_trunc('month', ${LOCAL('paid_at')}::timestamp) = date_trunc('month', ${today}::timestamp)), 0)::int as "revenueMonth",
       (select count(*) from users where role = 'user')::int as users,
       count(distinct owner) filter (where ${paid} and owner in (select id from users where role = 'user'))::int as buyers
     from orders`,
    [],
  );
  return { from, to, series, docs, split, people, totals, byDelivery };
}

const SETTINGS = `select price_startup as "priceStartup", price_pro as "pricePro", print_fee as "printFee", ship_fee as "shipFee", retention_days as "retentionDays",
  bank_id as "bankId", bank_name as "bankName", bank_account as "bankAccount", bank_holder as "bankHolder" from app_settings`;

/** Chỉ nhận đúng các trường và giá trị hợp lệ; màu nền đi thẳng vào canvas của khách. */
function catalog(input: any) {
  const bad = () => new Fail(400, 'Danh mục không hợp lệ.');
  const list = (v: unknown, max: number): any[] => {
    if (!Array.isArray(v) || v.length > max) throw bad();
    return v;
  };
  const str = (v: unknown, pattern: RegExp) => {
    if (typeof v !== 'string' || !pattern.test(v)) throw bad();
    return v;
  };
  const mm = (v: unknown) => {
    if (typeof v !== 'number' || !(v >= 10 && v <= 300)) throw bad();
    return v;
  };
  const names = (v: unknown) => list(v, 60).map((x) => str(x, /^.{1,60}$/));
  return {
    sizes: list(input?.sizes, 20).map((s) => ({ label: str(s?.label, /^.{1,40}$/), wMm: mm(s?.wMm), hMm: mm(s?.hMm) })),
    hiddenSizes: names(input.hiddenSizes),
    backgrounds: list(input.backgrounds, 12).map((x) => ({ id: str(x?.id, /^c[a-z0-9]{1,12}$/), label: str(x?.label, /^.{1,30}$/), color: str(x?.color, /^#[0-9a-fA-F]{6}$/) })),
    hiddenBackgrounds: names(input.hiddenBackgrounds),
    hiddenOutfits: names(input.hiddenOutfits),
  };
}

const ORDER_STATUSES = ['pending', 'paid', 'done', 'cancelled', 'refunded'];

/** Chuỗi tìm kiếm thành mẫu ILIKE, thoát % _ và dấu gạch chéo ngược để người dùng không tự viết mẫu. */
const like = (v: string | null) => {
  const t = (v ?? '').trim().slice(0, 100);
  return t ? `%${t.replace(/[\\%_]/g, (c) => `\\${c}`)}%` : null;
};
function paging(params: URLSearchParams) {
  const size = Math.min(100, Math.max(5, Number(params.get('size')) || 20));
  const page = Math.max(1, Math.floor(Number(params.get('page')) || 1));
  return { page, size, offset: (page - 1) * size };
}

/**
 * Xóa vĩnh viễn ảnh đã quá hạn lưu, cả dòng dữ liệu lẫn tệp trên đĩa. Trigger của bảng photos tự ghi nhật ký (không có người thực hiện).
 * Xóa tệp lỗi thì hủy cả giao dịch để lần chạy sau làm lại.
 */
export async function purgeExpired(pool: pg.Pool, uploads: string) {
  const client = await pool.connect();
  try {
    await client.query('begin');
    const { rows } = await client.query('delete from photos where expires_at < now() returning id');
    for (const { id } of rows) await rm(path.join(uploads, id), { recursive: true, force: true });
    await client.query('commit');
    return rows.length;
  } catch (error) {
    await client.query('rollback').catch(() => {});
    throw error;
  } finally {
    client.release();
  }
}

export function createApp({ pool, uploads, secureCookie = false, sendMail, siteUrl = 'http://localhost:5173' }: { pool: pg.Pool; uploads: string; secureCookie?: boolean; sendMail?: SendMail; siteUrl?: string }) {
  const loginLimit = limiter(8, 15 * 60_000);
  const publicLimit = limiter(120, 60_000);
  const folder = (id: string) => path.join(uploads, id);
  /** chỉ người được cấp mã đơn mới giữ khóa đi kèm */
  const ownsCode = async (code: unknown, key: unknown) => {
    const hit = typeof code === 'string' && typeof key === 'string' && (await pool.query('select 1 from order_keys where code = $1 and key_hash = $2', [code, sha(key)])).rowCount;
    if (!hit) throw new Fail(403, 'Mã đơn này không phải do bạn tạo.');
  };
  /** bản khách nhận: bản nhân viên đã sửa nếu có, không thì bản khách tạo */
  const delivered = async (id: string) => (await readFile(path.join(folder(id), 'edited')).catch(() => null)) ?? (await readFile(path.join(folder(id), 'result')).catch(() => null));

  /**
   * Gửi ảnh đã duyệt đạt cho khách để lại email, chỉ khi đơn đã trả tiền. Mỗi ảnh gửi một lần.
   * Lỗi gửi thư không làm hỏng thao tác của nhân viên: chỉ ghi ra console, lần duyệt hoặc xác nhận sau thử lại.
   */
  async function mailApproved(where: 'p.id' | 'p.order_code', value: string) {
    if (!sendMail) return;
    try {
      const { rows: due } = await pool.query(
        `select p.id, p.contact, p.order_code from photos p join orders o on o.code = p.order_code
         where ${where} = $1 and o.status in ('paid', 'done') and p.contact like '%@%' and p.expires_at > now()
           and (select r.verdict from photo_reviews r where r.photo_id = p.id order by r.created_at desc, r.id desc limit 1) = 'approved'
           and not exists (select 1 from photo_mails m where m.photo_id = p.id)`,
        [value],
      );
      for (const photo of due) {
        const data = await delivered(photo.id);
        if (!data) continue;
        // giữ chỗ trước khi gửi để hai thao tác cùng lúc không gửi hai thư
        if (!(await pool.query('insert into photo_mails (photo_id) values ($1) on conflict do nothing', [photo.id])).rowCount) continue;
        const type = imageType(data) ?? 'image/jpeg';
        try {
          await sendMail({
            to: photo.contact,
            subject: `PixaID: ảnh đơn ${photo.order_code} đã đạt`,
            text: `Chào bạn,\n\nẢnh của đơn ${photo.order_code} đã được nhân viên PixaID kiểm tra và đạt yêu cầu. Ảnh đính kèm trong thư này.\n\nPixaID`,
            attachment: { name: `pixaid-${photo.order_code}.${type.split('/')[1].replace('jpeg', 'jpg')}`, type, data },
          });
        } catch (error) {
          await pool.query('delete from photo_mails where photo_id = $1', [photo.id]);
          throw error;
        }
      }
    } catch (error) {
      console.error(`Không gửi được email ảnh đã duyệt: ${(error as Error).message}`);
    }
  }

  async function account(req: IncomingMessage): Promise<Account | null> {
    const token = new RegExp(`(?:^|;\\s*)${COOKIE}=([0-9a-f]{64})`).exec(req.headers.cookie ?? '')?.[1];
    if (!token) return null;
    const { rows } = await pool.query(
      `select u.id, u.email, u.role,
         case when u.role = 'super_admin' then (select coalesce(array_agg(module || '.' || action), '{}') from permission_catalog)
              else (select coalesce(array_agg(module || '.' || action), '{}') from role_permissions rp where rp.role = u.role) end as perms
       from sessions s join users u on u.id = s.user_id
       where s.token_hash = $1 and s.expires_at > now() and not u.locked`,
      [sha(token)],
    );
    return rows[0] ?? null;
  }

  const cookie = (res: ServerResponse, value: string, age: number) =>
    res.setHeader('Set-Cookie', `${COOKIE}=${value}; Path=/api; HttpOnly; SameSite=Strict; Max-Age=${age}${secureCookie ? '; Secure' : ''}`);

  async function startSession(res: ServerResponse, userId: string) {
    const token = randomBytes(32).toString('hex');
    await pool.query('delete from sessions where expires_at < now()');
    await pool.query('insert into sessions (token_hash, user_id) values ($1, $2)', [sha(token), userId]);
    cookie(res, token, 7 * 86400);
  }

  /** Cần đăng nhập và có quyền "module.hành động". Cơ sở dữ liệu kiểm tra lại bằng luật theo hàng. */
  const allow = (me: Account | null, perm: string) => {
    if (!me) throw new Fail(401, 'Bạn chưa đăng nhập.');
    if (!me.perms.includes(perm)) throw new Fail(403, 'Bạn không có quyền làm việc này.');
    return me;
  };

  async function route(req: IncomingMessage, res: ServerResponse): Promise<unknown> {
    const url = new URL(req.url ?? '/', 'http://local');
    const method = req.method ?? 'GET';
    const [api, a, b, c, d] = url.pathname.split('/').slice(1);
    if (api !== 'api') throw new Fail(404, 'Không có đường dẫn này.');
    const ip = req.socket.remoteAddress ?? '';
    // chặn trang web khác gửi yêu cầu thay người dùng (bổ sung cho SameSite=Strict)
    if (method !== 'GET' && req.headers['sec-fetch-site'] === 'cross-site') throw new Fail(403, 'Yêu cầu từ trang khác bị chặn.');
    const me = await account(req);
    const as = <T>(run: (q: pg.PoolClient) => Promise<T>) => asUser(pool, me?.id ?? null, run);
    const rows = (sql: string, args: unknown[] = []) => as(async (q) => (await q.query(sql, args)).rows);

    if (a === 'auth') {
      // quên mật khẩu: chỉ cho tài khoản khách; nhân viên và quản trị nhờ quản trị đặt lại
      if (method === 'POST' && b === 'forgot') {
        loginLimit(`forgot:${ip}`);
        const mail = email((await json(req)).email);
        if (!sendMail) throw new Fail(503, 'Chưa gửi được email đặt lại. Vui lòng liên hệ PixaID.');
        const { rows: found } = await pool.query("select id from users where email = $1 and role = 'user' and not locked", [mail]);
        if (found[0]) {
          const token = randomBytes(32).toString('hex');
          await pool.query('delete from password_resets where expires_at < now() or user_id = $1', [found[0].id]);
          await pool.query('insert into password_resets (token_hash, user_id) values ($1, $2)', [sha(token), found[0].id]);
          // không chờ gửi xong: thời gian trả lời không lộ email nào có tài khoản
          void sendMail({
            to: mail,
            subject: 'PixaID: đặt lại mật khẩu',
            text: `Mở liên kết sau trong 30 phút để đặt mật khẩu mới:\n${siteUrl}/quen-mat-khau?token=${token}\n\nNếu bạn không yêu cầu, hãy bỏ qua thư này.`,
          }).catch((error: Error) => console.error(`Không gửi được thư đặt lại mật khẩu: ${error.message}`));
        }
        return {};
      }
      if (method === 'POST' && b === 'reset') {
        loginLimit(`reset:${ip}`);
        const input = await json(req);
        const hash = await hashPassword(password(input.password));
        const { rows: used } = await pool.query('delete from password_resets where token_hash = $1 and expires_at > now() returning user_id', [sha(text(input.token))]);
        if (!used[0]) throw new Fail(400, 'Liên kết đã hết hạn hoặc đã được dùng.');
        await pool.query('update users set password_hash = $2 where id = $1', [used[0].user_id, hash]);
        await pool.query('delete from sessions where user_id = $1', [used[0].user_id]);
        return {};
      }
      if (method === 'GET' && b === 'me') return me;
      if (method === 'POST' && b === 'logout') {
        const token = new RegExp(`${COOKIE}=([0-9a-f]{64})`).exec(req.headers.cookie ?? '')?.[1];
        if (token) await pool.query('delete from sessions where token_hash = $1', [sha(token)]);
        cookie(res, '', 0);
        return {};
      }
      if (method === 'POST' && b === 'register') {
        loginLimit(`register:${ip}`);
        const input = await json(req);
        const mail = email(input.email);
        const hash = await hashPassword(password(input.password));
        // đăng ký công khai luôn là 'user'
        const { rows: made } = await pool.query('insert into users (email, password_hash, full_name) values ($1, $2, $3) on conflict (email) do nothing returning id', [
          mail,
          hash,
          text(input.name).trim().slice(0, 120) || null,
        ]);
        if (!made[0]) throw new Fail(409, 'Không đăng ký được với email này.');
        await startSession(res, made[0].id);
        return { id: made[0].id, email: mail, role: 'user' };
      }
      if (method === 'POST' && b === 'login') {
        const input = await json(req);
        const mail = text(input.email).trim().toLowerCase();
        loginLimit(`${ip}:${mail}`);
        const { rows: found } = await pool.query('select id, email, role, locked, password_hash from users where email = $1', [mail]);
        const user = found[0];
        // vẫn băm khi không có tài khoản để thời gian trả lời không lộ email nào tồn tại
        const ok = await checkPassword(text(input.password).slice(0, 200), user?.password_hash ?? `00:${'0'.repeat(128)}`);
        if (!user || !ok || user.locked) throw new Fail(401, 'Email hoặc mật khẩu không đúng, hoặc tài khoản đã bị khóa.');
        await startSession(res, user.id);
        return { id: user.id, email: user.email, role: user.role };
      }
    }

    if (method === 'POST' && a === 'events' && !b) {
      publicLimit(`events:${ip}`);
      const input = await json(req);
      if (!UUID.test(text(input.visitor))) throw new Fail(400, 'Thiếu mã khách.');
      await rows('insert into events (kind, visitor) values ($1, $2)', [input.kind, input.visitor]);
      return {};
    }

    // trình duyệt báo kết quả xử lý ảnh: chỉ kết quả và thời gian, không có ảnh hay thông tin khách
    if (method === 'POST' && a === 'ai-runs' && !b) {
      publicLimit(`ai:${ip}`);
      const i = await json(req);
      const ok = i.outcome === 'ok';
      if (!['ok', 'fallback', 'error'].includes(i.outcome) || (ok ? i.cause != null : !['ai_unavailable', 'no_cutout', 'exception'].includes(i.cause))) throw new Fail(400, 'Kết quả không hợp lệ.');
      const ms = Math.round(Number(i.durationMs));
      if (!Number.isFinite(ms)) throw new Fail(400, 'Thiếu thời gian xử lý.');
      await rows('insert into ai_runs (outcome, cause, duration_ms, engine, doc_name, size_label) values ($1, $2, $3, $4, $5, $6)', [
        i.outcome,
        ok ? null : i.cause,
        Math.min(600000, Math.max(0, ms)),
        text(i.engine).trim().slice(0, 60) || 'unknown',
        text(i.docName).trim().slice(0, 120),
        text(i.sizeLabel).trim().slice(0, 60),
      ]);
      return {};
    }

    if (method === 'POST' && a === 'orders' && !b) {
      publicLimit(`orders:${ip}`);
      const o = await json(req);
      await ownsCode(o.code, o.key);
      if (o.delivery === 'print' && text(o.address).trim().length < 8) throw new Fail(400, 'Đơn in cần địa chỉ nhận hàng.');
      await rows('insert into orders (code, owner, doc_name, size_label, plan, qty, delivery, address, notes) values ($1,$2,$3,$4,$5,$6,$7,$8,$9)', [
        o.code,
        me?.id ?? null,
        o.docName,
        o.sizeLabel,
        o.plan,
        o.qty,
        o.delivery,
        o.address ?? null,
        o.notes || null,
      ]);
      return {};
    }

    // khách (kể cả chưa đăng nhập) hỏi đơn của mình đã được xác nhận chưa: chỉ trả trạng thái và số tiền
    if (method === 'GET' && a === 'orders' && b && c === 'status') {
      publicLimit(`status:${ip}`);
      const { rows: found } = await pool.query('select status, total from orders where code = $1', [b]);
      if (!found[0]) throw new Fail(404, 'Không có đơn này.');
      return found[0];
    }

    // công khai: giá và tài khoản nhận tiền khách phải thấy
    if (method === 'GET' && a === 'settings' && !b) return (await pool.query(SETTINGS)).rows[0];

    if (method === 'GET' && a === 'catalog' && !b) return (await pool.query('select catalog from app_settings')).rows[0].catalog;

    if (method === 'POST' && a === 'order-codes' && !b) {
      publicLimit(`codes:${ip}`);
      // bỏ qua số đã có người dùng
      for (;;) {
        const { rows: next } = await pool.query("select nextval('order_code_seq')::text as n");
        const code = `PX${next[0].n.padStart(3, '0')}`;
        const { rows: used } = await pool.query('select 1 from orders where code = $1 union all select 1 from photos where order_code = $1', [code]);
        if (used.length) continue;
        const key = randomBytes(24).toString('hex');
        if ((await pool.query('insert into order_keys (code, key_hash) values ($1, $2) on conflict do nothing', [code, sha(key)])).rowCount) return { code, key };
      }
    }

    if (a === 'photos') {
      if (method === 'POST' && !b) {
        publicLimit(`photos:${ip}`);
        const { meta, files } = await upload(req);
        // không có đồng ý thì không nhận ảnh
        if (meta.consent !== true) throw new Fail(400, 'Cần sự đồng ý của khách mới được lưu ảnh.');
        if (!files.has('original') || !files.has('result') || files.has('edited') || !meta.settings) throw new Fail(400, 'Thiếu ảnh.');
        const contact = meta.contact === undefined || meta.contact === '' ? null : cleanContact(text(meta.contact));
        if (meta.contact && !contact) throw new Fail(400, 'Số điện thoại hoặc email không hợp lệ.');
        if (meta.orderCode) await ownsCode(meta.orderCode, meta.orderKey);
        const id = randomUUID();
        try {
          await mkdir(folder(id), { recursive: true });
          for (const [name, data] of files) await writeFile(path.join(folder(id), name), data);
          await rows('insert into photos (id, owner, order_code, doc_name, size_label, settings, contact) values ($1,$2,$3,$4,$5,$6,$7)', [
            id,
            me?.id ?? null,
            meta.orderCode ?? null,
            meta.docName,
            meta.sizeLabel,
            meta.settings,
            contact,
          ]);
        } catch (error) {
          await rm(folder(id), { recursive: true, force: true });
          throw error;
        }
        return { id };
      }
      if (method === 'GET' && !b) {
        allow(me, 'images.view');
        // needs_fix: người duyệt bảo chỉnh lại và nhân viên chưa lưu bản sửa nào sau đó
        return rows(`select p.*, l.reason as fix_reason, l.note as fix_note,
            coalesce(l.verdict = 'redo' and (p.edited_at is null or p.edited_at <= l.created_at), false) as needs_fix
          from photos p
          left join lateral (select verdict, reason, note, created_at from photo_reviews r where r.photo_id = p.id order by r.created_at desc, r.id desc limit 1) l on true
          order by p.created_at desc limit 500`);
      }
      if (b && !UUID.test(b)) throw new Fail(404, 'Không có ảnh này.');
      // khách xem kết quả kiểm tra ảnh của mình. Mã ảnh là chuỗi ngẫu nhiên chỉ người tải ảnh lên nhận được;
      // mã đơn đánh số tăng dần nên không dùng để mở ảnh.
      if (b && method === 'GET' && c === 'delivery' && (!d || d === 'file')) {
        publicLimit(`delivery:${ip}`);
        const { rows: found } = await pool.query(
          `select l.verdict, l.reason, o.status in ('paid', 'done') as paid from photos p
           join orders o on o.code = p.order_code
           left join lateral (select verdict, reason from photo_reviews r where r.photo_id = p.id order by r.created_at desc, r.id desc limit 1) l on true
           where p.id = $1 and p.expires_at > now()`,
          [b],
        );
        const photo = found[0];
        if (!photo) throw new Fail(404, 'Không có ảnh này.');
        const verdict = photo.verdict === 'approved' || photo.verdict === 'rejected' ? photo.verdict : 'pending';
        if (!d) return { verdict, reason: verdict === 'rejected' ? photo.reason : null };
        if (verdict !== 'approved' || !photo.paid) throw new Fail(403, 'Ảnh chưa sẵn sàng.');
        const data = await delivered(b);
        if (!data) throw new Fail(404, 'Không có tệp này.');
        res.writeHead(200, { 'Content-Type': imageType(data) ?? 'application/octet-stream', 'Cache-Control': 'private, no-store', 'X-Content-Type-Options': 'nosniff' });
        res.end(data);
        return undefined;
      }
      if (b && method === 'GET' && c === 'files' && FILES.includes(d)) {
        allow(me, d === 'original' ? 'images.photos' : 'images.view');
        const found = await as(async (q) => {
          const hit = (await q.query('select 1 from photos where id = $1', [b])).rowCount;
          // mở ảnh gốc là mở để xem, sửa: ghi nhật ký
          if (hit && d === 'original') await q.query('select log_view($1)', [b]);
          return hit;
        });
        const data = found ? await readFile(path.join(folder(b), d)).catch(() => null) : null;
        if (!data) throw new Fail(404, 'Không có tệp này.');
        res.writeHead(200, { 'Content-Type': imageType(data) ?? 'application/octet-stream', 'Cache-Control': 'private, no-store', 'X-Content-Type-Options': 'nosniff' });
        res.end(data);
        return undefined;
      }
      if (b && method === 'PUT' && c === 'edit') {
        allow(me, 'images.update');
        const { meta, files } = await upload(req);
        const image = files.get('edited');
        if (!image || files.size !== 1 || !meta.settings) throw new Fail(400, 'Thiếu bản sửa.');
        await as(async (q) => {
          // đã sửa thì khóa, chỉ mở lại khi người duyệt báo cần chỉnh sau lần sửa đó
          const locked = await q.query(
            `select 1 from photos p where p.id = $1 and p.edited_at is not null
               and not coalesce((select r.verdict = 'redo' and r.created_at >= p.edited_at from photo_reviews r where r.photo_id = p.id order by r.created_at desc, r.id desc limit 1), false)`,
            [b],
          );
          if (locked.rowCount) throw new Fail(409, 'Ảnh đã sửa xong. Chỉ sửa tiếp được khi bên kiểm duyệt báo cần chỉnh lại.');
          const done = await q.query(`update photos set settings = jsonb_set(settings, '{edited}', $2) where id = $1`, [b, JSON.stringify(meta.settings)]);
          if (!done.rowCount) throw new Fail(404, 'Không có ảnh này.');
          await writeFile(path.join(folder(b), 'edited'), image);
        });
        return {};
      }
      if (b && method === 'DELETE' && !c) {
        allow(me, 'images.delete');
        await as(async (q) => {
          const done = await q.query('delete from photos where id = $1', [b]);
          if (!done.rowCount) throw new Fail(404, 'Không có ảnh này.');
          await rm(folder(b), { recursive: true, force: true });
        });
        return {};
      }
    }

    if (a === 'admin') {
      if (!me) throw new Fail(401, 'Bạn chưa đăng nhập.');
      // đổi tài khoản nhận tiền là đổi nơi tiền chảy về, nên chỉ Super Admin
      if (method === 'PUT' && b === 'settings' && !c) {
        if (!me) throw new Fail(401, 'Bạn chưa đăng nhập.');
        if (me.role !== 'super_admin') throw new Fail(403, 'Chỉ Super Admin được đổi cấu hình.');
        const i = await json(req);
        const whole = (v: unknown) => {
          if (!Number.isInteger(v)) throw new Fail(400, 'Giá, phí và số ngày phải là số nguyên.');
          return v;
        };
        const before = (await pool.query(SETTINGS)).rows[0];
        const next: Record<string, unknown> = {
          priceStartup: whole(i.priceStartup),
          pricePro: whole(i.pricePro),
          printFee: whole(i.printFee),
          shipFee: whole(i.shipFee),
          retentionDays: whole(i.retentionDays),
          bankId: text(i.bankId).trim(),
          bankName: text(i.bankName).trim(),
          bankAccount: text(i.bankAccount).trim(),
          bankHolder: text(i.bankHolder).trim(),
        };
        const changes = Object.keys(next).filter((k) => next[k] !== before[k]).map((k) => `${k}: ${before[k]} → ${next[k]}`);
        if (!changes.length) return {};
        // ràng buộc trong bảng chặn giá trị ngoài khoảng cho phép
        await pool.query(
          `with saved as (update app_settings set price_startup = $1, price_pro = $2, print_fee = $3, ship_fee = $4, retention_days = $5,
             bank_id = $6, bank_name = $7, bank_account = $8, bank_holder = $9, updated_at = now() returning 1)
           insert into audit_log (actor, action, target) select $10, 'settings:update', $11 from saved`,
          [...Object.values(next), me.id, changes.join('; ')],
        );
        return {};
      }
      if (method === 'PUT' && b === 'catalog' && !c) {
        if (!me) throw new Fail(401, 'Bạn chưa đăng nhập.');
        if (!TOP.includes(me.role)) throw new Fail(403, 'Chỉ Admin được đổi danh mục.');
        const next = catalog(await json(req));
        await pool.query(`with saved as (update app_settings set catalog = $1, updated_at = now() returning 1) insert into audit_log (actor, action, target) select $2, 'settings:catalog', 'Kích thước, nền & trang phục' from saved`, [
          JSON.stringify(next),
          me.id,
        ]);
        return {};
      }
      if (method === 'GET' && b === 'report') {
        allow(me, 'dashboard.view');
        const q = url.searchParams;
        const day = (v: string | null, fallback: number) => (v && /^\d{4}-\d{2}-\d{2}$/.test(v) ? v : new Date(Date.now() + 7 * 3600_000 - fallback * 86400_000).toISOString().slice(0, 10));
        return as((client) => report(client, day(q.get('from'), 29), day(q.get('to'), 0), q.get('plan') || null, q.get('delivery') || null));
      }
      if (method === 'GET' && b === 'stats') {
        allow(me, 'dashboard.view');
        const days = Number(url.searchParams.get('days')) || null;
        return (await rows('select admin_stats($1) as s', [days]))[0].s;
      }
      if (b === 'permissions') {
        if (method === 'GET') {
          allow(me, 'roles.view');
          const catalog = await rows('select module, action from permission_catalog order by module, action');
          const granted = await rows('select role, module, action from role_permissions order by role, module, action');
          return { catalog, granted };
        }
        if (method === 'PUT') {
          // chỉ super_admin: hàm trong cơ sở dữ liệu kiểm tra lại và ghi nhật ký
          if (me.role !== 'super_admin') throw new Fail(403, 'Chỉ Super Admin được đổi quyền.');
          const i = await json(req);
          await rows('select set_permission($1, $2, $3, $4)', [text(i.role), text(i.module), text(i.action), i.granted === true]);
          return {};
        }
      }
      if (b === 'users') {
        if (method === 'GET' && !c) {
          allow(me, 'roles.view');
          return rows(`select id, email, full_name, role, locked, created_at from users where role <> 'user' order by created_at desc limit 500`);
        }
        if (method === 'POST' && !c) {
          allow(me, 'roles.create');
          const input = await json(req);
          if (!ROLES.includes(input.role)) throw new Fail(400, 'Vai trò không hợp lệ.');
          if (TOP.includes(input.role) && me.role !== 'super_admin') throw new Fail(403, 'Chỉ Super Admin được tạo tài khoản admin.');
          await rows('insert into users (email, password_hash, full_name, role) values ($1, $2, $3, $4)', [
            email(input.email),
            await hashPassword(password(input.password)),
            text(input.name).trim().slice(0, 120) || null,
            input.role,
          ]);
          return {};
        }
        if (method === 'DELETE' && c && UUID.test(c)) {
          if (me.role !== 'super_admin') throw new Fail(403, 'Chỉ Super Admin được xóa tài khoản.');
          if (c === me.id) throw new Fail(400, 'Không thể tự xóa tài khoản của mình.');
          // đã có lịch sử thì không xóa, để nhật ký và giao dịch còn biết ai làm
          const { rows: found } = await pool.query(
            `select email, exists (select 1 from audit_log where actor = u.id) or exists (select 1 from payments where actor = u.id)
               or exists (select 1 from photo_reviews where reviewer = u.id) or exists (select 1 from orders where owner = u.id)
               or exists (select 1 from photos where owner = u.id) as used
             from users u where id = $1 and role <> 'user'`,
            [c],
          );
          if (!found[0]) throw new Fail(404, 'Không có tài khoản này.');
          if (found[0].used) throw new Fail(409, 'Tài khoản này đã có lịch sử hoạt động nên không xóa được. Hãy khóa tài khoản.');
          await pool.query(
            `with gone as (delete from users where id = $1 returning email) insert into audit_log (actor, action, target) select $2, 'user:delete', email from gone`,
            [c, me.id],
          );
          return {};
        }
        if (method === 'PATCH' && c && UUID.test(c)) {
          const input = await json(req);
          if (input.role !== undefined && !ROLES.includes(input.role)) throw new Fail(400, 'Vai trò không hợp lệ.');
          const target = (await rows('select role from users where id = $1', [c]))[0];
          if (!target) throw new Fail(404, 'Không có tài khoản này.');
          // khách do quyền sửa khách; tài khoản nội bộ do quyền sửa phân quyền
          allow(me, target.role === 'user' ? 'customers.update' : 'roles.update');
          if (c !== me.id && me.role !== 'super_admin' && (TOP.includes(target.role) || TOP.includes(input.role)))
            throw new Fail(403, 'Chỉ Super Admin được sửa tài khoản admin hoặc nâng ai lên admin.');
          const set: string[] = [];
          const args: unknown[] = [c];
          if (input.role !== undefined) set.push(`role = $${args.push(input.role)}`);
          if (input.locked !== undefined) set.push(`locked = $${args.push(input.locked === true)}`);
          if (input.password !== undefined) set.push(`password_hash = $${args.push(await hashPassword(password(input.password)))}`);
          if (!set.length) throw new Fail(400, 'Không có gì để sửa.');
          await as(async (q) => {
            if (!(await q.query(`update users set ${set.join(', ')} where id = $1`, args)).rowCount) throw new Fail(404, 'Không có tài khoản này.');
          });
          return {};
        }
      }
      // xử lý AI: tổng hợp kết quả trình duyệt khách báo về
      if (b === 'ai' && method === 'GET' && !c) {
        allow(me, 'ai.view');
        const sp = url.searchParams;
        const date = (v: string | null) => {
          if (!v) return null;
          if (!/^\d{4}-\d{2}-\d{2}$/.test(v) || Number.isNaN(Date.parse(v))) throw new Fail(400, 'Ngày không hợp lệ.');
          return v;
        };
        const args = [date(sp.get('from')), date(sp.get('to'))];
        const day = "(created_at at time zone 'Asia/Ho_Chi_Minh')::date";
        const where = `($1::date is null or ${day} >= $1::date) and ($2::date is null or ${day} <= $2::date)`;
        const [summary] = await rows(
          `select count(*)::int as total,
             count(*) filter (where outcome = 'ok')::int as ok,
             count(*) filter (where outcome = 'fallback')::int as fallback,
             count(*) filter (where outcome = 'error')::int as error,
             coalesce(round(avg(duration_ms)), 0)::int as avg_ms,
             coalesce(round(percentile_cont(0.95) within group (order by duration_ms)), 0)::int as p95_ms
           from ai_runs where ${where}`,
          args,
        );
        const series = await rows(
          `select to_char(${day}, 'YYYY-MM-DD') as day, count(*)::int as total, count(*) filter (where outcome = 'ok')::int as ok,
             count(*) filter (where outcome <> 'ok')::int as failed
           from ai_runs where ${where} group by 1 order by 1`,
          args,
        );
        const causes = await rows(`select cause, count(*)::int as n from ai_runs where ${where} and outcome <> 'ok' group by 1 order by 2 desc`, args);
        const engines = await rows(
          `select engine, count(*)::int as total, count(*) filter (where outcome = 'ok')::int as ok, coalesce(round(avg(duration_ms)), 0)::int as avg_ms
           from ai_runs where ${where} group by 1 order by 2 desc`,
          args,
        );
        const recent = await rows(
          `select id, outcome, cause, duration_ms, engine, doc_name, size_label, created_at from ai_runs where ${where} and outcome <> 'ok' order by created_at desc, id desc limit 20`,
          args,
        );
        return { summary, series, causes, engines, recent };
      }

      // kiểm duyệt ảnh: xem cần quality.view và images.view (đọc ảnh); ghi cần quality.update
      if (b === 'quality') {
        const REVIEW = ['approved', 'rejected', 'redo'];
        const REASONS = ['blurry', 'lighting', 'background', 'edges', 'face', 'size', 'other', 'customer'];
        if (method === 'GET' && !c) {
          allow(me, 'quality.view');
          allow(me, 'images.view');
          const sp = url.searchParams;
          const status = sp.get('status') || 'pending';
          if (status !== 'all' && status !== 'pending' && !REVIEW.includes(status)) throw new Fail(400, 'Bộ lọc không hợp lệ.');
          const { page, size, offset } = paging(sp);
          const latest = `select distinct on (photo_id) photo_id, verdict, reason, note, reviewer, created_at from photo_reviews order by photo_id, created_at desc, id desc`;
          const where = `(case when $1 = 'all' then true when $1 = 'pending' then l.verdict is null and p.expires_at > now() else l.verdict = $1 end)
            and ($2::text is null or u.email ilike $2 or p.order_code ilike $2 or p.id::text ilike $2 or p.doc_name ilike $2 or p.contact ilike $2)
            and ($3::date is null or ${LOCAL('p.created_at')} >= $3) and ($4::date is null or ${LOCAL('p.created_at')} <= $4)`;
          // ảnh chưa đạt mà nhân viên đã sửa sau lần duyệt đó thì coi như chờ duyệt lại
          const current = `l.photo_id = p.id and (l.verdict = 'approved' or p.edited_at is null or p.edited_at <= l.created_at)`;
          const from = `from photos p left join users u on u.id = p.owner left join (${latest}) l on ${current} left join users r on r.id = l.reviewer where ${where}`;
          const from_ = sp.get('from') || null;
          const to = sp.get('to') || null;
          if ([from_, to].some((d) => d && (!/^\d{4}-\d{2}-\d{2}$/.test(d) || Number.isNaN(Date.parse(d))))) throw new Fail(400, 'Ngày không hợp lệ.');
          const args = [status, like(sp.get('q')), from_, to];
          const [{ n }] = await rows(`select count(*)::int as n ${from}`, args);
          const items = await rows(
            `select p.id, p.order_code, p.doc_name, p.size_label, p.created_at, p.edited_at, p.expires_at, p.contact, u.email as owner_email,
               l.verdict, l.reason, l.note, l.created_at as reviewed_at, r.email as reviewer_email,
               (select count(*)::int from photo_reviews x where x.photo_id = p.id) as reviews ${from}
             order by case when $1 = 'pending' then p.created_at end asc, l.created_at desc nulls last, p.created_at desc limit ${size} offset ${offset}`,
            args,
          );
          const [stats] = await rows(
            `select count(*) filter (where l.verdict is null and p.expires_at > now())::int as pending,
               count(*) filter (where l.verdict = 'approved')::int as approved,
               count(*) filter (where l.verdict = 'rejected')::int as rejected,
               count(*) filter (where l.verdict = 'redo')::int as redo,
               (select coalesce(round((avg(extract(epoch from (f.first - ph.created_at))) / 3600)::numeric, 1), 0)::float8
                from (select photo_id, min(created_at) as first from photo_reviews group by 1) f join photos ph on ph.id = f.photo_id) as avg_wait_hours
             from photos p left join (${latest}) l on ${current}`,
          );
          return { items, total: n, page, size, summary: stats };
        }
        if (c && UUID.test(c) && method === 'GET') {
          allow(me, 'quality.view');
          return rows(
            `select x.id, x.verdict, x.reason, x.note, x.created_at, u.email as reviewer_email from photo_reviews x left join users u on u.id = x.reviewer where x.photo_id = $1 order by x.created_at desc, x.id desc`,
            [c],
          );
        }
        if (c && UUID.test(c) && method === 'POST') {
          allow(me, 'quality.update');
          allow(me, 'images.view');
          const i = await json(req);
          if (!REVIEW.includes(i.verdict)) throw new Fail(400, 'Kết quả kiểm duyệt không hợp lệ.');
          const reason = i.verdict === 'approved' ? null : i.reason;
          if (reason !== null && !REASONS.includes(reason)) throw new Fail(400, 'Hãy chọn lý do không đạt.');
          const note = text(i.note).trim().slice(0, 300) || null;
          if (reason === 'customer' && !note) throw new Fail(400, 'Hãy ghi khách yêu cầu sửa gì.');
          await as(async (q) => {
            if (!(await q.query('select 1 from photos where id = $1', [c])).rowCount) throw new Fail(404, 'Không có ảnh này.');
            await q.query('insert into photo_reviews (photo_id, verdict, reason, note) values ($1, $2, $3, $4)', [c, i.verdict, reason, note]);
          });
          if (i.verdict === 'approved') void mailApproved('p.id', c);
          // trả về sửa theo yêu cầu khách: lần duyệt đạt sau phải gửi bản mới
          if (reason === 'customer') await pool.query('delete from photo_mails where photo_id = $1', [c]);
          return {};
        }
      }

      // sổ giao dịch: chỉ đọc, do trigger của đơn hàng ghi
      if (b === 'payments' && method === 'GET' && !c) {
        allow(me, 'payments.view');
        const sp = url.searchParams;
        const kind = sp.get('kind') || null;
        if (kind && !['payment', 'refund'].includes(kind)) throw new Fail(400, 'Bộ lọc không hợp lệ.');
        const date = (v: string | null) => {
          if (!v) return null;
          if (!/^\d{4}-\d{2}-\d{2}$/.test(v) || Number.isNaN(Date.parse(v))) throw new Fail(400, 'Ngày không hợp lệ.');
          return v;
        };
        const { page, size, offset } = paging(sp);
        const all = sp.get('all') === '1';
        const where = `($1::text is null or p.kind = $1) and ($2::text is null or p.order_code ilike $2 or u.email ilike $2 or o.doc_name ilike $2)
          and ($3::date is null or (p.created_at at time zone 'Asia/Ho_Chi_Minh')::date >= $3::date) and ($4::date is null or (p.created_at at time zone 'Asia/Ho_Chi_Minh')::date <= $4::date)`;
        const args = [kind, like(sp.get('q')), date(sp.get('from')), date(sp.get('to'))];
        const base = `from payments p join orders o on o.code = p.order_code left join users u on u.id = o.owner where ${where}`;
        const [sum] = await rows(
          `select count(*)::int as n,
             coalesce(sum(p.amount) filter (where p.kind = 'payment'), 0)::int as received,
             coalesce(sum(p.amount) filter (where p.kind = 'refund'), 0)::int as refunded,
             count(*) filter (where p.kind = 'refund')::int as refunds ${base}`,
          args,
        );
        const items = await rows(
          `select p.id, p.order_code, p.kind, p.amount, p.method, p.backfilled, p.created_at, o.doc_name, o.plan, o.status as order_status,
             u.email as customer_email, a.email as actor_email ${base.replace('where', 'left join users a on a.id = p.actor where')}
           order by p.created_at desc, p.id desc limit ${all ? 5000 : size} offset ${all ? 0 : offset}`,
          args,
        );
        // số trên các tab: cùng từ khóa và khoảng ngày, không phụ thuộc tab đang chọn
        const [count] = await rows(`select count(*)::int as total, count(*) filter (where p.kind = 'refund')::int as refund ${base}`, [null, ...args.slice(1)]);
        return { items, total: sum.n, page, size, summary: { received: sum.received, refunded: sum.refunded, net: sum.received - sum.refunded, refunds: sum.refunds, allCount: count.total, refundCount: count.refund } };
      }
      if (b === 'orders') {
        if (method === 'GET') allow(me, 'orders.view');
        if (method === 'GET' && !c && url.searchParams.has('page')) {
          const sp = url.searchParams;
          const status = sp.get('status') || null;
          const delivery = sp.get('delivery') || null;
          if ((status && !ORDER_STATUSES.includes(status)) || (delivery && !['digital', 'print'].includes(delivery))) throw new Fail(400, 'Bộ lọc không hợp lệ.');
          const from = sp.get('from') || null;
          const to = sp.get('to') || null;
          if ([from, to].some((d) => d && (!/^\d{4}-\d{2}-\d{2}$/.test(d) || Number.isNaN(Date.parse(d))))) throw new Fail(400, 'Ngày không hợp lệ.');
          const { page, size, offset } = paging(sp);
          const all = sp.get('all') === '1';
          const where = `($4::date is null or ${LOCAL('o.created_at')} >= $4) and ($5::date is null or ${LOCAL('o.created_at')} <= $5)
            and ($1::text is null or o.status = $1) and ($2::text is null or o.delivery = $2)
            and ($3::text is null or o.code ilike $3 or o.doc_name ilike $3 or u.email ilike $3 or u.full_name ilike $3)`;
          const args = [status, delivery, like(sp.get('q')), from, to];
          const [{ n }] = await rows(`select count(*)::int as n from orders o left join users u on u.id = o.owner where ${where}`, args);
          const items = await rows(
            `select o.*, u.email as customer_email, u.full_name as customer_name,
               (select count(*)::int from photos p where p.order_code = o.code) as photos,
               (select p.id from photos p where p.order_code = o.code order by p.created_at limit 1) as photo_id
             from orders o left join users u on u.id = o.owner where ${where}
             order by o.created_at desc limit ${all ? 5000 : size} offset ${all ? 0 : offset}`,
            args,
          );
          return { items, total: n, page, size };
        }
        if (method === 'GET' && !c) return rows('select * from orders order by created_at desc limit 500');
        if (method === 'PATCH' && c) {
          const input = await json(req);
          allow(me, input.status === 'refunded' ? 'orders.refund' : 'orders.update');
          await as(async (q) => {
            if (!(await q.query('update orders set status = $2 where code = $1', [c, input.status])).rowCount) throw new Fail(404, 'Không có đơn này.');
          });
          // ảnh có thể đã được duyệt trước khi đơn được xác nhận trả tiền
          if (input.status === 'paid') void mailApproved('p.order_code', c);
          return {};
        }
      }
      // thư viện ảnh: chỉ ảnh còn hạn có lần kiểm duyệt mới nhất là "đạt"; ảnh quá hạn do purgeExpired tự xóa.
      // Danh sách phân trang kèm dung lượng tệp, chỉ trả thông tin, không trả nội dung ảnh.
      if (b === 'photos' && method === 'GET' && !c) {
        allow(me, 'images.view');
        const sp = url.searchParams;
        const status = sp.get('status') || null;
        if (status && !['stored', 'edited'].includes(status)) throw new Fail(400, 'Bộ lọc không hợp lệ.');
        const date = (v: string | null) => {
          if (!v) return null;
          if (!/^\d{4}-\d{2}-\d{2}$/.test(v) || Number.isNaN(Date.parse(v))) throw new Fail(400, 'Ngày không hợp lệ.');
          return v;
        };
        const { page, size, offset } = paging(sp);
        const all = sp.get('all') === '1';
        const args = [like(sp.get('q')), sp.get('label') || null, status, date(sp.get('from')), date(sp.get('to')), sp.get('order') || null];
        const from = `from (
            select p.id, p.owner, p.order_code, p.doc_name, p.size_label, p.created_at, p.expires_at, p.edited_at, p.contact, u.email as owner_email,
              case when p.edited_at is not null then 'edited' else 'stored' end as status,
              (select r.verdict from photo_reviews r where r.photo_id = p.id order by r.created_at desc, r.id desc limit 1) as verdict
            from photos p left join users u on u.id = p.owner) x
          where verdict = 'approved' and expires_at > now()
            and ($1::text is null or owner_email ilike $1 or order_code ilike $1 or id::text ilike $1 or owner::text ilike $1 or contact ilike $1)
            and ($2::text is null or size_label = $2) and ($3::text is null or status = $3)
            and ($4::date is null or (created_at at time zone 'Asia/Ho_Chi_Minh')::date >= $4::date)
            and ($5::date is null or (created_at at time zone 'Asia/Ho_Chi_Minh')::date <= $5::date)
            and ($6::text is null or order_code = $6)`;
        const [{ n, ...summary }] = await rows(
          `select count(*)::int as n, count(*) filter (where status = 'stored')::int as stored, count(*) filter (where status = 'edited')::int as edited ${from}`,
          args,
        );
        const items = await rows(`select * ${from} order by created_at desc limit ${all ? 1000 : size} offset ${all ? 0 : offset}`, args);
        const sizes = (await rows('select distinct size_label from photos order by 1')).map((r) => r.size_label);
        // dung lượng từng tệp trên đĩa; thiếu tệp thì để null
        await Promise.all(
          items.map(async (it) => {
            it.files = Object.fromEntries(
              await Promise.all(
                FILES.map(async (f) => [
                  f,
                  await stat(path.join(folder(it.id), f)).then(
                    (s) => s.size,
                    () => null,
                  ),
                ]),
              ),
            );
          }),
        );
        return { items, total: n, page, size, sizes, summary };
      }
      if (b === 'customers' && method === 'GET') {
        allow(me, 'customers.view');
        if (!c) {
          const sp = url.searchParams;
          const { page, size, offset } = paging(sp);
          const locked = sp.get('locked');
          const from = sp.get('from') || null;
          const to = sp.get('to') || null;
          if ([from, to].some((d) => d && (!/^\d{4}-\d{2}-\d{2}$/.test(d) || Number.isNaN(Date.parse(d))))) throw new Fail(400, 'Ngày không hợp lệ.');
          const all = sp.get('all') === '1';
          const args = [like(sp.get('q')), locked === null || locked === '' ? null : locked === '1', from, to];
          const where = `u.role = 'user' and ($1::text is null or u.email ilike $1 or u.full_name ilike $1 or u.id::text ilike $1) and ($2::boolean is null or u.locked = $2) and ($3::date is null or ${LOCAL('u.created_at')} >= $3) and ($4::date is null or ${LOCAL('u.created_at')} <= $4)`;
          const [{ n }] = await rows(`select count(*)::int as n from users u where ${where}`, args);
          const items = await rows(
            `select u.id, u.email, u.full_name, u.locked, u.created_at,
               coalesce(o.n, 0)::int as orders, coalesce(o.spent, 0)::int as spent, coalesce(p.n, 0)::int as photos
             from users u
             left join (select owner, count(*) as n, sum(total) filter (where status in ('paid', 'done')) as spent from orders group by owner) o on o.owner = u.id
             left join (select owner, count(*) as n from photos group by owner) p on p.owner = u.id
             where ${where} order by u.created_at desc limit ${all ? 5000 : size} offset ${all ? 0 : offset}`,
            args,
          );
          return { items, total: n, page, size };
        }
        if (!UUID.test(c)) throw new Fail(404, 'Không có khách này.');
        const [user] = await rows(`select id, email, full_name, role, locked, created_at from users where id = $1 and role = 'user'`, [c]);
        if (!user) throw new Fail(404, 'Không có khách này.');
        return {
          user,
          orders: await rows('select code, doc_name, size_label, plan, qty, total, delivery, status, created_at from orders where owner = $1 order by created_at desc limit 100', [c]),
          photos: await rows('select id, order_code, doc_name, size_label, created_at, expires_at, edited_at from photos where owner = $1 order by created_at desc limit 100', [c]),
          activity: await rows('select action, target, created_at from audit_log where target = $2 or target in (select code from orders where owner = $1) order by id desc limit 50', [c, user.email]),
        };
      }
      if (method === 'GET' && b === 'audit') {
        allow(me, 'audit.view');
        return rows('select l.id, l.action, l.target, l.created_at, u.email as actor from audit_log l left join users u on u.id = l.actor order by l.id desc limit 300');
      }
    }

    throw new Fail(404, 'Không có đường dẫn này.');
  }

  return createServer((req, res) => {
    const send = (status: number, value: unknown) => {
      if (res.headersSent) return res.end();
      res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' });
      res.end(JSON.stringify(value));
    };
    route(req, res).then(
      (value) => value !== undefined && send(200, value),
      (error: Error & { code?: string; status?: number }) => {
        if (error instanceof Fail) return send(error.status, { error: error.message });
        if (error.code === '23505') return send(409, { error: 'Mã hoặc email này đã có.' });
        // lỗi dữ liệu (ràng buộc, kiểu), lỗi do luật chặn có chủ ý trong SQL
        if (error.code === 'P0001') return send(400, { error: error.message });
        if (error.code?.startsWith('22') || error.code?.startsWith('23')) return send(400, { error: 'Dữ liệu không hợp lệ.' });
        if (error.code === '42501') return send(403, { error: 'Bạn không có quyền làm việc này.' });
        console.error(error);
        send(500, { error: 'Máy chủ gặp lỗi.' });
      },
    );
  });
}
