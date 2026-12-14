/** Gửi thư qua SMTP có TLS ngay từ đầu (cổng 465), có thể kèm một ảnh. Cấu hình trong .env; thiếu cấu hình thì không gửi. */
import { connect } from 'node:tls';

export interface Mail {
  to: string;
  subject: string;
  text: string;
  attachment?: { name: string; type: string; data: Buffer };
}
export type SendMail = (mail: Mail) => Promise<void>;

const b64 = (data: string | Buffer) => Buffer.from(data).toString('base64');
const wrap = (data: string | Buffer) => b64(data).replace(/.{76}/g, '$&\r\n');

export function smtpMailer(env: NodeJS.ProcessEnv = process.env): SendMail | undefined {
  const { SMTP_HOST: host, SMTP_USER: user, SMTP_PASS: pass } = env;
  if (!host || !user || !pass) return undefined;
  const port = Number(env.SMTP_PORT) || 465;
  const from = env.SMTP_FROM || user;

  return (mail) =>
    new Promise((resolve, reject) => {
      // chặn chèn thêm dòng tiêu đề hoặc lệnh SMTP qua địa chỉ
      if (/[\r\n<>]/.test(mail.to)) return reject(new Error('Địa chỉ nhận không hợp lệ.'));
      const mark = `pixaid-${Date.now().toString(36)}`;
      const message = [
        `From: PixaID <${from}>`,
        `To: <${mail.to}>`,
        `Subject: =?UTF-8?B?${b64(mail.subject)}?=`,
        `Date: ${new Date().toUTCString()}`,
        'MIME-Version: 1.0',
        `Content-Type: multipart/mixed; boundary="${mark}"`,
        '',
        `--${mark}`,
        'Content-Type: text/plain; charset=UTF-8',
        'Content-Transfer-Encoding: base64',
        '',
        wrap(mail.text),
        ...(mail.attachment
          ? [
              `--${mark}`,
              `Content-Type: ${mail.attachment.type}; name="${mail.attachment.name}"`,
              `Content-Disposition: attachment; filename="${mail.attachment.name}"`,
              'Content-Transfer-Encoding: base64',
              '',
              wrap(mail.attachment.data),
            ]
          : []),
        `--${mark}--`,
        '.',
      ].join('\r\n');
      // [mã chờ đợi, lệnh gửi sau khi nhận được mã đó]
      const steps: [number, string][] = [
        [220, 'EHLO pixaid'],
        [250, 'AUTH LOGIN'],
        [334, b64(user)],
        [334, b64(pass)],
        [235, `MAIL FROM:<${from}>`],
        [250, `RCPT TO:<${mail.to}>`],
        [250, 'DATA'],
        [354, message],
        [250, 'QUIT'],
      ];
      const socket = connect({ host, port, servername: host });
      const fail = (error: Error) => {
        socket.destroy();
        reject(error);
      };
      let buffer = '';
      socket.setTimeout(20_000, () => fail(new Error('Máy chủ thư không trả lời.')));
      socket.on('error', fail);
      socket.on('close', () => reject(new Error('Máy chủ thư đóng kết nối.')));
      socket.setEncoding('utf8');
      socket.on('data', (chunk: string) => {
        buffer += chunk;
        // trả lời nhiều dòng kết thúc ở dòng "250 " (có dấu cách sau mã)
        const done = /(?:^|\n)(\d{3}) [^\n]*\n$/.exec(buffer);
        if (!done) return;
        buffer = '';
        const step = steps.shift();
        if (!step || Number(done[1]) !== step[0]) return fail(new Error(`Máy chủ thư từ chối (mã ${done[1]}).`));
        socket.write(`${step[1]}\r\n`);
        if (!steps.length) {
          resolve();
          socket.end();
        }
      });
    });
}
