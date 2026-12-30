# Phân quyền admin và nhân viên (duyệt ngày 05/12/2026)

**Mục tiêu:** admin xem doanh thu, lượt truy cập, số người tạo ảnh, quản lý tài khoản; nhân viên xem và sửa ảnh thẻ khách đã đồng ý lưu.
**Không làm:** cổng thanh toán, quản lý giá, khiếu nại, tự xóa ảnh theo lịch, xác nhận email, quên mật khẩu.

**Cách chọn:** backend Node (`server/`) với PostgreSQL của chủ dự án, ảnh lưu trên đĩa. Đã cân nhắc Supabase (đổi theo yêu cầu: muốn dùng SQL riêng) và chỉ giấu menu ở trình duyệt (không bảo mật).

**Vai trò:** `user` (mặc định), `staff`, `admin`. Admin đầu tiên tạo bằng `npm run db:admin`. Khóa tài khoản hoặc đổi mật khẩu thì mọi phiên hết hiệu lực.

**Quyền:** kiểm ở backend và bằng luật theo hàng (`server/db/schema.sql`). Nhân viên không thấy doanh thu, tài khoản, nhật ký, không xóa ảnh.

**Dữ liệu:** ảnh chỉ tải lên khi khách đánh dấu đồng ý, hạn 30 ngày. Đơn trả phí được ghi lên máy chủ; doanh thu chỉ tính đơn admin đã xác nhận; giá do cơ sở dữ liệu tính. Bản gốc không bị ghi đè khi nhân viên sửa.

**Chưa cấu hình** (`VITE_BACKEND` trống): web chạy như cũ, không gửi gì đi.
