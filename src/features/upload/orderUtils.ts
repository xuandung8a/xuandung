import { skinLit } from './skinLight';
import { BG_OPTIONS, type BgChoice } from './docTypes';
import { editedCut } from './brush';
import { renderPhoto, type CropState } from './imageTools';
import type { Order, Outfit, WorkData } from './wizard';
import { api, backendReady } from '../../lib/backend';

export const fmt = (n: number) => (n === 0 ? '0đ' : `${n.toLocaleString('vi-VN')}đ`);

const ORDERS_KEY = 'pixaid-orders';

/** Đơn đã đặt trên trình duyệt này, mới nhất trước. */
export function loadLocalOrders(): Order[] {
  try {
    const list = JSON.parse(localStorage.getItem(ORDERS_KEY) ?? '[]') as Order[];
    return Array.isArray(list) ? list.filter((o) => o && typeof o.code === 'string') : [];
  } catch {
    return [];
  }
}

/** Lưu đơn; cùng mã đơn thì bản mới thay bản cũ (ví dụ khi đơn có thêm mã ảnh). */
export function saveOrder(o: Order) {
  try {
    const list = loadLocalOrders().filter((x) => x.code !== o.code);
    localStorage.setItem(ORDERS_KEY, JSON.stringify([o, ...list].slice(0, 20)));
  } catch {
    /* bỏ qua khi trình duyệt chặn lưu trữ */
  }
}

/** Mã đơn do máy chủ cấp (PX001, PX002, ...); không gọi được thì dùng mã tạm theo ngày. */
export async function newCode(): Promise<{ code: string; key?: string }> {
  if (backendReady) {
    try {
      return await api<{ code: string; key?: string }>('/order-codes', 'POST');
    } catch {
      /* mất mạng: vẫn cho khách tải ảnh */
    }
  }
  const d = new Date();
  const ymd = `${String(d.getFullYear()).slice(2)}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;
  return { code: `PX-${ymd}-${Math.random().toString(36).slice(2, 6).toUpperCase()}`, key: undefined };
}

/** Ảnh đã tách nền đang dùng (theo áo đã chọn, gồm cả nét cọ), null nếu không tách được. */
export function currentCut(work: WorkData, outfit: Outfit = 'original') {
  const cut = work.dressed[outfit] ?? work.cutout;
  return cut && work.original ? editedCut(cut, work.restored ?? work.original, work.strokes) : null;
}

/** Vẽ ảnh thẻ hiện tại theo cài đặt xem trước (nền, khung cắt, độ sáng). */
export function renderCurrent(work: WorkData, out: { w: number; h: number }, width: number, bg: BgChoice, crop: CropState, watermark: boolean, outfit: Outfit = 'original') {
  if (!work.original || !work.auto) return null;
  const cut = bg !== 'original' ? currentCut(work, outfit) : null;
  const base = (bg !== 'original' ? (work.dressed[outfit] ?? work.cutout) : null) ?? work.restored ?? work.original;
  return renderPhoto({
    source: skinLit(cut ?? work.restored ?? work.original, base, work.enhance),
    outW: width,
    outH: Math.round((width * out.h) / out.w),
    auto: work.auto,
    crop,
    bgColor: bg === 'original' ? work.edgeColor : BG_OPTIONS[bg].color,
    watermark,
  });
}
