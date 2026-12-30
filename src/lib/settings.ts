/** Giá, phí và tài khoản nhận tiền lấy từ máy chủ. Mặc định chỉ dùng để hiển thị khi chưa tải được; tiền đơn luôn do máy chủ tính. */
import { useEffect, useState } from 'react';
import { api, backendReady } from './backend';

export interface Settings {
  /** thêm kiểm duyệt, cộng vào giá thay trang phục nếu ảnh có thay áo */
  priceStartup: number;
  /** ảnh AI thay trang phục: một lượt tạo thêm hoặc lưu ảnh */
  priceAi: number;
  pricePro: number;
  printFee: number;
  shipFee: number;
  retentionDays: number;
  bankId: string;
  bankName: string;
  bankAccount: string;
  bankHolder: string;
}

const DEFAULTS: Settings = {
  priceStartup: 10000,
  priceAi: 15000,
  pricePro: 59000,
  printFee: 10000,
  shipFee: 30000,
  retentionDays: 14,
  bankId: 'MB',
  bankName: 'MB Bank',
  bankAccount: '0867143565',
  bankHolder: 'LE XUAN DUNG',
};

/** `loaded` = đã lấy được từ máy chủ */
export function useSettings() {
  const [state, setState] = useState({ ...DEFAULTS, loaded: false });
  useEffect(() => {
    if (!backendReady) return;
    let old = false;
    api<Settings>('/settings')
      .then((s) => !old && setState({ ...s, loaded: true }))
      .catch(() => undefined);
    return () => {
      old = true;
    };
  }, []);
  return state;
}

export const priceOf = (s: Settings, plan: 'free' | 'startup' | 'pro') => (plan === 'free' ? 0 : plan === 'startup' ? s.priceStartup : s.pricePro);
