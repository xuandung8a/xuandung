import { Check, Flame, Plus } from 'lucide-react';

type Size = [number, number];

const key = (w: number, h: number) => `${w}x${h}`;
const cm = (mm: number) => String(mm / 10);

/** Công dụng của từng khổ, theo bảng quốc gia ở bước thiết lập. */
const USE: Record<string, string> = {
  '35x45': 'Visa',
  '50.8x50.8': 'Visa Mỹ',
  '33x48': 'Visa TQ',
  '50x70': 'HC Canada',
  '35x50': 'Visa Malaysia',
};

const TILE =
  'relative flex min-h-10 min-w-0 cursor-pointer items-center gap-1 rounded-[9px] border px-1 py-1 transition-colors duration-150 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-[#2563EB] ';
const ON = 'border-[#2563EB] bg-linear-to-br from-[#F5F9FF] to-[#DCEAFE] ring-1 ring-[#2563EB] shadow-[0_6px_14px_-8px_rgba(37,99,235,0.55)]';
const OFF =
  'border-slate-200 bg-linear-to-b from-white to-slate-50 shadow-[0_1px_2px_rgba(15,23,42,0.05)] hover:border-[#2563EB]/60 hover:shadow-[0_8px_16px_-8px_rgba(37,99,235,0.45)]';
const TEXT = 'min-w-0 whitespace-nowrap text-[clamp(10px,3.1cqw,12px)] font-medium leading-tight tracking-tight tabular-nums text-slate-700';

/** Ảnh thẻ thu nhỏ (nền xanh, người mặc áo vest), khung đúng tỉ lệ ngang dọc của khổ. */
function PhotoMark({ w, h }: { w: number; h: number }) {
  const k = 24 / Math.max(w, h);
  const rw = w * k;
  const rh = h * k;
  const x = (24 - rw) / 2;
  const y = (24 - rh) / 2;
  const inner = { x: x + 1.3, y: y + 1.3, width: rw - 2.6, height: rh - 2.6 };
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="h-7 w-7 shrink-0 drop-shadow-[0_1px_2px_rgba(15,23,42,0.3)]">
      <rect x={x} y={y} width={rw} height={rh} rx="1.8" fill="#fff" />
      <rect {...inner} rx="0.8" fill="#3B8BEB" />
      <svg {...inner} viewBox="0 0 30 30" preserveAspectRatio="xMidYMax meet">
        <path d="M2 30c0-6.5 4.6-9.2 9-10.4h8c4.4 1.2 9 3.9 9 10.4Z" fill="#1E2F5C" />
        <path d="M11 19.6 15 27l4-7.4Z" fill="#fff" />
        <path d="M14.1 21h1.8l.7 5-1.6 2-1.6-2Z" fill="#2563EB" />
        <path d="M12.4 16h5.2v4.2L15 22.4l-2.6-2.2Z" fill="#E8AD88" />
        <ellipse cx="15" cy="11.6" rx="6" ry="7" fill="#F5C3A0" />
        <path d="M8.6 12.4C7.6 5.8 10.6 2.6 15.4 2.6c4.6 0 7.2 2.8 6.1 9.6-.6-2.4-1.1-3.6-2-4.6-2.6 1.6-6.6 2-9.4 1.3-.7 1-1.1 2-1.5 3.5Z" fill="#2B2320" />
      </svg>
    </svg>
  );
}

export function SizePicker({
  choices,
  selected,
  otherOpen,
  onPick,
  onOther,
}: {
  choices: Size[];
  selected: { wMm: number; hMm: number } | null;
  otherOpen: boolean;
  onPick: (w: number, h: number) => void;
  onOther: () => void;
}) {
  return (
    <section aria-label="Kích thước ảnh" className="@container flex flex-1 flex-col">
      <h3 className="mb-4 border-l-4 border-[#2563EB] pl-2 text-[15px] font-semibold leading-tight text-slate-900">Kích thước ảnh</h3>
      <p className="-mt-2 mb-3 text-[12px] leading-snug text-slate-500">Chọn đúng khổ theo mục đích sử dụng của bạn.</p>

      <div role="radiogroup" aria-label="Kích thước ảnh" className="grid min-h-[270px] flex-1 grid-cols-3 gap-1.5" style={{ gridTemplateRows: 'repeat(6, minmax(40px, 1fr))' }}>
        {choices.map(([w, h]) => {
          const on = !!selected && !otherOpen && selected.wMm === w && selected.hMm === h;
          return (
            <label key={key(w, h)} className={TILE + (on ? ON : OFF)}>
              <input type="radio" name="size" className="sr-only" checked={on} onChange={() => onPick(w, h)} />
              <PhotoMark w={w} h={h} />
              <span className={TEXT}>
                {/* khổ của Mỹ được quy định bằng inch, ghi theo inch cho gọn */}
                {w === 50.8 && h === 50.8 ? '2 × 2 inch' : `${cm(w)} × ${cm(h)} cm`}
                {USE[key(w, h)] && <span className="mt-0.5 block text-[10px] font-medium tracking-normal text-[#2563EB]">{USE[key(w, h)]}</span>}
                {w === 30 && h === 40 && (
                  <span className="mt-0.5 flex items-center gap-0.5 text-[10px] font-semibold text-orange-700">
                    <Flame aria-hidden className="h-3 w-3" />
                    Phổ biến
                  </span>
                )}
              </span>
              {on && (
                <span aria-hidden className="absolute -right-1.5 -top-1.5 flex h-[18px] w-[18px] items-center justify-center rounded-full border-2 border-white bg-[#2563EB] text-white">
                  <Check className="h-3 w-3" strokeWidth={3} />
                </span>
              )}
            </label>
          );
        })}
        <label className={TILE + 'border-dashed ' + (otherOpen ? ON : 'border-slate-300 bg-white hover:border-[#2563EB]')}>
          <input type="radio" name="size" className="sr-only" checked={otherOpen} onChange={onOther} />
          <span aria-hidden className="flex h-6 w-6 shrink-0 items-center justify-center rounded-[6px] bg-blue-100 text-[#2563EB]">
            <Plus className="h-4 w-4" />
          </span>
          <span className={TEXT}>
            Khổ khác
            <span className="block text-[11px] font-normal text-slate-500">Tự nhập</span>
          </span>
        </label>
      </div>
    </section>
  );
}
