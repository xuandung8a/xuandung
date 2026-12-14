/** Gửi một thư thử tới chính hộp thư SMTP_USER để biết cấu hình email đã đúng chưa: npm run mail:test */
import { smtpMailer } from './mail.ts';

const send = smtpMailer();
if (!send) {
  console.error('Chưa đủ cấu hình: điền SMTP_HOST, SMTP_USER, SMTP_PASS trong file .env.');
  process.exit(1);
}
try {
  await send({ to: process.env.SMTP_USER!, subject: 'PixaID: thư thử', text: 'Cấu hình gửi email đã chạy.' });
  console.log(`Đã gửi thư thử tới ${process.env.SMTP_USER}. Mở hộp thư để xem.`);
} catch (error) {
  console.error(`Không gửi được: ${(error as Error).message}`);
  process.exit(1);
}
