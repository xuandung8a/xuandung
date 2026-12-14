/**
 * Dàn nhiều ảnh thẻ lên một tờ giấy in. Mọi phép tính dùng cm/mm và DPI rồi quy ra điểm ảnh nguyên,
 * không phụ thuộc kích thước hiển thị trên màn hình.
 */
import { PAPER_SIZES, PRINT_DPI, mmToPx, sizeToPx, type PrintSize } from './sizes.ts';

export interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface SheetOptions {
  photo: PrintSize;
  paper?: PrintSize;
  /** khoảng cách giữa hai ảnh */
  gapMm?: number;
  /** lề tối thiểu quanh trang, nơi đặt vạch cắt */
  marginMm?: number;
  dpi?: number;
}

export interface SheetSettings {
  gapMm: number;
  marginMm: number;
  /** vẽ viền và vạch cắt */
  guides: boolean;
}

export const DEFAULT_SHEET: SheetSettings = { gapMm: 2, marginMm: 3, guides: true };

export interface SheetPlan {
  dpi: number;
  orientation: 'portrait' | 'landscape';
  widthPx: number;
  heightPx: number;
  photo: { w: number; h: number };
  cols: number;
  rows: number;
  gapPx: number;
  marginPx: number;
  /** góc trên trái của từng ảnh */
  slots: { x: number; y: number }[];
}

/** Xếp được nhiều ảnh nhất: thử cả giấy dọc và giấy ngang, ảnh luôn giữ nguyên chiều và kích thước. */
export function planSheet({ photo, paper = PAPER_SIZES.p10x15, gapMm = DEFAULT_SHEET.gapMm, marginMm = DEFAULT_SHEET.marginMm, dpi = PRINT_DPI }: SheetOptions): SheetPlan {
  if (!(gapMm >= 0) || !(marginMm >= 0)) throw new RangeError('Lề và khoảng cách không được âm.');
  const size = sizeToPx(photo, dpi);
  const sheet = sizeToPx(paper, dpi);
  const gapPx = mmToPx(gapMm, dpi);
  const marginPx = mmToPx(marginMm, dpi);
  const fit = (space: number, side: number) => Math.max(0, Math.floor((space - 2 * marginPx + gapPx) / (side + gapPx)));

  const [portrait, landscape] = (
    [
      ['portrait', sheet.w, sheet.h],
      ['landscape', sheet.h, sheet.w],
    ] as const
  ).map(([orientation, widthPx, heightPx]) => ({ orientation, widthPx, heightPx, cols: fit(widthPx, size.w), rows: fit(heightPx, size.h) }));
  const best = landscape.cols * landscape.rows > portrait.cols * portrait.rows ? landscape : portrait;

  const x0 = Math.floor((best.widthPx - (best.cols * (size.w + gapPx) - gapPx)) / 2);
  const y0 = Math.floor((best.heightPx - (best.rows * (size.h + gapPx) - gapPx)) / 2);
  const slots: SheetPlan['slots'] = [];
  for (let r = 0; r < best.rows; r++) {
    for (let c = 0; c < best.cols; c++) slots.push({ x: x0 + c * (size.w + gapPx), y: y0 + r * (size.h + gapPx) });
  }
  return { ...best, dpi, photo: size, gapPx, marginPx, slots };
}

/**
 * Các nét cắt dày 1 điểm ảnh, không bao giờ đè lên ảnh: viền quanh từng ảnh (khi có khe hở)
 * và vạch ngắn ở lề kéo dài theo mép ảnh để đặt thước.
 */
export function cutGuides(p: SheetPlan): Rect[] {
  if (!p.slots.length) return [];
  const { w, h } = p.photo;
  const out: Rect[] = [];
  if (p.gapPx >= 2) {
    for (const { x, y } of p.slots) {
      out.push({ x: x - 1, y: y - 1, w: w + 2, h: 1 }, { x: x - 1, y: y + h, w: w + 2, h: 1 }, { x: x - 1, y, w: 1, h }, { x: x + w, y, w: 1, h });
    }
  }
  const first = p.slots[0];
  const last = p.slots[p.slots.length - 1];
  const length = mmToPx(4, p.dpi);
  // đoạn vạch trong khoảng lề [from, to), chừa 1 điểm ảnh cách viền ảnh
  const before = (edge: number) => ({ at: Math.max(0, edge - 2 - length), size: Math.min(length, edge - 2) });
  const after = (edge: number, page: number) => ({ at: edge + 2, size: Math.min(length, page - edge - 2) });
  for (const { x } of p.slots.slice(0, p.cols)) {
    for (const edge of [x - 1, x + w]) {
      for (const s of [before(first.y), after(last.y + h, p.heightPx)]) out.push({ x: edge, y: s.at, w: 1, h: s.size });
    }
  }
  for (let r = 0; r < p.rows; r++) {
    const { y } = p.slots[r * p.cols];
    for (const edge of [y - 1, y + h]) {
      for (const s of [before(first.x), after(last.x + w, p.widthPx)]) out.push({ x: s.at, y: edge, w: s.size, h: 1 });
    }
  }
  return out.filter((g) => g.w > 0 && g.h > 0 && g.x >= 0 && g.y >= 0 && g.x + g.w <= p.widthPx && g.y + g.h <= p.heightPx);
}
