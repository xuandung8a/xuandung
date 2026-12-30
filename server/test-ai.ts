/**
 * Thử AI ghép áo trên một ảnh: npm run ai:test -- "C:\duong\dan\anh.jpg"
 * Kết quả lưu cạnh ảnh gốc với đuôi -ai.png. Mỗi lần chạy là một lần gọi OpenAI có tính phí.
 */
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { dressShirt, aiConfigured } from './ai.ts';
import { imageType } from './app.ts';

const file = process.argv[2];
if (!file) {
  console.error('Cách dùng: npm run ai:test -- "đường dẫn tới ảnh"');
  process.exit(1);
}
if (!aiConfigured()) {
  console.error('Chưa có OPENAI_API_KEY trong file .env.');
  process.exit(1);
}
const image = await readFile(file);
const type = imageType(image);
if (!type) {
  console.error('Tệp này không phải ảnh JPEG, PNG hoặc WebP.');
  process.exit(1);
}
console.log('Đang gửi ảnh tới OpenAI, thường mất 20 đến 60 giây...');
try {
  const started = Date.now();
  const out = await dressShirt(image, type);
  const target = path.join(path.dirname(file), `${path.basename(file, path.extname(file))}-ai.png`);
  await writeFile(target, out);
  console.log(`Xong sau ${Math.round((Date.now() - started) / 1000)} giây. Ảnh kết quả: ${target}`);
} catch (error) {
  console.error(`Không làm được: ${(error as Error).message}`);
  process.exit(1);
}
