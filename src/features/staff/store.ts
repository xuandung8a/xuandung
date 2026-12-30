/** Gửi đơn hàng và ảnh (chỉ khi khách đồng ý) lên máy chủ; đọc và lưu bản sửa cho nhân viên. */
import { api } from '../../lib/backend';
import type { Adjust } from './adjust';
import { canvasToBlob, type Auto, type CropState } from '../upload/imageTools';
import type { Order } from '../upload/wizard';

export interface PhotoSettings {
  outW: number;
  outH: number;
  auto: Auto;
  crop: CropState;
  /** null = giữ nền gốc */
  bgColor: string | null;
  enhance: { brightness: number; contrast: number } | null;
  /** chỉnh thêm của nhân viên */
  adjust?: Adjust;
}

export interface PhotoRow {
  id: string;
  order_code: string | null;
  doc_name: string;
  size_label: string;
  settings: PhotoSettings & { edited?: PhotoSettings };
  created_at: string;
  expires_at: string;
  edited_at: string | null;
  /** người kiểm duyệt bảo chỉnh lại và chưa có bản sửa mới */
  needs_fix?: boolean;
  fix_reason?: string | null;
  fix_note?: string | null;
}

export type FileName = 'original' | 'cutout' | 'result' | 'edited';
export const fileUrl = (id: string, name: FileName) => `/api/photos/${id}/files/${name}`;

/** Khách bổ sung email hoặc Zalo nhận ảnh sau khi đã ghi nhận đơn. */
export const sendContact = (orderCode: string, orderKey: string, info: { email: string; phone: string; notes: string }) => api('/photos/contact', 'POST', { orderCode, orderKey, ...info });

export const sendOrder = (o: Order) => api('/orders', 'POST', o);
export const sendAddress = (code: string, key: string, address: string) => api(`/orders/${code}/address`, 'POST', { key, address });

const toBlob = (c: HTMLCanvasElement, type = 'image/jpeg') => canvasToBlob(c, type, 0.95);

export async function sendPhoto(input: {
  orderCode: string;
  orderKey?: string;
  /** số điện thoại hoặc email để báo khách nếu cần chụp lại */
  contact: string;
  docName: string;
  sizeLabel: string;
  settings: PhotoSettings;
  original: HTMLCanvasElement;
  cutout: HTMLCanvasElement | null;
  result: HTMLCanvasElement;
}) {
  const { original, cutout, result, ...meta } = input;
  const form = new FormData();
  form.set('meta', JSON.stringify({ ...meta, consent: true }));
  form.set('original', await toBlob(original));
  // webp giữ được nền trong suốt mà nhẹ hơn png nhiều
  if (cutout) form.set('cutout', await toBlob(cutout, 'image/webp'));
  form.set('result', await toBlob(result));
  return api<{ id: string }>('/photos', 'POST', form);
}

/** Tải một tệp ảnh thành canvas; không có tệp thì trả null. */
export async function loadCanvas(url: string): Promise<HTMLCanvasElement | null> {
  const res = await fetch(url);
  if (!res.ok) return null;
  const bitmap = await createImageBitmap(await res.blob());
  const c = document.createElement('canvas');
  c.width = bitmap.width;
  c.height = bitmap.height;
  c.getContext('2d')?.drawImage(bitmap, 0, 0);
  bitmap.close();
  return c;
}

/** Lưu bản đã sửa; ảnh gốc và ảnh khách nhận ban đầu không bị ghi đè. */
export async function saveEdit(photo: PhotoRow, settings: PhotoSettings, canvas: HTMLCanvasElement) {
  const form = new FormData();
  form.set('meta', JSON.stringify({ settings }));
  form.set('edited', await toBlob(canvas));
  await api(`/photos/${photo.id}/edit`, 'PUT', form);
}

export const deletePhoto = (photo: PhotoRow) => api(`/photos/${photo.id}`, 'DELETE');
