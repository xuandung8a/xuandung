/** Chạy backend: npm run server. Mặc định chỉ nghe trên máy này (127.0.0.1:8787). */
import { fileURLToPath } from 'node:url';
import { cancelUnpaid, createApp, purgeExpired } from './app.ts';
import { makePool, pendingMigrations } from './db.ts';
import { smtpMailer } from './mail.ts';

const pool = makePool();
const uploads = process.env.UPLOAD_DIR || fileURLToPath(new URL('./data/photos', import.meta.url));
const port = Number(process.env.API_PORT) || 8787;
const host = process.env.API_HOST || '127.0.0.1';

try {
  await pool.query('select 1 from users limit 1');
  const pending = await pendingMigrations(pool);
  if (pending.length) {
    console.error(`Cơ sở dữ liệu cần nâng cấp (${pending.join(', ')}). Chạy: npm run db:setup`);
    process.exit(1);
  }
} catch (error) {
  console.error(`Không đọc được cơ sở dữ liệu: ${(error as Error).message}\nKiểm tra tệp .env rồi chạy: npm run db:setup`);
  process.exit(1);
}
// dọn ảnh quá hạn ngay khi khởi động rồi mỗi giờ một lần
const purge = () =>
  purgeExpired(pool, uploads)
    .then((n) => n && console.log(`Đã tự xóa ${n} ảnh quá hạn lưu.`))
    .catch((error: Error) => console.error(`Không dọn được ảnh quá hạn: ${error.message}`));
await purge();
setInterval(purge, 60 * 60_000);
// hủy đơn chờ chuyển khoản quá 15 phút, mỗi phút một lần
setInterval(() => cancelUnpaid(pool).catch((error: Error) => console.error(`Không hủy được đơn quá hạn: ${error.message}`)), 60_000);

const sendMail = smtpMailer();
if (!sendMail) console.log('Chưa cấu hình SMTP trong .env nên không gửi email cho khách.');

createApp({ pool, uploads, secureCookie: process.env.COOKIE_SECURE === '1', sendMail, siteUrl: process.env.PUBLIC_URL || undefined }).listen(port, host, () => console.log(`API PixaID: http://${host}:${port}`));
