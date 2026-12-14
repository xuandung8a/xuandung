/** npm run db:setup: tạo cơ sở dữ liệu và bảng, rồi chạy các nâng cấp chưa chạy. Chạy lại nhiều lần không sao. */
import { database, setup } from './db.ts';

try {
  console.log((await setup()) ? `Đã cài hoặc nâng cấp cơ sở dữ liệu "${database()}".` : `Cơ sở dữ liệu "${database()}" đã đầy đủ, không đổi gì.`);
} catch (error) {
  console.error(`Không cài được: ${(error as Error).message}\nKiểm tra PGHOST, PGPORT, PGUSER, PGPASSWORD trong tệp .env.`);
  process.exit(1);
}
