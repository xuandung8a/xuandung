# Bật phân quyền admin và nhân viên (PostgreSQL)

Chưa làm các bước này thì web vẫn chạy như cũ và không gửi gì lên máy chủ.

## Cài một lần

1. Trong thư mục dự án, tạo tệp `.env` (chép từ `.env.example`) và điền:

   ```
   VITE_BACKEND=1
   PGHOST=localhost
   PGPORT=5432
   PGUSER=postgres
   PGPASSWORD=mật khẩu bạn đặt khi cài PostgreSQL
   PGDATABASE=pixaid
   ```

   Tệp `.env` đã được git bỏ qua.
2. `npm run db:setup` — tạo cơ sở dữ liệu `pixaid` và các bảng, và áp các bản nâng cấp trong `server/db/migrations/` (chạy lại khi cập nhật code; backend không khởi động nếu còn bản chưa áp). Bản `001_permissions` thêm vai trò Hỗ trợ và Super Admin; nếu chưa có Super Admin thì tài khoản admin lâu đời nhất được nâng lên Super Admin.
3. `npm run db:admin` — tự nhập email và mật khẩu cho tài khoản Super Admin.

## Chạy hằng ngày

Mở hai cửa sổ lệnh:

```
npm run server
```

```
npm run dev
```

Mở http://localhost:5173/login. Admin vào `/admin`, nhân viên vào `/nhan-vien`. Super Admin, Admin và Hỗ trợ vào `/admin`.

## Vai trò và quyền

- **Super Admin**: có mọi quyền, là người duy nhất tạo/sửa Admin và đổi ma trận quyền.
- **Admin**: mặc định có mọi quyền nghiệp vụ; tạo và sửa nhân viên, hỗ trợ; không sửa được Admin khác.
- **Hỗ trợ khách hàng**: mặc định chỉ xem Dashboard, đơn hàng, khách hàng, thư viện ảnh (không xem ảnh gốc, không sửa, không hoàn tiền).
- **Nhân viên**: sửa ảnh khách ở `/nhan-vien`.

Quyền theo cặp mục + hành động (xem, thêm, sửa, xóa, hoàn tiền, xem ảnh gốc), chỉnh ở **Admin & Phân quyền → Ma trận quyền** (chỉ Super Admin). Backend kiểm tra từng lệnh gọi, cơ sở dữ liệu kiểm tra lại bằng luật theo hàng (`app_can`). Mọi thay đổi quyền và tài khoản ghi vào nhật ký; nhật ký không ai sửa hay xóa được.

Xem dữ liệu bằng pgAdmin 4: cơ sở dữ liệu `pixaid` → Schemas → public → Tables. Không sửa tay cột `password_hash`.

## Dữ liệu nằm ở đâu

- Bảng: PostgreSQL, cơ sở dữ liệu `pixaid`.
- Ảnh khách đồng ý lưu: thư mục `server/data/photos`.
- Sao lưu cần cả hai (pgAdmin: chuột phải `pixaid` → Backup; và chép thư mục ảnh).

## Giới hạn cần biết

- Chưa có xác nhận email và quên mật khẩu. Nhân viên quên mật khẩu thì admin đổi; admin quên thì chạy lại `npm run db:admin`.
- Ảnh quá hạn 30 ngày không tự xóa: admin bấm **Dữ liệu ảnh → Xóa ảnh quá hạn**.
- Đăng nhập Google/Facebook hiện có trên web không nối với backend, nên không dùng để phân quyền.
- Đơn giá nằm ở cả `wizard.tsx` (PLANS) và hàm `price_order` trong `server/db/schema.sql`.
- `schema.sql` chỉ chạy khi cơ sở dữ liệu chưa có bảng; muốn đổi bảng sau này cần viết lệnh nâng cấp riêng.
- Backend chỉ nghe trên máy này. Muốn đưa ra internet cần máy chủ bật liên tục, HTTPS (đặt `COOKIE_SECURE=1`), và một máy chủ web phục vụ `dist/` đồng thời chuyển `/api` về cổng 8787. Khi đứng sau máy chủ chuyển tiếp, giới hạn số lần thử sẽ tính chung cho mọi khách nên cần chỉnh lại.
- Ai cũng gửi được sự kiện truy cập, đơn và ảnh (có giới hạn tần suất), nên số liệu có thể bị làm giả và ổ đĩa có thể bị gửi đầy. Cần thêm lớp chống robot trước khi mở công khai.
- Các trang chính sách còn những câu viết cho hệ thống lớn hơn (ví dụ mã hóa AES-256); cần người rà lại trước khi nhận ảnh khách thật.
