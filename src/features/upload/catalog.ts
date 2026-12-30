/**
 * Danh mục admin chỉnh được: thêm hoặc ẩn khổ ảnh và màu nền, ẩn trang phục. `applyCatalog` ghi đè lên
 * DOC_TYPES, BG_OPTIONS và HIDDEN_OUTFITS nên trang tạo ảnh phải tải xong danh mục rồi mới dựng.
 */
import { useEffect, useState } from 'react';
import { api, backendReady } from '../../lib/backend';
import { BG_OPTIONS, DOC_TYPES, HIDDEN_OUTFITS } from './docTypes.ts';
import { SHIRTS, type Shirt } from './outfits';
import type { ShirtSpec } from './shirtTemplate';
import { refreshOutfitLabels } from './wizard';

export interface Catalog {
  sizes: { label: string; wMm: number; hMm: number }[];
  /** nhãn các khổ có sẵn đang ẩn */
  hiddenSizes: string[];
  backgrounds: { id: string; label: string; color: string }[];
  hiddenBackgrounds: string[];
  hiddenOutfits: string[];
  /** áo do admin tải lên; ảnh lấy ở /api/shirts/<id> */
  shirts?: CustomShirt[];
}

export type CustomShirt = { id: string; label: string; gender: 'male' | 'female' } & ShirtSpec;

export const shirtUrl = (id: string) => `/api/shirts/${id}`;

/** Số áo có sẵn: phần admin thêm được bỏ đi rồi dựng lại mỗi lần áp dụng danh mục. */
const builtinShirts = SHIRTS.length;

const original = DOC_TYPES.map((d) => [...d.sizes]);
const builtinBackgrounds = Object.keys(BG_OPTIONS);

export function applyCatalog(c: Catalog) {
  DOC_TYPES.forEach((doc, i) => {
    const all = doc.id === 'size' ? [...original[i], ...c.sizes] : original[i];
    const shown = all.filter((s) => !c.hiddenSizes.includes(s.label));
    // ẩn hết khổ của một loại ảnh thì giữ nguyên, để khách vẫn chọn được
    doc.sizes = shown.length ? shown : original[i];
  });
  for (const id of Object.keys(BG_OPTIONS)) if (!builtinBackgrounds.includes(id)) delete BG_OPTIONS[id];
  for (const b of c.backgrounds) BG_OPTIONS[b.id] = { label: b.label, color: b.color };
  for (const [id, b] of Object.entries(BG_OPTIONS)) b.hidden = id !== 'white' && c.hiddenBackgrounds.includes(id);
  SHIRTS.length = builtinShirts;
  for (const x of c.shirts ?? []) {
    const { id, label, gender, w: _w, h: _h, ...tpl } = x;
    const shirt: Shirt = { id, label, kind: 'male', gender, tint: null, custom: true, tpl: { ...tpl, url: shirtUrl(id) } };
    SHIRTS.push(shirt);
  }
  refreshOutfitLabels();
  HIDDEN_OUTFITS.clear();
  for (const o of c.hiddenOutfits) HIDDEN_OUTFITS.add(o);
}

/** true khi đã áp dụng danh mục (hoặc không lấy được thì dùng danh sách có sẵn). */
export function useCatalog() {
  const [ready, setReady] = useState(!backendReady);
  useEffect(() => {
    if (!backendReady) return;
    let old = false;
    api<Catalog>('/catalog')
      .then((c) => !old && applyCatalog(c))
      .catch(() => undefined)
      .finally(() => !old && setReady(true));
    return () => {
      old = true;
    };
  }, []);
  return ready;
}
