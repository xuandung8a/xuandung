import type { Light } from '../skinLight';
import { DialRuler } from './DialRuler';

/** Cùng kiểu vòng tròn nét mảnh với mục Độ sáng. */
const Glyph = ({ children }: { children: React.ReactNode }) => (
  <svg viewBox="0 0 24 24" className="h-full w-full" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden>
    <circle cx="12" cy="12" r="9" />
    {children}
  </svg>
);
// nửa trái còn lấm tấm, nửa phải đã mịn
const Smooth = () => (
  <Glyph>
    <path d="M12 3v18" />
    <g fill="currentColor" stroke="none">
      {[[8.5, 7.5], [6, 11], [9, 12.5], [7, 15.5], [9.5, 17.5]].map(([x, y]) => (
        <circle key={y} cx={x} cy={y} r="0.95" />
      ))}
    </g>
  </Glyph>
);
// các vạch cách đều nhau
const Even = () => (
  <Glyph>
    <path d="M7 8.5h10M7 12h10M7 15.5h10" />
  </Glyph>
);
// nửa đậm, nửa sáng theo đường chéo
const Whiten = () => (
  <Glyph>
    <path d="M18.36 5.64A9 9 0 0 1 5.64 18.36Z" fill="currentColor" />
  </Glyph>
);

// giọt dầu bị gạch chéo
const Matte = () => (
  <Glyph>
    <path d="M12 7c2.2 2.6 3.3 4.4 3.3 6a3.3 3.3 0 0 1-6.6 0c0-1.6 1.1-3.4 3.3-6ZM7 17 17 7" />
  </Glyph>
);
// hai má ửng
const Rosy = () => (
  <Glyph>
    <path d="M8.5 9h.01M15.5 9h.01M9 15.5c1.8 1.4 4.2 1.4 6 0" />
    <g fill="currentColor" stroke="none">
      <circle cx="7.5" cy="12.8" r="1.5" />
      <circle cx="16.5" cy="12.8" r="1.5" />
    </g>
  </Glyph>
);

const ITEMS = [
  ['smooth', 'Mịn da', Smooth],
  ['even', 'Đều màu da', Even],
  ['whiten', 'Trắng da', Whiten],
  ['matte', 'Giảm bóng dầu', Matte],
  ['rosy', 'Hồng hào', Rosy],
] as const;
type Key = (typeof ITEMS)[number][0];

const LEVELS = [
  [undefined, 'Tắt', 'Giữ nguyên da như ảnh chụp.'],
  ['light', 'Nhẹ', 'Xóa khuyết điểm nhỏ, da gần như nguyên trạng.'],
  ['natural', 'Tự nhiên', 'Da mịn, đều màu, mắt và tóc rõ nét.'],
  ['strong', 'Tăng cường', 'Làm sạch khuyết điểm rõ hơn, vẫn giữ kết cấu da.'],
] as const;

/** Làm đẹp da mặt, cổ. Dùng chung đối tượng chỉnh sửa với mục Độ sáng nên giữ nguyên các mức sáng đã đặt. */
export function BeautyPanel({ value, onChange }: { value: Light | null; onChange: (next: Light | null) => void }) {
  const values = Object.fromEntries(ITEMS.map(([id]) => [id, Math.round((value?.[id] ?? 0) * 100)])) as Record<Key, number>;
  const current = LEVELS.find(([id]) => id === value?.retouch) ?? LEVELS[0];
  return (
    <>
      <div role="radiogroup" aria-label="Mức làm đẹp" className="grid grid-cols-4 gap-1 rounded-lg bg-slate-100 p-1">
        {LEVELS.map(([id, label]) => (
          <button
            key={label}
            type="button"
            role="radio"
            aria-checked={current[0] === id}
            onClick={() => onChange({ brightness: 1, contrast: 1, ...value, retouch: id })}
            className={`min-h-9 whitespace-nowrap rounded-md px-1 text-[12px] font-semibold transition-colors ${current[0] === id ? 'bg-white text-[#2563EB] shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
          >
            {label}
          </button>
        ))}
      </div>
      <p className="mb-4 mt-2 text-[12px] leading-snug text-slate-500">{current[2]}</p>
      <p className="mb-2 text-[13px] font-semibold text-slate-800">Chỉnh thêm</p>
      <DialRuler
        items={ITEMS}
        values={values}
        min={0}
        max={100}
        step={5}
        stepPx={3}
        format={String}
        onChange={(key, v) => onChange({ brightness: 1, contrast: 1, ...value, [key]: v / 100 })}
      />
    </>
  );
}
