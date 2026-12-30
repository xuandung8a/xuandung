/** Quyền lợi gói Start up, dùng chung cho bảng Nâng cấp và thẻ Chuyên viên. {days} = số ngày lưu trữ trong cấu hình. */
export const STARTUP_FEATURES: { t: string; sub?: string[] }[] = [
  { t: 'Kiểm duyệt bởi nhân viên', sub: ['Kiểm tra tóc, tai, vai, cổ', 'Kiểm tra nền trắng, ánh sáng, độ nét', 'Phát hiện lỗi AI chưa xử lý được', 'Yêu cầu chỉnh sửa nếu ảnh chưa đạt'] },
  { t: 'Kiểm tra tiêu chuẩn ảnh nâng cao', sub: ['Kiểm tra tỷ lệ khuôn mặt', 'Kiểm tra vị trí mắt, đầu và vai', 'Kiểm tra kích thước ảnh', 'Cảnh báo ảnh có nguy cơ không đạt yêu cầu'] },
  { t: 'Nhận ảnh qua email hoặc Zalo, lưu {days} ngày' },
  { t: 'Tải ảnh không watermark' },
  { t: 'Tờ in 10×15 cm ghép nhiều ảnh' },
  { t: 'Điều chỉnh ảnh nếu phát hiện lỗi' },
  { t: 'Xác nhận ảnh đạt tiêu chuẩn trước khi bàn giao' },
  { t: 'Đúng trang phục, kích thước tiêu chuẩn, đạt yêu cầu hồ sơ' },
  { t: 'Hỗ trợ hoàn tiền nếu không đạt cam kết' },
];

/** Quyền lợi gói Pro: dịch vụ in ấn và giao ảnh, cộng mọi quyền lợi của Start up. */
export const PRO_FEATURES: { t: string; sub?: string[] }[] = [
  { t: 'Có nhân viên kiểm duyệt ảnh' },
  { t: 'In ảnh thẻ cho bạn', sub: ['In đúng khổ ảnh đã chọn', 'Tờ in 10×15 cm xếp sẵn nhiều ảnh', 'Có đường cắt sẵn để cắt gọn'] },
  { t: 'Giao ảnh in tận nơi', sub: ['Nhập địa chỉ nhận hàng khi đặt đơn', 'Phí in và phí giao hiển thị rõ trước khi thanh toán'] },
  { t: 'Nhiều khổ ảnh trong một đơn' },
  { t: 'Thêm trang phục vest, sơ mi' },
];

/** quyền lợi gói Thay trang phục; kiểm duyệt là phần mua thêm */
export const OUTFIT_FEATURES = [
  { t: 'Chuẩn nền theo từng loại giấy tờ: trắng, xanh' },
  { t: 'Trang phục chỉnh tề, chuẩn hồ sơ: sơ mi, vest, polo, áo dài' },
  { t: 'Đẹp như chụp tại studio' },
  { t: 'Chuẩn kích thước 2×3, 3×4, 4×6, ảnh in 300 DPI' },
  { t: 'Làm đẹp da tự nhiên, vẫn đúng nét của bạn' },
  { t: 'Xem trước miễn phí 3 lần, hài lòng mới thanh toán' },
  { t: 'Ảnh không chữ chìm, tải khi đã xác nhận thanh toán' },
];
