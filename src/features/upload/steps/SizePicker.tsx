import { useState } from 'react';
import { Check, Flame, Plus, Search } from 'lucide-react';

type Size = [number, number];

const key = (w: number, h: number) => `${w}x${h}`;
const cm = (mm: number) => String(mm / 10);

/** Ba khổ hồ sơ trong nước, đúng như danh sách của các loại ảnh thẻ trong trang. */
const COMMON = ['30x40', '40x60', '20x30'];
/** Các khổ mà loại "Ảnh Visa" đang cho chọn. */
const VISA = ['35x45', '50.8x50.8', '33x48', '50x70'];
const SQUARE = ['40x40', '50x50', '50.8x50.8'];

const GROUPS = [
  { id: 'all', label: 'Tất cả', keys: null },
  { id: 'common', label: 'Phổ biến', keys: COMMON },
  { id: 'visa', label: 'Visa', keys: VISA },
  { id: 'square', label: 'Vuông', keys: SQUARE },
] as const;

/** Từ khóa gõ vào ô tìm kiếm ứng với khổ mà loại giấy tờ đó đang dùng. */
const WORDS: [string[], string[]][] = [
  [['cccd', 'căn cước', 'hồ sơ', 'học sinh', 'sinh viên', 'nhân viên', 'lái xe', 'gplx'], COMMON],
  [['visa'], VISA],
  [['hộ chiếu', 'passport'], ['40x60']],
];

const flat = (t: string) => t.toLowerCase().replace(/×/g, 'x').replace(/,/g, '.').replace(/\s|cm/g, '');

function matches(w: number, h: number, query: string) {
  const q = flat(query);
  if (!q) return true;
  if (`${cm(w)}x${cm(h)}`.includes(q)) return true;
  return WORDS.some(([words, keys]) => keys.includes(key(w, h)) && words.some((word) => flat(word).includes(q)));
}

const TILE =
  'relative flex min-h-10 cursor-pointer items-center gap-1 rounded-[8px] border px-1 py-1 transition-colors duration-150 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-[#2563EB] ';
const ON = 'border-[#2563EB] bg-blue-50 ring-1 ring-[#2563EB]';
const OFF = 'border-slate-200 bg-white hover:border-[#2563EB]/50 hover:bg-blue-50/40';

/** Tấm ảnh thẻ thu nhỏ, đúng tỉ lệ ngang dọc của khổ, có đầu vai người. */
function PhotoMark({ w, h, on }: { w: number; h: number; on: boolean }) {
  const k = 22 / Math.max(w, h);
  const rw = w * k;
  const rh = h * k;
  const x = (24 - rw) / 2;
  const y = (24 - rh) / 2;
  const u = Math.min(rw, rh);
  const bottom = y + rh;
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="h-6 w-6 shrink-0">
      <rect x={x} y={y} width={rw} height={rh} rx="3" className={on ? 'fill-[#2563EB]' : 'fill-[#DBEAFE]'} />
      <g className={on ? 'fill-white' : 'fill-[#2563EB]'}>
        <circle cx="12" cy={bottom - u * 0.74} r={u * 0.2} />
        <path d={`M${12 - u * 0.4} ${bottom}c0-${u * 0.26} ${u * 0.18}-${u * 0.42} ${u * 0.4}-${u * 0.42}s${u * 0.4} ${u * 0.16} ${u * 0.4} ${u * 0.42}Z`} />
      </g>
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
  const [group, setGroup] = useState<(typeof GROUPS)[number]['id']>('all');
  const [query, setQuery] = useState('');
  const keys: readonly string[] | null = GROUPS.find((g) => g.id === group)?.keys ?? null;
  // đang gõ tìm thì tìm trên mọi khổ, không bị nhóm đang chọn che mất kết quả
  const shown = choices.filter(([w, h]) => (query ? matches(w, h, query) : !keys || keys.includes(key(w, h))));

  return (
    <>
      <h3 className="mb-2 border-l-4 border-[#2563EB] pl-2 text-[15px] font-semibold leading-tight text-slate-900">Kích thước ảnh</h3>
      <p className="mb-2 text-[12px] leading-snug text-slate-500">Chọn đúng khổ theo mục đích sử dụng của bạn.</p>

      <label className="relative block">
        <Search aria-hidden className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Tìm kích thước"
          placeholder="Tìm kích thước (ví dụ: 3x4, visa, CCCD)"
          className="h-9 w-full rounded-[8px] border border-slate-300 bg-white pl-9 pr-3 text-[13px] text-slate-900 outline-none placeholder:text-slate-500 focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
        />
      </label>

      <div className="mt-2 flex gap-1.5" aria-label="Nhóm kích thước" role="group">
        {GROUPS.map((g) => {
          const on = !query && group === g.id;
          return (
            <button
              key={g.id}
              type="button"
              aria-pressed={on}
              onClick={() => {
                setGroup(g.id);
                setQuery('');
              }}
              className={`h-7 flex-1 whitespace-nowrap rounded-[8px] px-1 text-[12px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${on ? 'bg-[#2563EB] text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}
            >
              {g.label}
            </button>
          );
        })}
      </div>

      <div role="radiogroup" aria-label="Kích thước ảnh" className="mt-2 grid min-h-[270px] flex-1 grid-cols-3 gap-1.5" style={{ gridTemplateRows: 'repeat(6, minmax(40px, 1fr))' }}>
        {shown.map(([w, h]) => {
          const on = !!selected && !otherOpen && selected.wMm === w && selected.hMm === h;
          const note = w === 30 && h === 40 ? 'popular' : w === 50.8 && h === 50.8 ? 'inch' : null;
          return (
            <label key={key(w, h)} className={TILE + (on ? ON : OFF)}>
              <input type="radio" name="size" className="sr-only" checked={on} onChange={() => onPick(w, h)} />
              <PhotoMark w={w} h={h} on={on} />
              <span className="min-w-0 whitespace-nowrap text-[12px] font-semibold leading-tight tracking-tight tabular-nums text-slate-900">
                {cm(w)} × {cm(h)} cm
                {note === 'inch' && <span className="block text-[11px] font-normal text-slate-500">(2 × 2 inch)</span>}
                {note === 'popular' && (
                  <span className="mt-0.5 flex items-center gap-0.5 text-[10px] font-semibold text-orange-600">
                    <Flame aria-hidden className="h-3 w-3" />
                    Phổ biến
                  </span>
                )}
              </span>
              {on && (
                <span aria-hidden className="absolute -right-1.5 -top-1.5 flex h-[18px] w-[18px] items-center justify-center rounded-full bg-[#2563EB] text-white">
                  <Check className="h-3 w-3" strokeWidth={3} />
                </span>
              )}
            </label>
          );
        })}
        <label className={TILE + 'border-dashed ' + (otherOpen ? ON : 'border-slate-300 bg-white hover:border-[#2563EB] hover:bg-blue-50/40')}>
          <input type="radio" name="size" className="sr-only" checked={otherOpen} onChange={onOther} />
          <span aria-hidden className="flex h-6 w-6 shrink-0 items-center justify-center rounded-[6px] bg-[#DBEAFE] text-[#2563EB]">
            <Plus className="h-4 w-4" />
          </span>
          <span className="min-w-0 text-[12px] font-semibold leading-tight text-slate-900">
            Khổ khác
            <span className="block text-[11px] font-normal text-slate-500">Tự nhập</span>
          </span>
        </label>
      </div>
      {query && shown.length === 0 && <p className="mt-2 text-[13px] text-slate-600">Không có khổ nào khớp. Bạn có thể bấm Khổ khác để tự nhập.</p>}
    </>
  );
}
