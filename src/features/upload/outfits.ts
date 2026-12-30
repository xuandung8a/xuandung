/** Trang phục mẫu: mỗi mẫu là một ảnh áo (nữ hoặc nam), có thể nhuộm màu. Admin có thể thêm áo mới. */
import { useEffect, useState } from 'react';
import { shirtThumb, type Tint } from './imageTools';
import type { ShirtTpl } from './shirtTemplate';

export interface Shirt {
  id: string;
  label: string;
  /** cách ghép: áo nữ mẫu cũ hay áo theo mẫu nam; áo admin tải lên luôn dùng mẫu riêng `tpl` */
  kind: 'female' | 'male';
  /** nhóm hiển thị (tab Nam, Nữ); mặc định theo `kind` */
  gender?: 'female' | 'male';
  tint: Tint | null;
  /** mẫu riêng (ảnh áo và thông số cổ); áo không có thì dùng mẫu áo nam mặc định */
  tpl?: ShirtTpl;
  /** áo do admin tải lên (khác áo có sẵn của hệ thống) */
  custom?: boolean;
}

/** Danh sách áo đang dùng; `applyCatalog` thêm áo admin tải lên vào cuối. */
export const SHIRTS: Shirt[] = [
  { id: 'shirt-male', label: 'Sơ mi trắng nam', kind: 'male', tint: null },
  // Hai áo sơ mi trắng chụp phẳng: đã khoét phần trong cổ (lót, nhãn, cổ sau) để chừa chỗ cho cổ người.
  {
    id: 'shirt-white-long',
    label: 'Sơ mi trắng dài tay',
    kind: 'male',
    gender: 'male',
    tint: null,
    tpl: {
      url: '/ao-nam-dai-tay.webp',
      cx: 538,
      chin: 294,
      faceW: 325,
      neck: [[430, 216], [646, 216], [666, 311], [540, 396], [536, 396], [410, 311]],
      u: { ur: [609, 336], c1: [596, 368], bot: [538, 371], c2: [480, 368], ul: [467, 336] },
      thumb: [0, 135, 1060, 933],
    },
  },
  {
    id: 'shirt-white-short',
    label: 'Sơ mi trắng ngắn tay',
    kind: 'male',
    gender: 'male',
    tint: null,
    tpl: {
      url: '/ao-nam-ngan-tay.webp',
      cx: 565,
      chin: 294,
      faceW: 345,
      neck: [[451, 214], [679, 214], [696, 311], [567, 399], [563, 399], [434, 311]],
      u: { ur: [639, 337], c1: [626, 370], bot: [565, 374], c2: [504, 370], ul: [491, 337] },
      thumb: [0, 128, 1119, 985],
    },
  },
  // Áo ghép sẵn cổ hở, tách từ ảnh 360 px rồi phóng 3 lần.
  {
    id: 'shirt-white-classic',
    label: 'Sơ mi trắng cổ bẻ',
    kind: 'male',
    gender: 'male',
    tint: null,
    tpl: {
      url: '/ao-nam-so-mi-trang.webp',
      cx: 550,
      chin: 436,
      faceW: 491,
      neck: [[389, 331], [705, 331], [713, 459], [552, 577], [548, 577], [385, 459]],
      u: { ur: [663, 495], c1: [647, 540], bot: [550, 545], c2: [453, 540], ul: [439, 495] },
      thumb: [0, 248, 1080, 832],
    },
  },
  // Ảnh áo chụp phẳng (cổ khép): cổ hở được khoét sẵn trong tệp, đo bằng measureShirt.
  {
    id: 'shirt-white-dress',
    label: 'Sơ mi trắng công sở',
    kind: 'male',
    gender: 'male',
    tint: null,
    tpl: {
      url: '/ao-nam-so-mi-tay-dai-2.webp',
      cx: 559,
      chin: 92,
      faceW: 397,
      neck: [[429, 3], [688, 3], [702, 111], [561, 210], [557, 210], [415, 111]],
      u: { ur: [640, 141], c1: [627, 178], bot: [559, 182], c2: [491, 178], ul: [477, 141] },
      thumb: [0, 0, 1123, 988],
    },
  },
];

export type ShirtId = string;

export function useShirtThumbs() {
  const [thumbs, setThumbs] = useState<Partial<Record<ShirtId, string>>>({});
  const key = SHIRTS.map((s) => s.id).join(',');
  useEffect(() => {
    let cancelled = false;
    for (const s of SHIRTS)
      void shirtThumb(s.kind, s.tint, s.tpl).then((url) => {
        if (url && !cancelled) setThumbs((t) => ({ ...t, [s.id]: url }));
      });
    return () => {
      cancelled = true;
    };
  }, [key]);
  return thumbs;
}
