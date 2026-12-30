import { Droplet, Pipette, Thermometer, Triangle } from 'lucide-react';
import type { Light } from '../skinLight';
import { DialRuler } from './DialRuler';

type Key = Exclude<keyof Light, 'smooth' | 'even' | 'whiten' | 'matte' | 'rosy' | 'retouch'>;
// ba mục lưu dạng hệ số (1 = gốc), còn lại lưu độ lệch (0 = gốc)
const FACTOR: Key[] = ['brightness', 'contrast', 'saturate'];

const MAX = 25; // ±25% so với ảnh gốc
const toPct = (light: Light | null, key: Key) => {
  const v = light?.[key];
  return v === undefined ? 0 : Math.round((FACTOR.includes(key) ? v - 1 : v) * 100);
};
/** Vòng tròn biểu tượng kiểu iPhone (cộng trừ, nửa đặc, sọc ngang) vẽ bằng SVG. */
const Glyph = ({ children }: { children: React.ReactNode }) => (
  <svg viewBox="0 0 24 24" className="h-full w-full" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden>
    <circle cx="12" cy="12" r="9" />
    {children}
  </svg>
);
const STRIPES = 'M6 7.5h6M4 10.5h8M4 13.5h8M6 16.5h6';
const Exposure = () => (
  <Glyph>
    <path d="M9 9.5h6M12 6.5v6M9 16h6" />
  </Glyph>
);
const Highlights = () => (
  <Glyph>
    <path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor" />
    <path d={STRIPES} strokeWidth="1" />
  </Glyph>
);
const Shadows = () => (
  <Glyph>
    <path d="M12 3a9 9 0 0 0 0 18Z" fill="currentColor" />
    <path d="M12 7.5h6M12 10.5h8M12 13.5h8M12 16.5h6" strokeWidth="1" />
  </Glyph>
);
const HalfTone = () => (
  <Glyph>
    <path d="M12 3a9 9 0 0 1 0 18Z" fill="currentColor" />
  </Glyph>
);

const YinYang = () => (
  <Glyph>
    <path d="M12 3a9 9 0 0 1 0 18 4.5 4.5 0 0 1 0-9 4.5 4.5 0 0 0 0-9Z" fill="currentColor" />
    <circle cx="12" cy="7.5" r="1.4" fill="currentColor" stroke="none" />
    <circle cx="12" cy="16.5" r="1.4" fill="#fff" stroke="none" />
  </Glyph>
);

const ITEMS = [
  ['exposure', 'Phơi sáng', Exposure],
  ['brightness', 'Độ sáng', YinYang],
  ['highlights', 'Vùng sáng', Highlights],
  ['shadows', 'Vùng tối', Shadows],
  ['contrast', 'Tương phản', HalfTone],
  ['saturate', 'Màu', Droplet],
  ['warmth', 'Độ ấm', Thermometer],
  ['tint', 'Sắc thái', Pipette],
  ['sharpness', 'Độ nét', Triangle],
] as const;

export function LightPanel({ value, onChange }: { value: Light | null; onChange: (next: Light | null) => void }) {
  const pct = Object.fromEntries(ITEMS.map(([id]) => [id, toPct(value, id)])) as Record<Key, number>;
  const set = (key: Key, v: number) => {
    const next = { ...pct, [key]: v };
    // giữ các mức làm đẹp đang đặt ở mục Làm đẹp
    const beauty = { smooth: value?.smooth, even: value?.even, whiten: value?.whiten, matte: value?.matte, rosy: value?.rosy, retouch: value?.retouch };
    if (ITEMS.every(([id]) => next[id] === 0) && !Object.values(beauty).some(Boolean)) return onChange(null);
    onChange({ ...(Object.fromEntries(ITEMS.map(([id]) => [id, (FACTOR.includes(id) ? 1 : 0) + next[id] / 100])) as unknown as Light), ...beauty });
  };
  return <DialRuler items={ITEMS} values={pct} min={-MAX} max={MAX} onChange={set} />;
}
