/** Trang phục mẫu: mỗi mẫu là một ảnh áo (nữ hoặc nam), có thể nhuộm màu. */
import { useEffect, useState } from 'react';
import { BLUE_SHIRT, CREAM_SHIRT, GRAY_SHIRT, PINK_SHIRT, shirtThumb, type Tint } from './imageTools';

export const SHIRTS = [
  { id: 'shirt-female', label: 'Sơ mi trắng nữ', kind: 'female', tint: null },
  { id: 'shirt-male', label: 'Sơ mi trắng nam', kind: 'male', tint: null },
  { id: 'shirt-female-blue', label: 'Sơ mi xanh nữ', kind: 'female', tint: BLUE_SHIRT },
  { id: 'shirt-male-blue', label: 'Sơ mi xanh nam', kind: 'male', tint: BLUE_SHIRT },
  { id: 'shirt-male-cream', label: 'Sơ mi kem nam', kind: 'male', tint: CREAM_SHIRT },
  { id: 'shirt-male-gray', label: 'Sơ mi xám nam', kind: 'male', tint: GRAY_SHIRT },
  { id: 'shirt-male-pink', label: 'Sơ mi hồng nam', kind: 'male', tint: PINK_SHIRT },
  { id: 'shirt-female-cream', label: 'Sơ mi kem nữ', kind: 'female', tint: CREAM_SHIRT },
  { id: 'shirt-female-gray', label: 'Sơ mi xám nữ', kind: 'female', tint: GRAY_SHIRT },
  { id: 'shirt-female-pink', label: 'Sơ mi hồng nữ', kind: 'female', tint: PINK_SHIRT },
] as const satisfies readonly { id: string; label: string; kind: 'female' | 'male'; tint: Tint | null }[];

export type ShirtId = (typeof SHIRTS)[number]['id'];

export function useShirtThumbs() {
  const [thumbs, setThumbs] = useState<Partial<Record<ShirtId, string>>>({});
  useEffect(() => {
    let cancelled = false;
    for (const s of SHIRTS)
      void shirtThumb(s.kind, s.tint).then((url) => {
        if (url && !cancelled) setThumbs((t) => ({ ...t, [s.id]: url }));
      });
    return () => {
      cancelled = true;
    };
  }, []);
  return thumbs;
}
