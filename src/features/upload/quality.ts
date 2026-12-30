/** Các phép tính nhỏ (không đụng canvas) cho độ nét xem trước và độ sáng ảnh thẻ, để kiểm thử được. */

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/**
 * Số điểm ngang của ảnh xem trước: đúng số điểm màn hình sẽ hiện (bề rộng CSS × tỉ lệ màn hình) thì trình duyệt không
 * phải kéo giãn gây mờ. Không vượt số điểm thật trong vùng cắt: phóng thêm chỉ là nội suy, không thêm chi tiết.
 */
export function previewWidth(cssWidth: number, devicePixelRatio: number, cropWidth: number): number {
  if (!(cssWidth > 0)) return 400;
  const want = Math.round(cssWidth * Math.max(1, devicePixelRatio));
  return Math.max(200, Math.min(want, Math.floor(cropWidth), 1200));
}

/** Mặt tối hơn mức này (thang 0..255) thì được nâng sáng. Cao hơn là đủ sáng. */
const FACE_DARK = 120;
/** Độ sáng mặt hướng tới khi nâng. Khá thấp để không làm trắng da. */
const FACE_TARGET = 118;
/** Dưới mức này coi là đo nhầm (mặt nằm lệch vào vùng tối), bỏ qua. */
const FACE_IMPLAUSIBLE = 30;
const MAX_LIFT = 1.4;
/** Mặt sáng hơn mức này (thang 0..255) thì được hạ xuống, về mức FACE_BRIGHT_TARGET. */
const FACE_BRIGHT = 170;
const FACE_BRIGHT_TARGET = 155;

/**
 * Chỉnh độ sáng, tương phản nhẹ cho cả ảnh. Cách cũ chỉ nhìn trung bình cả ảnh nên mặt tối trước tường sáng không được
 * nâng; giờ mặt tối (`faceLuma`, nếu đo được) cũng được nâng, tối đa 40%; mặt quá sáng thì hạ xuống, tối đa 20%.
 */
export function exposureFor(meanLuma: number, stdLuma: number, faceLuma: number | null): { brightness: number; contrast: number } | null {
  let b = clamp(1 + ((128 - meanLuma) / 255) * 0.5, 0.88, MAX_LIFT);
  if (faceLuma !== null && faceLuma > FACE_BRIGHT) b = Math.min(b, Math.max(0.8, FACE_BRIGHT_TARGET / faceLuma));
  if (faceLuma !== null && faceLuma >= FACE_IMPLAUSIBLE && faceLuma < FACE_DARK) b = Math.max(b, Math.min(MAX_LIFT, FACE_TARGET / faceLuma));
  const contrast = stdLuma < 45 ? 1.08 : 1;
  return Math.abs(b - 1) > 0.03 || contrast !== 1 ? { brightness: Number(b.toFixed(2)), contrast } : null;
}
