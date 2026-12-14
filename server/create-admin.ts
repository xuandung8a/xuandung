/** npm run db:admin: bạn tự nhập email và mật khẩu cho tài khoản quản trị cao nhất (super_admin). Email đã có thì được nâng lên super_admin và đổi mật khẩu. */
import { createInterface } from 'node:readline';
import { Writable } from 'node:stream';
import { hashPassword, makePool } from './db.ts';

let hide = false;
const out = new Writable({
  write(chunk, _encoding, done) {
    if (!hide) process.stdout.write(chunk);
    done();
  },
});
const rl = createInterface({ input: process.stdin, output: out, terminal: process.stdin.isTTY });
const lines = rl[Symbol.asyncIterator]();
async function ask(question: string, secret = false) {
  process.stdout.write(question);
  hide = secret;
  const { value } = await lines.next();
  hide = false;
  if (secret) process.stdout.write('\n');
  return String(value ?? '');
}

const email = (await ask('Email super admin: ')).trim().toLowerCase();
const password = await ask('Mật khẩu (ít nhất 8 ký tự, không hiện khi gõ): ', true);
const again = await ask('Nhập lại mật khẩu: ', true);
rl.close();
if (!/^\S+@\S+\.\S+$/.test(email) || password.length < 8 || password !== again) {
  console.error('Email không hợp lệ, mật khẩu quá ngắn hoặc hai lần nhập không khớp.');
  process.exit(1);
}
const pool = makePool();
await pool.query(
  `insert into users (email, password_hash, role) values ($1, $2, 'super_admin')
   on conflict (email) do update set password_hash = excluded.password_hash, role = 'super_admin', locked = false`,
  [email, await hashPassword(password)],
);
await pool.end();
console.log(`Đã có tài khoản super admin: ${email}`);
