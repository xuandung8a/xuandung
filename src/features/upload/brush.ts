import type { Pt } from './imageTools';

export type BrushMode = 'erase' | 'restore';
/** Một nét cọ, tính theo toạ độ ảnh gốc nên không phụ thuộc mức phóng hay khung cắt. */
export interface Stroke {
  mode: BrushMode;
  radius: number;
  points: Pt[];
}

/** Áp một nét lên ảnh đã tách nền: xóa đi, hoặc lấy lại đúng phần đó từ ảnh gốc. */
export function applyStroke(target: CanvasRenderingContext2D, original: HTMLCanvasElement, stroke: Stroke) {
  if (!stroke.points.length) return;
  const soft = Math.max(0.5, stroke.radius * 0.12);
  const pad = stroke.radius + soft * 3;
  const xs = stroke.points.map((p) => p.x);
  const ys = stroke.points.map((p) => p.y);
  const x = Math.floor(Math.min(...xs) - pad);
  const y = Math.floor(Math.min(...ys) - pad);
  // chỉ vẽ trong ô bao quanh nét để kéo cọ vẫn mượt trên ảnh lớn
  const mask = document.createElement('canvas');
  mask.width = Math.max(1, Math.ceil(Math.max(...xs) + pad) - x);
  mask.height = Math.max(1, Math.ceil(Math.max(...ys) + pad) - y);
  const m = mask.getContext('2d');
  if (!m) return;
  m.filter = `blur(${soft}px)`;
  m.lineCap = 'round';
  m.lineJoin = 'round';
  m.lineWidth = stroke.radius * 2;
  m.beginPath();
  const [first, ...rest] = stroke.points;
  m.moveTo(first.x - x, first.y - y);
  // một điểm đơn vẫn phải ra chấm tròn
  for (const p of rest.length ? rest : [first]) m.lineTo(p.x - x + (rest.length ? 0 : 0.01), p.y - y);
  m.stroke();

  target.save();
  if (stroke.mode === 'erase') {
    target.globalCompositeOperation = 'destination-out';
  } else {
    m.filter = 'none';
    m.globalCompositeOperation = 'source-in';
    m.drawImage(original, -x, -y);
  }
  target.drawImage(mask, x, y);
  target.restore();
}

export function withStrokes(cut: HTMLCanvasElement, original: HTMLCanvasElement, strokes: Stroke[]): HTMLCanvasElement {
  const out = document.createElement('canvas');
  out.width = cut.width;
  out.height = cut.height;
  const ctx = out.getContext('2d');
  if (!ctx) return cut;
  ctx.drawImage(cut, 0, 0);
  for (const s of strokes) applyStroke(ctx, original, s);
  return out;
}

const cache = new WeakMap<HTMLCanvasElement, { strokes: Stroke[]; result: HTMLCanvasElement }>();

/** Như withStrokes nhưng nhớ kết quả, để kéo thanh căn chỉnh không phải vẽ lại mọi nét. */
export function editedCut(cut: HTMLCanvasElement, original: HTMLCanvasElement, strokes: Stroke[]) {
  if (!strokes.length) return cut;
  const hit = cache.get(cut);
  if (hit?.strokes === strokes) return hit.result;
  const result = withStrokes(cut, original, strokes);
  cache.set(cut, { strokes, result });
  return result;
}
