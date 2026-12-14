/** Tạo tệp tải về từ canvas: mã hóa, ghi DPI, đọc lại để kiểm tra, và ghép tờ in nhiều ảnh. */
import { canvasToBlob } from '../upload/imageTools';
import { cutGuides, type SheetPlan } from './layout.ts';
import { assertImage, setDpi } from './metadata.ts';
import { PRINT_DPI } from './sizes.ts';

export type FileFormat = 'jpg' | 'png';

export async function encodePrintFile(canvas: HTMLCanvasElement, format: FileFormat, expected: { width: number; height: number }, dpi = PRINT_DPI): Promise<Blob> {
  const type = format === 'png' ? 'image/png' : 'image/jpeg';
  const encoded = await canvasToBlob(canvas, type, 1);
  const bytes = setDpi(new Uint8Array(await encoded.arrayBuffer()), dpi);
  assertImage(bytes, { ...expected, dpi });
  return new Blob([bytes], { type });
}

/** Đặt cùng một ảnh vào mọi ô theo tỉ lệ 1:1 (không phóng to hay thu nhỏ lại). */
export function renderSheet(photo: HTMLCanvasElement, plan: SheetPlan, guides = true): HTMLCanvasElement {
  if (photo.width !== plan.photo.w || photo.height !== plan.photo.h) throw new Error('Ảnh không đúng khổ của tờ in.');
  const c = document.createElement('canvas');
  c.width = plan.widthPx;
  c.height = plan.heightPx;
  const ctx = c.getContext('2d');
  if (!ctx) throw new Error('canvas');
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, c.width, c.height);
  for (const s of plan.slots) ctx.drawImage(photo, s.x, s.y);
  if (guides) {
    ctx.fillStyle = '#8A929C';
    for (const g of cutGuides(plan)) ctx.fillRect(g.x, g.y, g.w, g.h);
  }
  return c;
}

export function downloadBlob(blob: Blob, name: string) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}
