/** Kết nối PostgreSQL (đọc PGHOST, PGPORT, PGUSER, PGPASSWORD, PGDATABASE), mật khẩu và quyền theo từng yêu cầu. */
import { randomBytes, scrypt, timingSafeEqual } from 'node:crypto';
import { readdir, readFile } from 'node:fs/promises';
import pg from 'pg';

export const database = () => process.env.PGDATABASE || 'pixaid';

export function makePool(config: pg.PoolConfig = {}) {
  return new pg.Pool({ database: database(), max: 10, ...config });
}

/** Chạy truy vấn với đúng quyền của người gọi (null = khách). */
export async function asUser<T>(pool: pg.Pool, uid: string | null, run: (q: pg.PoolClient) => Promise<T>): Promise<T> {
  const client = await pool.connect();
  try {
    await client.query('begin');
    await client.query(`set local role ${uid ? 'pixaid_auth' : 'pixaid_anon'}`);
    await client.query(`select set_config('pixaid.uid', $1, true)`, [uid ?? '']);
    const out = await run(client);
    await client.query('commit');
    return out;
  } catch (error) {
    await client.query('rollback');
    throw error;
  } finally {
    client.release();
  }
}

/** Tạo cơ sở dữ liệu nếu chưa có rồi dựng bảng nếu chưa dựng. Chạy lại nhiều lần không sao. */
export async function setup(config: pg.ClientConfig = {}) {
  const name = config.database ?? database();
  if (!/^[a-z_][a-z0-9_]*$/.test(name)) throw new Error('Tên cơ sở dữ liệu chỉ gồm chữ thường, số và dấu gạch dưới.');
  const root = new pg.Client({ ...config, database: 'postgres' });
  await root.connect();
  try {
    const found = await root.query('select 1 from pg_database where datname = $1', [name]);
    if (!found.rowCount) await root.query(`create database ${name} encoding 'UTF8' template template0`);
  } finally {
    await root.end();
  }
  const client = new pg.Client({ ...config, database: name });
  await client.connect();
  try {
    let changed = false;
    if (!(await client.query(`select to_regclass('public.users') as t`)).rows[0].t) {
      // một lệnh nhiều câu chạy trong một giao dịch: lỗi giữa chừng thì không để lại bảng dở dang
      await client.query(await readFile(new URL('./db/schema.sql', import.meta.url), 'utf8'));
      changed = true;
    }
    for (const file of await pendingMigrations(client)) {
      await client.query('begin');
      try {
        await client.query(await readFile(new URL(`./db/migrations/${file}`, import.meta.url), 'utf8'));
        await client.query('insert into schema_migrations (name) values ($1)', [file]);
        await client.query('commit');
      } catch (error) {
        await client.query('rollback');
        throw new Error(`Nâng cấp ${file} lỗi: ${(error as Error).message}`);
      }
      changed = true;
    }
    return changed;
  } finally {
    await client.end();
  }
}

/** Các tệp nâng cấp trong server/db/migrations chưa chạy trên cơ sở dữ liệu này, theo thứ tự tên. */
export async function pendingMigrations(db: pg.Client | pg.Pool) {
  await db.query('create table if not exists schema_migrations (name text primary key, applied_at timestamptz not null default now())');
  const done = new Set((await db.query('select name from schema_migrations')).rows.map((r) => r.name as string));
  const files = (await readdir(new URL('./db/migrations/', import.meta.url))).filter((f) => f.endsWith('.sql')).sort();
  return files.filter((f) => !done.has(f));
}

const derive = (password: string, salt: Buffer) =>
  new Promise<Buffer>((resolve, reject) => scrypt(password.normalize('NFKC'), salt, 64, (e, key) => (e ? reject(e) : resolve(key))));

export async function hashPassword(password: string) {
  const salt = randomBytes(16);
  return `${salt.toString('hex')}:${(await derive(password, salt)).toString('hex')}`;
}

export async function checkPassword(password: string, stored: string) {
  const [salt, key] = stored.split(':');
  return timingSafeEqual(Buffer.from(key, 'hex'), await derive(password, Buffer.from(salt, 'hex')));
}
