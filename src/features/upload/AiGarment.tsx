/** Hình minh hoạ áo (vẽ bằng SVG) cho từng kiểu AI, để khách thấy áo trước khi chọn. Chỉ mang tính minh hoạ, ảnh thật do AI tạo. */

type Kind = 'tru' | 'shirt' | 'suit' | 'polo' | 'blouse' | 'aodai' | 'blazer' | 'gile';

interface Art {
  kind: Kind;
  /** màu áo ngoài */
  c: string;
  /** màu áo sơ mi bên trong (vest) */
  inner?: string;
  tie?: string;
  stripe?: boolean;
}

const ART: Record<string, Art> = {
  'shirt-white': { kind: 'shirt', c: '#FFFFFF' },
  'shirt-blue': { kind: 'shirt', c: '#BFD8F2' },
  'shirt-pink': { kind: 'shirt', c: '#F6CFDB' },
  'suit-black': { kind: 'suit', c: '#1F2430', inner: '#FFFFFF' },
  'suit-navy': { kind: 'suit', c: '#1E3A6B', inner: '#FFFFFF' },
  'suit-tie': { kind: 'suit', c: '#1F2430', inner: '#FFFFFF', tie: '#1E3A6B' },
  'polo-white': { kind: 'polo', c: '#FFFFFF' },
  'tru-green': { kind: 'tru', c: '#1F5A3A' },
  'vest-navy': { kind: 'gile', c: '#1E3A6B', inner: '#FFFFFF' },
  'polo-black': { kind: 'polo', c: '#1F2430' },
  'blouse-white': { kind: 'blouse', c: '#FFFFFF' },
  'blouse-blue': { kind: 'blouse', c: '#BFD8F2' },
  'blouse-navy': { kind: 'blouse', c: '#1E2A55' },
  'blouse-cream': { kind: 'blouse', c: '#F5EFDC' },
  'blazer-cream': { kind: 'blazer', c: '#1F2430' },
  'blazer-black': { kind: 'blazer', c: '#1F2430', inner: '#FFFFFF' },
  'blazer-white': { kind: 'blazer', c: '#FFFFFF', inner: '#F1E4DA' },
  'aodai-white': { kind: 'aodai', c: '#FFFFFF' },
};

const SKIN = '#E8B896';
const LINE = '#94A3B8';
const BODY = 'M6 100 L8 74 Q10 62 30 57 L42 52 L58 52 L70 57 Q90 62 92 74 L94 100 Z';

/** Mặt trước hai bên cổ áo là hình đối xứng qua trục x = 50 */
const mirror = (d: string) =>
  d.replace(/([ML])\s*(-?[\d.]+)\s+(-?[\d.]+)/g, (_m, c: string, x: string, y: string) => `${c}${100 - Number(x)} ${y}`);

/** Kiểu đã có ảnh áo thật thì dùng ảnh thay hình vẽ */
const PHOTO: Record<string, string> = {
  'shirt-white': '/ao-nam-so-mi-tay-dai-2.webp',
};

export function AiGarment({ id, className = 'h-16 w-16' }: { id: string; className?: string }) {
  const photo = PHOTO[id];
  if (photo) return <img src={photo} alt="" aria-hidden draggable={false} className={`${className} rounded-[6px] object-cover object-top`} />;
  const a = ART[id];
  if (!a) return null;
  const pid = `aig-${id}`;
  const fill = a.stripe ? `url(#${pid})` : a.c;
  const shade = a.c === '#FFFFFF' ? '#E2E8F0' : 'rgba(15,23,42,0.18)';
  const inner = a.inner ?? '#FFFFFF';

  const lapL = 'M41 52 L49 84 L36 78 L28 62 Z';
  const colL = 'M41 52 L31 62 L44 68 L50 74 Z';

  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden>
      {a.stripe && (
        <defs>
          <pattern id={pid} width="6" height="6" patternUnits="userSpaceOnUse">
            <rect width="6" height="6" fill="#FFFFFF" />
            <rect width="2" height="6" fill="#9DC3EA" />
          </pattern>
        </defs>
      )}
      {/* cổ */}
      <path d="M43 34 H57 V54 Q50 62 43 54 Z" fill={SKIN} />
      {(a.kind === 'shirt' || a.kind === 'blouse') && (
        <>
          <path d={BODY} fill={fill} stroke={LINE} strokeWidth="1.2" />
          <path d="M42 52 Q50 72 58 52 Q50 46 42 52 Z" fill={SKIN} />
          <path d={colL} fill={fill} stroke={LINE} strokeWidth="1.2" strokeLinejoin="round" />
          <path d={mirror(colL)} fill={fill} stroke={LINE} strokeWidth="1.2" strokeLinejoin="round" />
          <path d="M50 74 V100" stroke={LINE} strokeWidth="1.2" />
          <circle cx="53" cy="82" r="1.3" fill={LINE} />
          <circle cx="53" cy="92" r="1.3" fill={LINE} />
        </>
      )}
      {a.kind === 'tru' && (
        <>
          <path d={BODY} fill={fill} stroke={LINE} strokeWidth="1.2" />
          <path d="M42 52 Q50 60 58 52 Z" fill={SKIN} />
          <path d="M41 44 H59 V54 Q50 62 41 54 Z" fill={fill} stroke={LINE} strokeWidth="1.2" strokeLinejoin="round" />
          <path d="M50 61 V100" stroke={shade} strokeWidth="1.2" />
        </>
      )}
      {a.kind === 'gile' && (
        <>
          <path d={BODY} fill={inner} stroke={LINE} strokeWidth="1.2" />
          <path d="M42 52 Q50 72 58 52 Q50 46 42 52 Z" fill={SKIN} />
          <path d={colL} fill={inner} stroke={LINE} strokeWidth="1.2" strokeLinejoin="round" />
          <path d={mirror(colL)} fill={inner} stroke={LINE} strokeWidth="1.2" strokeLinejoin="round" />
          <path d="M24 100 L26 68 L37 60 L50 92 L63 60 L74 68 L76 100 Z" fill={a.c} stroke={LINE} strokeWidth="1.2" strokeLinejoin="round" />
        </>
      )}
      {a.kind === 'polo' && (
        <>
          <path d={BODY} fill={fill} stroke={LINE} strokeWidth="1.2" />
          <path d="M41 52 Q50 64 59 52 Q50 46 41 52 Z" fill={SKIN} />
          <path d="M41 52 L33 60 L45 66 L50 64 Z" fill={fill} stroke={LINE} strokeWidth="1.2" strokeLinejoin="round" />
          <path d="M59 52 L67 60 L55 66 L50 64 Z" fill={fill} stroke={LINE} strokeWidth="1.2" strokeLinejoin="round" />
          <path d="M50 64 V82" stroke={LINE} strokeWidth="1.2" />
          <circle cx="50" cy="71" r="1.3" fill={LINE} />
          <circle cx="50" cy="78" r="1.3" fill={LINE} />
        </>
      )}
      {a.kind === 'aodai' && (
        <>
          <path d={BODY} fill={fill} stroke={LINE} strokeWidth="1.2" />
          <path d="M42 52 Q50 58 58 52 Z" fill={SKIN} />
          <path d="M42 44 H58 V54 Q50 60 42 54 Z" fill={fill} stroke={LINE} strokeWidth="1.2" strokeLinejoin="round" />
          <path d="M58 54 Q70 66 76 100" fill="none" stroke={LINE} strokeWidth="1.2" />
          <path d="M50 58 Q54 70 52 100" fill="none" stroke={shade} strokeWidth="1" />
        </>
      )}
      {(a.kind === 'suit' || a.kind === 'blazer') && (
        <>
          <path d={BODY} fill={a.c} stroke={LINE} strokeWidth="1.2" />
          <path d={a.kind === 'blazer' ? 'M42 52 Q50 84 58 52 Q50 46 42 52 Z' : 'M42 52 L50 84 L58 52 Q50 46 42 52 Z'} fill={inner} />
          <path d="M44 53 Q50 60 56 53 Q50 48 44 53 Z" fill={SKIN} />
          {a.tie && (
            <>
              <path d="M47 58 H53 L51.6 63 H48.4 Z" fill={a.tie} />
              <path d="M48.4 63 H51.6 L54 82 L50 88 L46 82 Z" fill={a.tie} />
            </>
          )}
          <path d={lapL} fill={a.c} stroke={LINE} strokeWidth="1.2" strokeLinejoin="round" />
          <path d={mirror(lapL)} fill={a.c} stroke={LINE} strokeWidth="1.2" strokeLinejoin="round" />
          <path d="M49 84 L47 100 M51 84 L53 100" stroke={shade} strokeWidth="1.2" fill="none" />
        </>
      )}
    </svg>
  );
}
