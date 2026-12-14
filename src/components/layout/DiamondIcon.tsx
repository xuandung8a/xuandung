import { useId } from 'react';

/** Viên kim cương nhiều mặt, xanh dương pha tím, kèm hai tia sáng nhỏ. */
export function DiamondIcon({ className = '', plain = false }: { className?: string; plain?: boolean }) {
  const id = useId().replace(/:/g, '');
  // bản gọn (plain) dùng toàn sắc xanh thương hiệu; bản đầy đủ pha chàm/tím
  const c = plain
    ? { a: ['#bfdbfe', '#60a5fa'], b: ['#93c5fd', '#2563eb'], c: ['#dbeafe', '#60a5fa'], d: ['#2563eb', '#1d4ed8'], e: ['#3b82f6', '#1e40af'] }
    : { a: ['#c7d2fe', '#818cf8'], b: ['#a5b4fc', '#6366f1'], c: ['#e0e7ff', '#a78bfa'], d: ['#6366f1', '#4338ca'], e: ['#818cf8', '#7c3aed'] };
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <defs>
        <linearGradient id={`${id}a`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={c.a[0]} />
          <stop offset="1" stopColor={c.a[1]} />
        </linearGradient>
        <linearGradient id={`${id}b`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={c.b[0]} />
          <stop offset="1" stopColor={c.b[1]} />
        </linearGradient>
        <linearGradient id={`${id}c`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c.c[0]} />
          <stop offset="1" stopColor={c.c[1]} />
        </linearGradient>
        <linearGradient id={`${id}d`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={c.d[0]} />
          <stop offset="1" stopColor={c.d[1]} />
        </linearGradient>
        <clipPath id={`${id}clip`}>
          <path d="M14 12h20l8 10-18 20L6 22Z" />
        </clipPath>
        <linearGradient id={`${id}s`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset=".5" stopColor="#fff" stopOpacity=".85" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={`${id}e`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={c.e[0]} />
          <stop offset="1" stopColor={c.e[1]} />
        </linearGradient>
      </defs>
      <g strokeLinejoin="round" stroke="#ffffff" strokeOpacity=".35" strokeWidth=".6">
        <path d="M6 22 14 12 17 22Z" fill={`url(#${id}a)`} />
        <path d="M14 12 24 12 17 22Z" fill={`url(#${id}c)`} />
        <path d="M24 12 31 22 17 22Z" fill={`url(#${id}b)`} />
        <path d="M24 12 34 12 31 22Z" fill={`url(#${id}c)`} />
        <path d="M34 12 42 22 31 22Z" fill={`url(#${id}a)`} />
        <path d="M6 22 17 22 24 42Z" fill={`url(#${id}d)`} />
        <path d="M17 22 31 22 24 42Z" fill={`url(#${id}e)`} />
        <path d="M31 22 42 22 24 42Z" fill={`url(#${id}d)`} />
      </g>
      {!plain && (
      <g clipPath={`url(#${id}clip)`}>
        <rect className="gem-shine" x="-14" y="4" width="12" height="44" fill={`url(#${id}s)`} transform="skewX(-20)" />
      </g>
      )}
      {!plain && (<>
      <path className="gem-spark" d="M9 4c.5 4 1.8 5.3 5.8 5.8-4 .5-5.3 1.8-5.8 5.8-.5-4-1.8-5.3-5.8-5.8 4-.5 5.3-1.8 5.8-5.8Z" fill="#c7d2fe" stroke="#818cf8" strokeWidth=".6" />
      <path className="gem-spark gem-spark-b" d="M40 33c.4 3 1.3 3.9 4.2 4.2-2.9.4-3.8 1.3-4.2 4.2-.4-2.9-1.3-3.8-4.2-4.2 2.9-.3 3.8-1.2 4.2-4.2Z" fill="#c7d2fe" stroke="#818cf8" strokeWidth=".6" />
      </>)}
    </svg>
  );
}
