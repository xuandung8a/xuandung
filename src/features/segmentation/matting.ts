/**
 * Tách người khỏi nền từ mặt nạ của MediaPipe Selfie Multiclass: một lượt toàn ảnh, một lượt cắt cận đầu
 * (trộn đều hai lượt), bỏ mảng rời không dính vào người, lọc viền theo màu ảnh gốc (từ cằm trở xuống thì theo
 * mặt nạ mô hình), gọn viền má, cổ (skinEdges), dọn vật nền còn dính ở viền (cleanEdges) và khử màu nền cũ ở viền.
 * Thuần tính toán; phần gọi mô hình được truyền vào.
 */
import { blendCrop, bodyEdges, cleanEdges, decontaminate, defringeEars, guidedAlpha, labelBox, mainPerson, personProbability, resizePlane, skinEdges, type Box, type Plane } from './core.ts';

/** Phân vùng một ô vuông của ảnh (được phép tràn ra ngoài), trả về 6 lớp phủ đúng ô đó. */
export type SegmentSquare = (left: number, top: number, side: number) => Promise<Plane[]>;

const WORK = 1024; // cạnh dài của mặt nạ trung gian

export interface Matte {
  /** độ đục của từng điểm ảnh, cùng độ phân giải với ảnh gốc */
  alpha: Uint8ClampedArray;
  /** màu ảnh gốc, chỉ điểm bán trong suốt ở viền được khử ám nền */
  rgba: Uint8ClampedArray;
  /** khung da mặt theo điểm ảnh gốc */
  face: Box | null;
}

function cropPlane(p: Plane, x: number, y: number, w: number, h: number): Plane {
  const data = new Float32Array(w * h);
  for (let row = 0; row < h; row++) data.set(p.data.subarray((y + row) * p.w + x, (y + row) * p.w + x + w), row * w);
  return { data, w, h };
}

/**
 * `enhance` (nếu có) nhận mặt nạ vừa tính và khung mặt, trả ảnh màu đã phục hồi để lấy màu cho người; mặt nạ vẫn tính
 * từ ảnh gốc nên chất lượng tách nền không đổi. Chỉ được gọi khi thấy mặt.
 */
export async function matte(
  rgba: Uint8ClampedArray,
  W: number,
  H: number,
  segment: SegmentSquare,
  enhance?: (alpha: Uint8ClampedArray, face: Box) => Uint8ClampedArray,
): Promise<Matte> {
  const side = Math.max(W, H);
  const square = await segment((W - side) / 2, (H - side) / 2, side);
  const k = square[0].w / side;
  const rw = Math.round(W * k);
  const rh = Math.round(H * k);
  const first = square.map((p) => cropPlane(p, Math.floor((p.w - rw) / 2), Math.floor((p.h - rh) / 2), rw, rh));
  const faceSmall = labelBox(first, 3);
  const face = faceSmall && { x: faceSmall.x / k, y: faceSmall.y / k, w: faceSmall.w / k, h: faceSmall.h / k };

  const scale = Math.min(1, WORK / side);
  let mask = resizePlane(personProbability(first, faceSmall), Math.round(W * scale), Math.round(H * scale));
  // xác suất da (lớp 2 thân, lớp 3 mặt), dùng để khử viền sáng quanh tai
  const skinOf = (p: Plane[]): Plane => ({ w: p[0].w, h: p[0].h, data: p[2].data.map((v, i) => v + p[3].data[i]) });
  let skin = resizePlane(skinOf(first), mask.w, mask.h);
  if (face) {
    // cắt cận đầu để tóc và tai được nhiều điểm ảnh hơn trong đầu vào của mô hình
    const headSide = Math.max(face.w, face.h) * 2.4;
    const left = face.x + face.w / 2 - headSide / 2;
    const top = face.y + face.h * 0.45 - headSide / 2;
    const head = await segment(left, top, headSide);
    const rect = { x: left * scale, y: top * scale, w: headSide * scale, h: headSide * scale };
    const close = blendCrop(mask, personProbability(head, labelBox(head, 3)), rect, rect.w * 0.12);
    skin = blendCrop(skin, skinOf(head), rect, rect.w * 0.12);
    // lấy trung bình hai lượt: lượt cận nét hơn nhưng có lúc bỏ sót tai, tóc mà lượt toàn ảnh bắt được
    mask = { ...close, data: close.data.map((v, i) => (v + mask.data[i]) / 2) };
    mask = mainPerson(mask, { x: face.x * scale, y: face.y * scale, w: face.w * scale, h: face.h * scale });
  }

  const radius = Math.max(4, Math.round((face ? face.w : side * 0.25) * 0.07));
  const filtered = guidedAlpha(rgba, W, H, mask, { radius, eps: 1e-4 });
  let alpha = filtered;
  if (face) {
    const body = bodyEdges(filtered, W, H, mask, first[1], face);
    // dọn vật nền chạy sau cùng để mảng người lạ vừa được nâng vẫn bị bỏ
    alpha = cleanEdges(skinEdges(body, W, H, mask, first[1], face), W, H, mask, first[1], face);
  }
  const colour = face && enhance ? enhance(alpha, face) : rgba;
  const clean = decontaminate(colour, alpha, W, H, radius * 2);
  return { alpha, rgba: face ? defringeEars(clean, colour, alpha, skin, W, H, face) : clean, face };
}

/** Quá ít điểm là người (không nhận ra ai) hoặc gần như cả ảnh đều đặc thì không dùng được. */
export function isUsable(alpha: Uint8ClampedArray) {
  let solid = 0;
  for (const a of alpha) if (a > 200) solid++;
  const ratio = solid / alpha.length;
  return ratio > 0.03 && ratio < 0.97;
}
