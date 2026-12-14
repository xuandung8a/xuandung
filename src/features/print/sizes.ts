/**
 * Cấu hình kích thước dùng chung cho toàn bộ phần xuất và in ảnh. Khổ ảnh khai báo bằng kích thước thật (mm);
 * số điểm ảnh luôn tính từ đó theo DPI: pixels = (cm / 2.54) × DPI. Thêm khổ mới chỉ cần sửa tệp này.
 */

export const PRINT_DPI = 300;
/** Dưới mức này ảnh in ra bắt đầu thấy mờ, nên cảnh báo khách. */
export const MIN_PRINT_DPI = 240;

export interface PrintSize {
  label: string;
  wMm: number;
  hMm: number;
}

const size = (label: string, wMm: number, hMm: number): PrintSize => ({ label, wMm, hMm });

/** Khổ ảnh thẻ. Chú ý "4×6 cm" là ảnh thẻ, khác hẳn giấy "4×6 inch" (10,16×15,24 cm). */
export const PHOTO_SIZES = {
  s2x3: size('2×3 cm', 20, 30),
  s3x4: size('3×4 cm', 30, 40),
  s4x4: size('4×4 cm', 40, 40),
  s4x6: size('4×6 cm', 40, 60),
  s5x5: size('5×5 cm', 50, 50),
  s35x45: size('35×45 mm', 35, 45),
  s35x50: size('35×50 mm', 35, 50),
  s40x50: size('40×50 mm', 40, 50),
  s51x51: size('51×51 mm', 51, 51),
  us2x2in: size('2×2 inch (Visa Mỹ)', 50.8, 50.8),
  s33x48: size('33×48 mm (Trung Quốc)', 33, 48),
  s5x7: size('5×7 cm (Canada, khổ lớn)', 50, 70),
} as const satisfies Record<string, PrintSize>;

/** Khổ giấy in. */
export const PAPER_SIZES = {
  p10x15: size('10×15 cm', 100, 150),
} as const satisfies Record<string, PrintSize>;

export const inchToPx = (inch: number, dpi = PRINT_DPI) => Math.round(inch * dpi);
export const cmToPx = (cm: number, dpi = PRINT_DPI) => Math.round((cm / 2.54) * dpi);
export const mmToPx = (mm: number, dpi = PRINT_DPI) => Math.round((mm / 25.4) * dpi);

export const sizeToPx = (s: Pick<PrintSize, 'wMm' | 'hMm'>, dpi = PRINT_DPI) => ({ w: mmToPx(s.wMm, dpi), h: mmToPx(s.hMm, dpi) });

/** Khổ do người dùng nhập, tính bằng mm. */
export function customSize(wMm: number, hMm: number): PrintSize {
  const ok = (v: number) => Number.isFinite(v) && v >= 10 && v <= 300;
  if (!ok(wMm) || !ok(hMm)) throw new RangeError('Kích thước phải từ 10 đến 300 mm.');
  return size(`${wMm}×${hMm} mm`, wMm, hMm);
}

/** Số điểm ảnh gốc thật sự có trên mỗi inch khi in một cạnh dài `mm`. */
export const effectiveDpi = (sourcePx: number, mm: number) => sourcePx / (mm / 25.4);
