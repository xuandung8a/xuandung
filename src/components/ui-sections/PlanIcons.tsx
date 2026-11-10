import type { SVGProps } from 'react';

/** Dấu tích trong vòng tròn (dùng cho danh sách tính năng) */
export function IconCheckCircle({ tone = 'blue', ...props }: SVGProps<SVGSVGElement> & { tone?: 'blue' | 'green' }) {
  const STROKE = '#0084FF';
  const c = tone === 'green' ? '#0E9F6E' : STROKE;
  const bg = tone === 'green' ? '#CDEFE0' : '#DCEBFF';
  return (
    <svg viewBox="0 0 20 20" fill="none" aria-hidden {...props}>
      <circle cx="10" cy="10" r="10" fill={bg} />
      <path d="m5.8 10.3 2.7 2.7 5.7-5.9" stroke={c} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/**
 * Pictogram đặc một màu (currentColor), vẽ trên lưới 24px: khối đặc, góc vuông bo nhẹ,
 * không nét mảnh, không hai tông. Dùng cho dòng thông số của thẻ giá.
 */
type P = SVGProps<SVGSVGElement>;
const solid = { viewBox: '0 0 24 24', fill: 'currentColor', 'aria-hidden': true } as const;

/** Ảnh thẻ: khung đặc, chân dung khoét trắng */
export function GlyphPortrait(props: P) {
  return (
    <svg {...solid} {...props}>
      <path
        fillRule="evenodd"
        d="M6.5 3h11A2.5 2.5 0 0 1 20 5.5v13a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 18.5v-13A2.5 2.5 0 0 1 6.5 3zM12 6.6a2.9 2.9 0 1 0 0 5.8 2.9 2.9 0 0 0 0-5.8zM6.9 18.2c.4-2.8 2.5-4.4 5.1-4.4s4.7 1.6 5.1 4.4z"
      />
    </svg>
  );
}

/** Độ phân giải: lưới 3x3 điểm ảnh */
export function GlyphPixels(props: P) {
  const xs = [3.5, 9.5, 15.5];
  return (
    <svg {...solid} {...props}>
      {xs.flatMap((x) => xs.map((y) => <rect key={`${x}-${y}`} x={x} y={y} width="5" height="5" rx="1" />))}
    </svg>
  );
}

/** Nền: ô viền phía sau, ô đặc phía trước */
export function GlyphBackdrop(props: P) {
  return (
    <svg {...solid} {...props}>
      <rect x="4" y="4" width="12" height="12" rx="2" fill="none" stroke="currentColor" strokeWidth="2" />
      <rect x="9" y="9" width="12" height="12" rx="2" />
    </svg>
  );
}

/** Trang phục: áo vest, cổ chữ V khoét */
export function GlyphJacket(props: P) {
  return (
    <svg {...solid} {...props}>
      <path d="M9 3 3 6.5 4.6 11 7 10.1V21h10V10.1l2.4.9L21 6.5 15 3l-3 5.5z" />
    </svg>
  );
}

/** Chính sách và hỗ trợ: khiên đặc, dấu tích khoét */
export function GlyphShield(props: P) {
  return (
    <svg {...solid} {...props}>
      <path
        fillRule="evenodd"
        d="M12 2.5 4.5 5.2v6.1c0 4.6 3.1 8.1 7.5 10.2 4.4-2.1 7.5-5.6 7.5-10.2V5.2zm3.7 6.6a1 1 0 0 1 0 1.4l-4.3 4.3a1 1 0 0 1-1.4 0l-1.9-1.9a1 1 0 1 1 1.4-1.4l1.2 1.2 3.6-3.6a1 1 0 0 1 1.4 0z"
      />
    </svg>
  );
}

/**
 * Icon nét xanh có chi tiết nhấn xanh lá, dùng cho các khối giới thiệu (lưới 32px).
 */
const BLUE = '#0A84FF';
const SOFT_FILL = '#E3F0FF';
const GREEN = '#16C47F';
const line = {
  viewBox: '0 0 32 32',
  fill: 'none',
  stroke: BLUE,
  strokeWidth: 1.7,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
} as const;

/** Xử lý và định dạng ảnh: màn hình ảnh có chân đế */
export function OutlineImage(props: P) {
  return (
    <svg {...line} {...props}>
      <rect x="3.5" y="4.5" width="25" height="19" rx="3" fill={SOFT_FILL} />
      <circle cx="11" cy="11.5" r="2" />
      <path d="M5 21.5 12.5 14.5l5 5 4-4 5.5 6" />
      <path d="M16 23.5v4M11 27.5h10" />
    </svg>
  );
}

/** Chuẩn ICAO: thẻ chân dung có dấu tích xanh lá */
export function OutlineId(props: P) {
  return (
    <svg {...line} {...props}>
      <rect x="3" y="6" width="23" height="18" rx="3" fill={SOFT_FILL} />
      <circle cx="10.5" cy="13.2" r="2.6" />
      <path d="M6 21c.5-2.6 2.3-3.8 4.5-3.8s4 1.2 4.5 3.8M18 12.5h5M18 16.5h5" />
      <circle cx="25" cy="23.5" r="5" fill="#fff" stroke={GREEN} />
      <path d="m22.6 23.6 1.8 1.8 3.2-3.5" stroke={GREEN} />
    </svg>
  );
}

/** Trang phục AI: áo vest có tia sáng xanh lá */
export function OutlineJacket(props: P) {
  return (
    <svg {...line} {...props}>
      <path d="M11 5 4.5 9l2 5 3-1v15h13V13l3 1 2-5-6.5-4-5 5.5z" fill={SOFT_FILL} />
      <path d="M16 10.5V28" />
      <path d="M27 2.5v5M24.5 5h5" stroke={GREEN} />
    </svg>
  );
}

/** Chính sách và hỗ trợ: khiên có dấu tích xanh lá */
export function OutlineShield(props: P) {
  return (
    <svg {...line} {...props}>
      <path d="M16 3.5 5.5 7.5v8.5c0 6 4.4 10.4 10.5 12.5 6.1-2.1 10.5-6.5 10.5-12.5V7.5z" fill={SOFT_FILL} />
      <path d="m11 16.2 3.6 3.6 6.4-6.800" stroke={GREEN} strokeWidth={2} />
    </svg>
  );
}
