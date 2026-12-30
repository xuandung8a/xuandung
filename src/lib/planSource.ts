/**
 * Gói trả phí được chọn ở đâu: trước khi có ảnh (bảng Nâng cấp ở đầu trang) thì Xuất ảnh sang thẳng thanh toán;
 * chọn ngay lúc xuất ảnh thì quay lại xuất lần nữa vẫn phải được chọn lại gói. Giá trị nằm ngoài component
 * vì bước xem trước bị gỡ khi sang bước thanh toán.
 */
let atExport = false;
export const setPlanAtExport = (v: boolean) => {
  atExport = v;
};
export const planChosenAtExport = () => atExport;

// bước thanh toán tự tạo đơn để hiện mã QR ngay, không bắt bấm thêm
let qr = false;
export const requestQr = (v = true) => {
  qr = v;
};
export const qrRequested = () => qr;

// trả tiền cho lượt thay trang phục tiếp theo xong thì quay lại bước xem trước và chạy AI
type Run = { style: string; credit: { code: string; key: string } };
let pending: Run | null = null;
export const setPendingRun = (r: Run) => {
  pending = r;
};
export const takePendingRun = () => {
  const r = pending;
  pending = null;
  return r;
};

// đã chọn gói trả phí mà ảnh chưa thay trang phục: chưa thay thì không cho lưu, chọn lại gói Miễn phí mới bỏ
let mustDress = false;
export const setMustDress = (v: boolean) => {
  mustDress = v;
};
export const dressRequired = () => mustDress;
