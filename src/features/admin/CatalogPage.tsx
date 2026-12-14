/** Kích thước, nền & trang phục: thêm hoặc ẩn lựa chọn khách thấy ở trang tạo ảnh. */
import { Fragment, useState, type FormEvent, type ReactNode } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { api } from '../../lib/backend';
import { State, useRows } from '../dashboard/ui';
import { PHOTO_SIZES, sizeToPx } from '../print/sizes.ts';
import { SHIRTS, useShirtThumbs } from '../upload/outfits';
import type { Catalog } from '../upload/catalog';

const border = 'border-[color:var(--ad-border,#e2e8f0)]';
const muted = 'text-[color:var(--ad-muted,#64748b)]';
const cell = `border ${border} px-3 py-2 text-center align-middle`;
const row = 'transition-colors even:bg-[var(--ad-hover,#f8fafc)] hover:bg-sky-50';
const index = (n: number) => <span className={`inline-block min-w-9 rounded-sm border ${border} bg-[var(--ad-accent,#f1f5f9)] px-2 py-1 font-semibold tabular-nums`}>{n}</span>;

function Table({ head, children }: { head: [string, string][]; children: ReactNode }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[640px] table-fixed border-collapse text-[13px]">
        <thead className="bg-[var(--ad-primary,#1d8fe1)] text-white">
          <tr>
            {head.map(([label, width]) => (
              <th key={label} style={{ width }} className="h-11 border border-white/25 px-3 text-center text-xs font-semibold uppercase">
                {label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}

// khớp BG_OPTIONS và OUTFIT_LABELS; đọc thẳng từ đó sẽ dính danh mục đã áp dụng ở trang khách
const BUILTIN_BACKGROUNDS = [
  { id: 'white', label: 'Trắng', color: '#FFFFFF' },
  { id: 'studio', label: 'Trắng studio', color: '#F5F5F5' },
  { id: 'blue', label: 'Xanh', color: '#3F82C6' },
  { id: 'gray', label: 'Xám nhạt', color: '#E4E7EB' },
  { id: 'red', label: 'Đỏ', color: '#BE1E2D' },
  { id: 'sky', label: 'Xanh nhạt', color: '#7CBDF0' },
  { id: 'cream', label: 'Kem nhạt', color: '#F5EFE0' },
];

const box = `flex h-9 items-center gap-2 rounded-md border ${border} bg-white px-3 text-sm focus-within:border-[color:var(--ad-primary,#1d8fe1)] focus-within:ring-2 focus-within:ring-sky-100`;
const addButton = 'inline-flex h-9 items-center gap-1.5 rounded-md bg-[var(--ad-primary,#1d8fe1)] px-4 text-sm font-semibold text-white hover:brightness-95';

const toggle = (list: string[], value: string) => (list.includes(value) ? list.filter((v) => v !== value) : [...list, value]);

function Switch({ on, label, disabled, onChange }: { on: boolean; label: string; disabled?: boolean; onChange: () => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      disabled={disabled}
      onClick={onChange}
      className={`relative h-5 w-9 shrink-0 rounded-full transition-colors disabled:opacity-50 ${on ? 'bg-[var(--ad-primary,#1d8fe1)]' : 'bg-slate-300'}`}
    >
      <span className={`absolute top-0.5 h-4 w-4 rounded-full bg-white shadow transition-all ${on ? 'left-[18px]' : 'left-0.5'}`} />
    </button>
  );
}

function Card({ children }: { children: ReactNode }) {
  return <section className="border-t-[3px] border-[color:var(--ad-primary,#1d8fe1)] bg-white p-4 shadow-sm">{children}</section>;
}

const TABS = [
  ['sizes', 'Kích thước ảnh'],
  ['backgrounds', 'Màu nền'],
  ['outfits', 'Trang phục'],
] as const;

export function CatalogPage() {
  const { data, error, act } = useRows<Catalog>('/catalog');
  const [tab, setTab] = useState<(typeof TABS)[number][0]>('sizes');
  const [size, setSize] = useState({ w: '', h: '' });
  const [bg, setBg] = useState({ label: '', color: '#cfe3f7' });
  const thumbs = useShirtThumbs();
  const [problem, setProblem] = useState<string | null>(null);
  const save = (patch: Partial<Catalog>) => {
    setProblem(null);
    return act(() => api('/admin/catalog', 'PUT', { ...data!, ...patch }));
  };

  const addSize = async (e: FormEvent) => {
    e.preventDefault();
    const [wMm, hMm] = [Number(size.w), Number(size.h)];
    const label = `${wMm}×${hMm} mm`;
    if ([...Object.values(PHOTO_SIZES), ...data!.sizes].some((s) => s.wMm === wMm && s.hMm === hMm)) return setProblem('Khổ này đã có trong danh sách.');
    if (await save({ sizes: [...data!.sizes, { label, wMm, hMm }] })) setSize({ w: '', h: '' });
  };
  const addBg = async (e: FormEvent) => {
    e.preventDefault();
    if (await save({ backgrounds: [...data!.backgrounds, { id: `c${Date.now().toString(36)}`, label: bg.label.trim(), color: bg.color }] })) setBg({ ...bg, label: '' });
  };
  const trash = (label: string, run: () => void) => (
    <button
      type="button"
      aria-label={`Xóa ${label}`}
      onClick={() => confirm(`Xóa ${label}?`) && run()}
      className="inline-flex h-7 items-center gap-1 rounded bg-red-600 px-2 text-xs font-semibold text-white hover:brightness-95"
    >
      <Trash2 className="h-3.5 w-3.5" aria-hidden /> Xóa
    </button>
  );
  const fixed = <span className={`text-xs ${muted}`}>Mặc định</span>;

  return (
    <>
      <div role="tablist" aria-label="Danh mục" className={`mb-4 flex gap-6 border-b ${border}`}>
        {TABS.map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            onClick={() => {
              setTab(id);
              setProblem(null);
            }}
            className={`-mb-px h-10 border-b-2 text-sm font-semibold ${tab === id ? 'border-[color:var(--ad-primary,#1d8fe1)] text-[color:var(--ad-primary,#1d8fe1)]' : `border-transparent ${muted}`}`}
          >
            {label}
          </button>
        ))}
      </div>
      {problem && (
        <p role="alert" className="mb-3 rounded-lg bg-red-50 p-3 text-sm text-red-700">
          {problem}
        </p>
      )}
      <State data={data} error={error}>
        {data && tab === 'sizes' && (
          <Card>
            <form onSubmit={(e) => void addSize(e)} className="mb-4 flex flex-wrap items-center justify-end gap-2">
              <div className="flex items-center gap-2">
                {(
                  [
                    ['w', 'Rộng'],
                    ['h', 'Cao'],
                  ] as const
                ).map(([key, label], i) => (
                  <Fragment key={key}>
                    {i > 0 && (
                      <span aria-hidden className={`text-sm ${muted}`}>
                        ×
                      </span>
                    )}
                    <label className={`${box} w-36`}>
                      <span className={muted}>{label}</span>
                      <input
                        type="number"
                        required
                        min={10}
                        max={300}
                        step={0.1}
                        value={size[key]}
                        onChange={(e) => setSize({ ...size, [key]: e.target.value })}
                        className="w-full min-w-0 bg-transparent text-right font-medium tabular-nums outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
                      />
                      <span aria-hidden className={`text-xs ${muted}`}>
                        mm
                      </span>
                    </label>
                  </Fragment>
                ))}
              </div>
              <button type="submit" className={addButton}>
                <Plus className="h-4 w-4" aria-hidden /> Thêm khổ
              </button>
            </form>
            <Table
              head={[
                ['STT', '8%'],
                ['Tên khổ', '24%'],
                ['Kích thước in', '20%'],
                ['Điểm ảnh', '18%'],
                ['Hiển thị', '15%'],
                ['Tác vụ', '15%'],
              ]}
            >
              {[...Object.values(PHOTO_SIZES), ...data.sizes].map((s, i) => {
                const px = sizeToPx(s);
                const custom = i >= Object.keys(PHOTO_SIZES).length;
                return (
                  <tr key={s.label} className={row}>
                    <td className={cell}>{index(i + 1)}</td>
                    <td className={`${cell} font-semibold text-[color:var(--ad-primary,#1d8fe1)]`}>{s.label}</td>
                    <td className={cell}>
                      {s.wMm} × {s.hMm} mm
                    </td>
                    <td className={`${cell} tabular-nums`}>
                      {px.w} × {px.h}
                    </td>
                    <td className={cell}>
                      <Switch on={!data.hiddenSizes.includes(s.label)} label={`Hiển thị ${s.label}`} onChange={() => void save({ hiddenSizes: toggle(data.hiddenSizes, s.label) })} />
                    </td>
                    <td className={cell}>
                      {custom ? trash(s.label, () => void save({ sizes: data.sizes.filter((x) => x.label !== s.label), hiddenSizes: data.hiddenSizes.filter((x) => x !== s.label) })) : fixed}
                    </td>
                  </tr>
                );
              })}
            </Table>
          </Card>
        )}
        {data && tab === 'backgrounds' && (
          <Card>
            <form onSubmit={(e) => void addBg(e)} className="mb-4 flex flex-wrap items-center justify-end gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <label className={`${box} w-56`}>
                  <input
                    required
                    maxLength={30}
                    aria-label="Tên màu"
                    placeholder="Tên màu"
                    value={bg.label}
                    onChange={(e) => setBg({ ...bg, label: e.target.value })}
                    className="w-full min-w-0 bg-transparent font-medium outline-none placeholder:font-normal placeholder:text-slate-400"
                  />
                </label>
                <label className={`${box} relative cursor-pointer`}>
                  <span aria-hidden className="h-5 w-5 rounded border border-slate-300" style={{ backgroundColor: bg.color }} />
                  <span className="w-[4.5rem] font-medium uppercase tabular-nums">{bg.color}</span>
                  <input
                    type="color"
                    aria-label="Chọn màu"
                    value={bg.color}
                    onChange={(e) => setBg({ ...bg, color: e.target.value })}
                    className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
                  />
                </label>
              </div>
              <button type="submit" className={addButton}>
                <Plus className="h-4 w-4" aria-hidden /> Thêm màu
              </button>
            </form>
            <Table
              head={[
                ['STT', '8%'],
                ['Màu', '14%'],
                ['Tên màu', '27%'],
                ['Mã màu', '21%'],
                ['Hiển thị', '15%'],
                ['Tác vụ', '15%'],
              ]}
            >
              {[...BUILTIN_BACKGROUNDS, ...data.backgrounds].map((b, i) => (
                <tr key={b.id} className={row}>
                  <td className={cell}>{index(i + 1)}</td>
                  <td className={cell}>
                    <span aria-hidden className="inline-block h-9 w-9 rounded border border-slate-300 align-middle" style={{ backgroundColor: b.color }} />
                  </td>
                  <td className={`${cell} font-semibold text-[color:var(--ad-primary,#1d8fe1)]`}>{b.label}</td>
                  <td className={`${cell} uppercase tabular-nums`}>{b.color}</td>
                  <td className={cell}>
                    <Switch
                      on={b.id === 'white' || !data.hiddenBackgrounds.includes(b.id)}
                      disabled={b.id === 'white'}
                      label={`Hiển thị nền ${b.label}`}
                      onChange={() => void save({ hiddenBackgrounds: toggle(data.hiddenBackgrounds, b.id) })}
                    />
                  </td>
                  <td className={cell}>
                    {i >= BUILTIN_BACKGROUNDS.length
                      ? trash(b.label, () => void save({ backgrounds: data.backgrounds.filter((x) => x.id !== b.id), hiddenBackgrounds: data.hiddenBackgrounds.filter((x) => x !== b.id) }))
                      : fixed}
                  </td>
                </tr>
              ))}
            </Table>
          </Card>
        )}
        {data && tab === 'outfits' && (
          <Card>
            <Table
              head={[
                ['STT', '8%'],
                ['Hình ảnh', '22%'],
                ['Trang phục', '40%'],
                ['Hiển thị', '30%'],
              ]}
            >
              {SHIRTS.map((o, i) => (
                <tr key={o.id} className={row}>
                  <td className={cell}>{index(i + 1)}</td>
                  <td className={cell}>
                    <img src={thumbs[o.id]} alt="" className={`inline-block h-16 w-[72px] rounded border ${border} bg-slate-100 object-contain object-bottom`} />
                  </td>
                  <td className={`${cell} font-semibold text-[color:var(--ad-primary,#1d8fe1)]`}>{o.label}</td>
                  <td className={cell}>
                    <Switch on={!data.hiddenOutfits.includes(o.id)} label={`Hiển thị ${o.label}`} onChange={() => void save({ hiddenOutfits: toggle(data.hiddenOutfits, o.id) })} />
                  </td>
                </tr>
              ))}
            </Table>
          </Card>
        )}
      </State>
    </>
  );
}
