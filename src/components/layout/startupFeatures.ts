/** Quyền lợi gói Start up, dùng chung cho bảng Nâng cấp và thẻ Chuyên viên. {days} = số ngày lưu trữ trong cấu hình. */
export const STARTUP_FEATURES: { t: string; sub?: string[] }[] = [
  { t: 'Kiểm duyệt bởi nhân viên (sắp ra mắt)', sub: ['Kiểm tra tóc, tai, vai, cổ', 'Kiểm tra nền trắng, ánh sáng, độ nét', 'Phát hiện lỗi AI chưa xử lý được', 'Yêu cầu chỉnh sửa nếu ảnh chưa đạt'] },
  { t: 'Kiểm tra tiêu chuẩn ảnh nâng cao (sắp ra mắt)', sub: ['Kiểm tra tỷ lệ khuôn mặt', 'Kiểm tra vị trí mắt, đầu và vai', 'Kiểm tra kích thước ảnh', 'Cảnh báo ảnh có nguy cơ không đạt yêu cầu'] },
  { t: 'Lưu trữ và tải lại ảnh trong {days} ngày' },
  { t: 'Tải ảnh không watermark (sắp ra mắt)' },
  { t: 'Tờ in 10×15 cm ghép nhiều ảnh (sắp ra mắt)' },
  { t: 'Điều chỉnh ảnh nếu phát hiện lỗi (sắp ra mắt)' },
  { t: 'Xác nhận ảnh đạt tiêu chuẩn trước khi bàn giao (sắp ra mắt)' },
  { t: 'Hỗ trợ hoàn tiền nếu không đạt cam kết (sắp ra mắt)' },
];
