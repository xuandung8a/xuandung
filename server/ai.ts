/**
 * Gọi OpenAI để thay áo trong ảnh chân dung (images/edits). Khóa API chỉ nằm ở máy chủ (OPENAI_API_KEY trong .env).
 * Ảnh gửi sang OpenAI nên chỉ dùng khi khách đã đồng ý; ảnh hộ chiếu, visa không dùng chức năng này.
 */

export class AiError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

/** Các kiểu trang phục khách chọn được; khóa là mã gửi từ trình duyệt, giá trị là mô tả đưa cho AI. */
export const AI_STYLES: Record<string, string> = {
  'shirt-white': 'a plain white button-up dress shirt with a neat standard collar',
  'shirt-blue': 'a plain light blue button-up dress shirt with a neat standard collar',
  'suit-black': 'a black formal suit jacket over a white dress shirt with a neat collar, no tie',
  'suit-navy': 'a navy blue formal suit jacket over a white dress shirt with a dark navy blue necktie, neatly knotted and centered',
  'polo-white': 'a plain white polo shirt with a neat folded collar',
  'vest-navy': 'a navy blue sleeveless suit waistcoat (gilet) worn over a white long-sleeve dress shirt with a neat collar, no jacket, no tie',
  'tru-green': 'a dark forest green shirt with a mandarin stand-up collar and a concealed front placket, no tie, no pocket',
  'polo-black': 'a plain black polo shirt with a neat folded collar',
  'blouse-white': 'a plain white women\'s blouse with a modest neat collar',
  'aodai-white': 'a plain white Vietnamese ao dai with a mandarin stand-up collar',
  'shirt-pink': 'a plain light pink women\'s button-up blouse with a soft pussy-bow tie at the neck',
  'suit-tie': 'a black formal suit jacket over a white dress shirt with a dark navy necktie, neatly knotted and centered',
  'blazer-black': "a black women's blazer over a white blouse, modest neckline",
  'blazer-white': "a white women's blazer over a light blouse, modest neckline",
  'blouse-cream': "a cream ivory women's blouse with a round crew neckline, soft pleats at the center front of the neckline and short puffed sleeves, no collar, no necklace",
  'blazer-cream': "a black women's blazer with notch lapels over a cream ivory blouse with a round neckline and soft pleats at the center front, no necklace",
  'blouse-navy': "a navy blue women's blouse with a round crew neckline, soft pleats at the center front of the neckline and short puffed sleeves, no collar, no necklace",
  'blouse-blue': "a plain light blue women's blouse with a modest neat collar",
};

const promptFor = (style: string) =>
  `Edit this portrait photo: replace only the clothing with ${AI_STYLES[style]}, fitted naturally around the neck and shoulders. ` +
  'Keep the face, facial features, skin tone, expression, hair, ears, head position, size and framing exactly the same as in the original. ' +
  'Remove the old clothing completely. Use a plain pure white (#FFFFFF) studio background. Do not retouch or change the face in any way.';

/** Số lần gọi tối đa mỗi ngày (theo giờ máy chủ) để không tốn tiền ngoài ý muốn; AI_DAILY_LIMIT trong .env, mặc định 50. */
const today = () => new Date().toISOString().slice(0, 10);
let counted = { day: today(), n: 0 };

export function aiConfigured() {
  return !!process.env.OPENAI_API_KEY;
}

export async function dressShirt(image: Buffer, type: string, style = 'shirt-white'): Promise<Buffer> {
  if (!AI_STYLES[style]) throw new AiError(400, 'Kiểu trang phục không hợp lệ.');
  const key = process.env.OPENAI_API_KEY;
  if (!key) throw new AiError(503, 'Chưa cấu hình AI: thêm OPENAI_API_KEY vào file .env rồi khởi động lại máy chủ.');
  if (counted.day !== today()) counted = { day: today(), n: 0 };
  const limit = Number(process.env.AI_DAILY_LIMIT) || 50;
  if (counted.n >= limit) throw new AiError(429, 'Hôm nay đã hết lượt AI. Hãy thử lại vào ngày mai.');
  counted.n++;

  const form = new FormData();
  const model = process.env.OPENAI_IMAGE_MODEL || 'gpt-image-2';
  form.set('model', model);
  form.set('prompt', promptFor(style));
  // gpt-image-2 luôn xử lý ảnh vào ở độ trung thực cao và không nhận tham số này
  if (!model.startsWith('gpt-image-2')) form.set('input_fidelity', 'high');
  form.set('quality', process.env.OPENAI_IMAGE_QUALITY || 'medium');
  form.set('size', 'auto');
  form.set('output_format', 'png');
  form.set('n', '1');
  const ext = type === 'image/png' ? 'png' : type === 'image/webp' ? 'webp' : 'jpg';
  form.set('image', new Blob([new Uint8Array(image)], { type }), `photo.${ext}`);

  let res: Response;
  try {
    res = await fetch('https://api.openai.com/v1/images/edits', { method: 'POST', headers: { Authorization: `Bearer ${key}` }, body: form, signal: AbortSignal.timeout(180_000) });
  } catch {
    counted.n--;
    throw new AiError(502, 'Không kết nối được tới OpenAI.');
  }
  const data: any = await res.json().catch(() => null);
  if (!res.ok) {
    counted.n--;
    // không trả nguyên văn lỗi của OpenAI ra ngoài; chỉ ghi vào nhật ký máy chủ
    console.error('OpenAI images/edits', res.status, data?.error?.message);
    if (res.status === 401) throw new AiError(502, 'Khóa OpenAI không đúng hoặc đã bị thu hồi.');
    if (res.status === 429) throw new AiError(502, 'Tài khoản OpenAI hết hạn mức hoặc đang bị giới hạn tốc độ.');
    if (res.status === 400 && /safety|moderation/i.test(String(data?.error?.message))) throw new AiError(422, 'AI từ chối xử lý ảnh này.');
    throw new AiError(502, 'OpenAI không xử lý được ảnh.');
  }
  const b64 = data?.data?.[0]?.b64_json;
  if (typeof b64 !== 'string') throw new AiError(502, 'OpenAI không trả về ảnh.');
  return Buffer.from(b64, 'base64');
}
