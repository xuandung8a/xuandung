/**
 * Tách nền ngay trong trình duyệt bằng MediaPipe Selfie Multiclass (tệp nằm trong public/mediapipe).
 * Ảnh không rời khỏi thiết bị. Trả về null nếu mô hình không chạy được hoặc không nhận ra người.
 */
import type { ImageSegmenter } from '@mediapipe/tasks-vision';
import type { CutoutResult } from '../upload/imageTools';
import { loadFaceModels } from '../upload/faceQuality';
import { shiftLeft } from './core.ts';
import { isUsable, matte, type SegmentSquare } from './matting.ts';
import { coverBox, needsRestore, restore } from './restore.ts';

const INPUT = 512; // cỡ ô đưa vào; bên trong mô hình tự thu về 256×256
// mặt nạ trả về lệch sang phải: bù bấy nhiêu điểm của lớp trả về (đo trên selfie số chẵn, cỡ lớp bằng INPUT)
const SHIFT = 0.3;

let loading: Promise<ImageSegmenter> | null = null;
function loadSegmenter() {
  loading ??= (async () => {
    // các tác vụ MediaPipe dùng chung bộ nạp WASM nên tạo lần lượt
    await loadFaceModels();
    const { FilesetResolver, ImageSegmenter } = await import('@mediapipe/tasks-vision');
    const files = await FilesetResolver.forVisionTasks('/mediapipe/wasm');
    return ImageSegmenter.createFromOptions(files, {
      baseOptions: { modelAssetPath: '/mediapipe/selfie_multiclass_256x256.tflite' },
      runningMode: 'IMAGE',
      outputCategoryMask: false,
      outputConfidenceMasks: true,
    });
  })().catch((error) => {
    loading = null; // lỗi mạng thì lần sau thử lại
    throw error;
  });
  return loading;
}

const squareOf =
  (segmenter: ImageSegmenter, image: HTMLCanvasElement): SegmentSquare =>
  async (left, top, side) => {
    const c = document.createElement('canvas');
    c.width = c.height = INPUT;
    const ctx = c.getContext('2d');
    if (!ctx) throw new Error('canvas');
    // phần tràn ngoài ảnh tô xám để người không bị méo
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, INPUT, INPUT);
    ctx.imageSmoothingQuality = 'high';
    const k = INPUT / side;
    ctx.drawImage(image, -left * k, -top * k, image.width * k, image.height * k);
    const res = segmenter.segment(c);
    try {
      const masks = res.confidenceMasks;
      if (!masks || masks.length < 6) throw new Error('segment');
      return masks.map((m) => shiftLeft({ data: m.getAsFloat32Array(), w: m.width, h: m.height }, SHIFT));
    } finally {
      res.close();
    }
  };

export async function personCutout(src: HTMLCanvasElement): Promise<CutoutResult | null> {
  try {
    const segmenter = await loadSegmenter();
    const { width: w, height: h } = src;
    const ctx = src.getContext('2d', { willReadFrequently: true });
    if (!ctx) return null;
    const data = ctx.getImageData(0, 0, w, h).data;
    // ảnh nhỏ và mờ (kiểu webcam) được phục hồi nhẹ để lấy màu; mặt nạ vẫn tính từ ảnh gốc
    let restored: Uint8ClampedArray | null = null;
    const out = await matte(data, w, h, squareOf(segmenter, src), (alpha, face) => {
      const box = needsRestore(data, w, h, face) ? coverBox(alpha, w, h) : null;
      return box ? (restored = restore(data, w, h, box)) : data;
    });
    if (!isUsable(out.alpha)) return null;
    const pixels = new ImageData(new Uint8ClampedArray(out.rgba), w, h);
    for (let i = 0; i < out.alpha.length; i++) pixels.data[i * 4 + 3] = out.alpha[i];
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const target = canvas.getContext('2d', { willReadFrequently: true });
    if (!target) return null;
    target.putImageData(pixels, 0, 0);
    let source: HTMLCanvasElement | undefined;
    if (restored) {
      source = document.createElement('canvas');
      source.width = w;
      source.height = h;
      source.getContext('2d')?.putImageData(new ImageData(restored, w, h), 0, 0);
    }
    return { canvas, applied: true, edgeColor: '#ffffff', source };
  } catch {
    return null;
  }
}
