/**
 * AI ghép áo: gửi ảnh gốc lên máy chủ (OpenAI sửa ảnh), nhận ảnh đã thay áo sơ mi trắng trên nền trắng.
 * Chỉ dùng khi khách bấm nút. Ảnh rời thiết bị nên không dùng cho hộ chiếu, visa.
 */
import { analyzeFace } from './faceQuality';
import type { FaceInfo, Pt } from './imageTools';

export const AI_OUTFIT = 'ai-outfit';

const MAX_SIDE = 1600;

/** Kiểu trang phục AI hỗ trợ (mã khớp máy chủ, nhãn hiển thị cho khách) */
export const AI_STYLES: { id: string; label: string; for: ('Nam' | 'Nữ')[] }[] = [
  { id: 'shirt-white', label: 'Sơ mi trắng', for: ['Nam'] },
  { id: 'shirt-blue', label: 'Sơ mi xanh nhạt', for: ['Nam'] },
  { id: 'suit-black', label: 'Vest đen', for: ['Nam'] },
  { id: 'suit-navy', label: 'Vest xanh navy', for: ['Nam'] },
  { id: 'polo-white', label: 'Polo trắng', for: ['Nam'] },
  { id: 'polo-black', label: 'Polo đen', for: ['Nam'] },
  { id: 'tru-green', label: 'Áo cổ trụ xanh lá', for: ['Nam'] },
  { id: 'vest-navy', label: 'Gile navy', for: ['Nam'] },
  { id: 'blouse-white', label: 'Áo kiểu nữ trắng', for: ['Nữ'] },
  { id: 'aodai-white', label: 'Áo dài trắng', for: ['Nữ'] },
  { id: 'shirt-pink', label: 'Sơ mi hồng nhạt', for: ['Nữ'] },
  { id: 'suit-tie', label: 'Vest đen cà vạt', for: ['Nam'] },
  { id: 'blazer-black', label: 'Vest nữ đen', for: ['Nữ'] },
  { id: 'blazer-white', label: 'Vest nữ trắng', for: ['Nữ'] },
  { id: 'blouse-blue', label: 'Áo kiểu nữ xanh', for: ['Nữ'] },
  { id: 'blouse-navy', label: 'Áo kiểu nữ navy', for: ['Nữ'] },
  { id: 'blouse-cream', label: 'Áo kiểu nữ kem', for: ['Nữ'] },
  { id: 'blazer-cream', label: 'Vest nữ đen áo kem', for: ['Nữ'] },
];

/** Các kiểu hiện ở nhóm "Phổ biến", đúng thứ tự này */
const POPULAR = ['shirt-white', 'shirt-blue', 'suit-black', 'polo-white', 'suit-tie', 'blouse-white', 'aodai-white', 'blazer-black', 'blouse-blue'];

/** Kiểu trang phục AI của một nhóm: "Phổ biến", "Nam", "Nữ" (nhóm khác không có) */
export const aiStylesFor = (group: string) =>
  group === 'Phổ biến' ? POPULAR.flatMap((id) => AI_STYLES.filter((x) => x.id === id)) : AI_STYLES.filter((x) => x.for.includes(group as 'Nam' | 'Nữ'));

/** Ảnh mẫu (người mẫu mặc áo) hiện trên ô, để khách thấy kiểu áo sẽ ra; kiểu nào chưa có thì dùng hình áo vẽ */
export const AI_SAMPLE: Record<string, string> = {
  'shirt-white': '/ai-mau-so-mi-trang.png',
  'shirt-blue': '/ai-mau-so-mi-xanh.png',
  'suit-black': '/ai-mau-vest-den.png',
  'blouse-white': '/ai-mau-ao-kieu-nu-trang.png',
  'aodai-white': '/ai-mau-ao-dai-trang.png',
  'blazer-black': '/ai-mau-vest-nu-den.png',
  'blazer-white': '/ai-mau-vest-nu-trang.png',
  'shirt-pink': '/ai-mau-so-mi-hong.png',
  'blouse-blue': '/ai-mau-ao-kieu-nu-xanh.png',
  'blouse-navy': '/ai-mau-ao-kieu-nu-navy.png',
  'blouse-cream': '/ai-mau-ao-kieu-nu-kem.png',
  'blazer-cream': '/ai-mau-vest-nu-den-ao-kem.png',
  'suit-navy': '/ai-mau-vest-navy.png',
  'polo-white': '/ai-mau-polo-trang.png',
  'polo-black': '/ai-mau-polo-den.png',
  'tru-green': '/ai-mau-co-tru-xanh.png',
  'vest-navy': '/ai-mau-gile-navy.png',
  'suit-tie': '/ai-mau-vest-den-ca-vat.png',
};

export async function aiReady(): Promise<boolean> {
  try {
    const r = await fetch('/api/ai/status');
    if (!r.ok) return false;
    return !!(await r.json()).ready;
  } catch {
    return false;
  }
}

/** hết lượt thử miễn phí, máy chủ chỉ xử lý sau khi nhận tiền */
export class NeedPayment extends Error {}

const toBlob = (c: HTMLCanvasElement) => new Promise<Blob | null>((ok) => c.toBlob(ok, 'image/jpeg', 0.92));

/** trả về canvas cùng kích thước ảnh gốc để dùng thay bản cắt nền */
export async function aiOutfit(original: HTMLCanvasElement, style: string, credit?: { code: string; key: string } | null): Promise<{ canvas: HTMLCanvasElement; paid: boolean }> {
  const k = Math.min(1, MAX_SIDE / Math.max(original.width, original.height));
  const send = document.createElement('canvas');
  send.width = Math.round(original.width * k);
  send.height = Math.round(original.height * k);
  send.getContext('2d')?.drawImage(original, 0, 0, send.width, send.height);
  const blob = await toBlob(send);
  if (!blob) throw new Error('Không đọc được ảnh.');
  let res: Response;
  try {
    res = await fetch(`/api/ai/outfit?style=${encodeURIComponent(style)}`, { method: 'POST', headers: { 'Content-Type': blob.type, ...(credit ? { 'X-Order-Code': credit.code, 'X-Order-Key': credit.key } : {}) }, body: blob });
  } catch {
    throw new Error('Không kết nối được máy chủ.');
  }
  if (res.status === 402) throw new NeedPayment();
  if (!res.ok) {
    const msg = await res.json().then((j) => (typeof j?.error === 'string' ? j.error : typeof j?.message === 'string' ? j.message : '')).catch(() => '');
    throw new Error(msg || 'AI chưa xử lý được ảnh này.');
  }
  const bmp = await createImageBitmap(await res.blob());
  // ảnh AI cùng tỷ lệ với ảnh gửi đi; phủ kín khung ảnh gốc
  const out = document.createElement('canvas');
  out.width = original.width;
  out.height = original.height;
  const s = Math.max(out.width / bmp.width, out.height / bmp.height);
  const w = bmp.width * s;
  const h = bmp.height * s;
  const g = out.getContext('2d');
  if (!g) throw new Error('Không tạo được ảnh.');
  g.imageSmoothingQuality = 'high';
  g.fillStyle = '#fff';
  g.fillRect(0, 0, out.width, out.height);
  g.drawImage(bmp, (out.width - w) / 2, (out.height - h) / 2, w, h);
  bmp.close();
  return { canvas: out, paid: res.headers.get('X-Ai-Paid') === '1' };
}

/**
 * Căn ảnh AI trùng khung với ảnh gốc: đặt hai mắt (hoặc khuôn mặt) về đúng vị trí, cỡ và độ nghiêng của ảnh gốc.
 * Ảnh gốc đã được căn giữa theo khuôn mặt nên ảnh AI cũng nằm giữa, đúng tỉ lệ trên dưới trái phải.
 * Chỉ dời, phóng thu và xoay cả ảnh, không đụng tới nét mặt. Không dò được mặt thì trả ảnh nguyên.
 */
export async function alignToFace(made: HTMLCanvasElement, ref: FaceInfo | null): Promise<HTMLCanvasElement> {
  if (!ref) return made;
  let found: FaceInfo | null = null;
  try {
    found = (await analyzeFace(made)).face;
  } catch {
    return made;
  }
  if (!found) return made;

  let s: number;
  let rot = 0;
  let from: Pt;
  let to: Pt;
  if (found.eyes && ref.eyes) {
    const dist = (e: { l: Pt; r: Pt }) => Math.hypot(e.r.x - e.l.x, e.r.y - e.l.y);
    const ang = (e: { l: Pt; r: Pt }) => Math.atan2(e.r.y - e.l.y, e.r.x - e.l.x);
    s = dist(ref.eyes) / dist(found.eyes);
    rot = ang(ref.eyes) - ang(found.eyes);
    from = { x: (found.eyes.l.x + found.eyes.r.x) / 2, y: (found.eyes.l.y + found.eyes.r.y) / 2 };
    to = { x: (ref.eyes.l.x + ref.eyes.r.x) / 2, y: (ref.eyes.l.y + ref.eyes.r.y) / 2 };
  } else {
    s = ref.box.w / found.box.w;
    from = { x: found.box.x + found.box.w / 2, y: found.box.y + found.box.h / 2 };
    to = { x: ref.box.x + ref.box.w / 2, y: ref.box.y + ref.box.h / 2 };
  }
  // lệch quá ít thì giữ nguyên để khỏi làm mềm ảnh; lệch phi lý thì dò sai, cũng giữ nguyên
  if (!Number.isFinite(s) || s < 0.6 || s > 1.6 || Math.abs(rot) > (12 * Math.PI) / 180) return made;
  if (Math.abs(rot) < (0.6 * Math.PI) / 180) rot = 0;
  const still = Math.abs(s - 1) < 0.01 && rot === 0 && Math.hypot(to.x - from.x, to.y - from.y) < 2;
  if (still) return made;

  const out = document.createElement('canvas');
  out.width = made.width;
  out.height = made.height;
  const g = out.getContext('2d');
  if (!g) return made;
  g.fillStyle = '#fff';
  g.fillRect(0, 0, out.width, out.height);
  g.imageSmoothingQuality = 'high';
  g.translate(to.x, to.y);
  g.rotate(rot);
  g.scale(s, s);
  g.translate(-from.x, -from.y);
  g.drawImage(made, 0, 0);
  return out;
}

/**
 * Dán lại khuôn mặt thật (từ ảnh gốc) lên ảnh AI để nét mặt, da, mắt, miệng không bị AI vẽ lại.
 * Ảnh AI đã căn trùng ảnh gốc (alignToFace), nên vùng mặt khớp nhau. Mép mờ dần cho khỏi lộ đường ghép;
 * màu da của ảnh gốc được chỉnh về cùng độ sáng với ảnh AI để mặt không lệch tông so với cổ và áo.
 */
export function restoreFace(ai: HTMLCanvasElement, original: HTMLCanvasElement, face: FaceInfo | null): HTMLCanvasElement {
  if (!face || ai.width !== original.width || ai.height !== original.height) return ai;
  const { x, y, w, h } = face.box;
  const cx = x + w / 2;
  const cy = y + h * 0.47;
  const rx = w * 0.5;
  const ry = h * 0.53;
  const x0 = Math.max(0, Math.floor(cx - rx));
  const y0 = Math.max(0, Math.floor(cy - ry));
  const x1 = Math.min(ai.width, Math.ceil(cx + rx));
  const y1 = Math.min(ai.height, Math.ceil(cy + ry));
  const bw = x1 - x0;
  const bh = y1 - y0;
  if (bw < 8 || bh < 8) return ai;
  const ga = ai.getContext('2d', { willReadFrequently: true });
  const go = original.getContext('2d', { willReadFrequently: true });
  if (!ga || !go) return ai;
  const A = ga.getImageData(x0, y0, bw, bh);
  const O = go.getImageData(x0, y0, bw, bh);

  // tông màu: tỉ lệ trung bình từng kênh ở phần giữa mặt (má, mũi, trán)
  const sa = [0, 0, 0];
  const so = [0, 0, 0];
  let n = 0;
  for (let j = 0; j < bh; j++)
    for (let i = 0; i < bw; i++) {
      const d = Math.hypot((x0 + i - cx) / rx, (y0 + j - cy) / ry);
      if (d > 0.6) continue;
      const p = (j * bw + i) * 4;
      for (let k = 0; k < 3; k++) {
        sa[k] += A.data[p + k];
        so[k] += O.data[p + k];
      }
      n++;
    }
  if (!n) return ai;
  const gain = sa.map((v, k) => Math.min(1.25, Math.max(0.8, v / Math.max(1, so[k]))));

  for (let j = 0; j < bh; j++)
    for (let i = 0; i < bw; i++) {
      const d = Math.hypot((x0 + i - cx) / rx, (y0 + j - cy) / ry);
      const t = d <= 0.62 ? 1 : d >= 1 ? 0 : (1 - d) / 0.38;
      const p = (j * bw + i) * 4;
      // chỗ AI vẽ nền hoặc áo trắng thì không dán (tránh kéo nền cũ của ảnh gốc vào cạnh hàm, cổ)
      const white = Math.min(A.data[p], A.data[p + 1], A.data[p + 2]) > 226;
      const a = white ? 0 : t * t * (3 - 2 * t);
      for (let k = 0; k < 3; k++) {
        const orig = Math.min(255, O.data[p + k] * gain[k]);
        A.data[p + k] = Math.round(A.data[p + k] * (1 - a) + orig * a);
      }
    }
  const out = document.createElement('canvas');
  out.width = ai.width;
  out.height = ai.height;
  const g = out.getContext('2d');
  if (!g) return ai;
  g.drawImage(ai, 0, 0);
  g.putImageData(A, x0, y0);
  return out;
}
