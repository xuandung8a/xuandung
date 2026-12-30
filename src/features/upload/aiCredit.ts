/** Đơn trả tiền cho ảnh AI: một lượt thay trang phục thêm, hoặc lưu ảnh đang xem. Mã đơn giữ trên trình duyệt để tải lại trang không mất. */
import { api } from '../../lib/backend';
import { newCode } from './orderUtils';

export interface AiCredit {
  code: string;
  key: string;
}
export interface CreditStatus {
  status: string;
  total: number;
  secondsLeft?: number;
}

const STORE = 'pixaid-ai-credit';

export function loadCredit(): AiCredit | null {
  try {
    const c = JSON.parse(localStorage.getItem(STORE) ?? 'null') as AiCredit | null;
    return c && typeof c.code === 'string' && typeof c.key === 'string' ? c : null;
  } catch {
    return null;
  }
}

export function clearCredit() {
  try {
    localStorage.removeItem(STORE);
  } catch {
    /* trình duyệt chặn lưu trữ */
  }
}

export const creditStatus = (c: AiCredit) => api<CreditStatus>(`/orders/${c.code}/status`);

/** Dùng lại đơn còn chờ hoặc đã nhận tiền; không có thì tạo đơn mới. */
export async function openCredit(docName: string, sizeLabel: string): Promise<AiCredit> {
  const old = loadCredit();
  if (old) {
    const now = await creditStatus(old).catch(() => null);
    if (now && ['pending', 'paid', 'done'].includes(now.status)) return old;
  }
  const { code, key } = await newCode();
  if (!key) throw new Error('Không kết nối được máy chủ.');
  await api('/orders', 'POST', { code, key, docName, sizeLabel, plan: 'startup', qty: 1, delivery: 'digital', aiCredit: true, notes: 'Ảnh AI thay trang phục' });
  try {
    localStorage.setItem(STORE, JSON.stringify({ code, key }));
  } catch {
    /* trình duyệt chặn lưu trữ */
  }
  return { code, key };
}
