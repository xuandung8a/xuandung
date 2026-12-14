/** Nút, thẻ, bảng, biểu đồ cột và lịch tuần dùng chung cho trang admin và nhân viên. */
import { useCallback, useEffect, useState, type ReactNode } from 'react';
import { ArrowDown, ArrowUp, ChevronLeft, ChevronRight, Info, type LucideIcon } from 'lucide-react';
import { api } from '../../lib/backend';

export const button =
  'h-9 rounded-md border border-[color:var(--ad-border,#e2e8f0)] bg-white px-3 text-sm font-medium text-slate-700 shadow-xs transition-all hover:bg-[var(--ad-accent,#f1f5f9)] disabled:pointer-events-none disabled:opacity-50 focus-visible:border-[color:var(--ad-focus,#94a3b8)] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[color:var(--ad-ring,rgb(148_163_184/0.5))]';
export const primary =
  'h-9 rounded-md bg-[var(--ad-primary,#0f172a)] px-4 text-sm font-medium text-white shadow-xs transition-all hover:bg-[var(--ad-primary-hover,#1e293b)] disabled:pointer-events-none disabled:opacity-50 focus-visible:border-[color:var(--ad-focus,#94a3b8)] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[color:var(--ad-ring,rgb(148_163_184/0.5))]';
export const field =
  'h-9 w-full min-w-0 rounded-md border border-[color:var(--ad-border,#e2e8f0)] bg-white px-3 text-sm text-slate-800 shadow-xs transition-[color,box-shadow] placeholder:text-[color:var(--ad-muted,#64748b)] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:border-[color:var(--ad-focus,#94a3b8)] focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-[color:var(--ad-ring,rgb(148_163_184/0.5))]';
export const card = 'min-w-0 rounded-xl bg-white p-4 border border-[color:var(--ad-border,#e2e8f0)] shadow-sm';

export const DAY = 86400_000;
/** yyyy-mm-dd theo giờ máy */
export const dayKey = (t: number | string) => new Date(t).toLocaleDateString('en-CA');
export const num = (n: number) => n.toLocaleString('vi-VN');
export const money = (n: number) => `${num(n)}đ`;
export const percent = (part: number, whole: number) => (whole ? (part / whole) * 100 : 0);

export function Panel({ title, extra, children, className = '' }: { title?: string; extra?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={`${card} ${className}`}>
      {(title || extra) && (
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          {title && <h2 className="text-[13.5px] font-medium text-slate-800">{title}</h2>}
          {extra}
        </div>
      )}
      {children}
    </section>
  );
}

export function Filter({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="grid grid-cols-[92px_minmax(0,1fr)] items-center gap-2 text-[13px] font-semibold text-slate-700">
      <span>{label}</span>
      {children}
    </label>
  );
}

export function Pills<T extends string | number>({ items, value, onChange, label }: { items: readonly (readonly [string, T])[]; value: T; onChange: (v: T) => void; label: string }) {
  return (
    <div role="group" aria-label={label} className="inline-flex flex-wrap gap-1 rounded-xl bg-[#f4f4f6] p-1">
      {items.map(([text, v]) => (
        <button
          key={v}
          type="button"
          aria-pressed={value === v}
          onClick={() => onChange(v)}
          className={`rounded-lg px-3 py-1.5 text-[12px] font-medium ${value === v ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-900'}`}
        >
          {text}
        </button>
      ))}
    </div>
  );
}

/** Thẻ số. `change` là phần trăm so với kỳ trước, bỏ trống nếu không so được. */
export function Stat({ icon: Icon, title, value, change, note, hint }: { icon: LucideIcon; title: string; value: string; change?: number | null; note: string; hint: string }) {
  const Arrow = change != null && change < 0 ? ArrowDown : ArrowUp;
  return (
    <section className={`${card} transition-shadow hover:shadow-md`}>
      <div className="flex items-center gap-2.5">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#f4f4f6]">
          <Icon className="h-4 w-4" aria-hidden />
        </span>
        <h2 className="text-[13.5px] font-medium text-slate-800">{title}</h2>
        <span className="ml-auto text-slate-400" title={hint}>
          <Info className="h-4 w-4" aria-hidden />
          <span className="sr-only">{hint}</span>
        </span>
      </div>
      <p className="mt-4 flex flex-wrap items-baseline gap-2">
        <b className="text-[26px] leading-none text-slate-900">{value}</b>
        {change != null && (
          <span className={`flex items-center gap-0.5 rounded-md px-1.5 py-0.5 text-[11.5px] font-semibold ${change < 0 ? 'bg-red-50 text-red-700' : 'bg-emerald-50 text-emerald-800'}`}>
            <Arrow className="h-3 w-3" aria-hidden />
            {change < 0 ? 'giảm' : 'tăng'} {num(Math.round(Math.abs(change)))}%
          </span>
        )}
      </p>
      <p className="mt-2 text-[11.5px] text-slate-500">{note}</p>
    </section>
  );
}

/** Cột nhạt có vạch xanh ở đỉnh (`tall`), hoặc cột nhỏ; `back` là cột nền cùng đơn vị. */
export function Bars({
  data,
  format = num,
  height,
  tall,
}: {
  data: { label: string; name: string; value: number; back?: { name: string; value: number } }[];
  format?: (n: number) => string;
  height: number;
  tall?: boolean;
}) {
  const top = Math.max(1, ...data.map((d) => Math.max(d.value, d.back?.value ?? 0)));
  const every = Math.ceil(data.length / (tall ? 12 : 7));
  const short = (n: number) => (n >= 1e6 ? `${num(+(n / 1e6).toFixed(1))}tr` : n >= 1e3 ? `${num(+(n / 1e3).toFixed(1))}k` : num(+n.toFixed(1)));
  return (
    <div className="flex gap-2">
      {tall && (
        <div aria-hidden className="flex flex-col justify-between pb-[22px] text-right text-[10.5px] text-slate-400" style={{ height: height + 22 }}>
          <span>{short(top)}</span>
          <span>{short(top / 2)}</span>
          <span>0</span>
        </div>
      )}
      <ul className="flex min-w-0 flex-1 gap-[3px]">
        {data.map((d, i) => (
          <li
            key={`${d.label}-${i}`}
            tabIndex={0}
            aria-label={`${d.label}: ${d.name} ${format(d.value)}${d.back ? `, ${d.back.name} ${format(d.back.value)}` : ''}`}
            className="group relative min-w-0 flex-1 outline-none"
          >
            <div className="relative rounded-md group-hover:bg-[#f1f8fe] group-focus-visible:bg-[#f1f8fe]" style={{ height }}>
              {d.back && <div className="absolute inset-x-[18%] bottom-0 rounded-t-[4px] bg-[#c5e4f9]" style={{ height: `${percent(d.back.value, top)}%` }} />}
              {d.value > 0 && (
                <div
                  className={`absolute bottom-0 rounded-t-[4px] ${tall ? 'inset-x-[8%] border-t-[3px] border-[#1d8fe1] bg-[#f1f1f5] group-hover:bg-[#dcedfb]' : 'inset-x-[18%] bg-[#1d8fe1]'}`}
                  style={{ height: `max(${percent(d.value, top)}%, 4px)` }}
                />
              )}
            </div>
            <span aria-hidden className="mt-1.5 block h-4 whitespace-nowrap text-[10.5px] text-slate-500">
              {i % every === 0 ? d.label : ''}
            </span>
            <span
              className={`pointer-events-none absolute top-1 z-10 hidden whitespace-nowrap rounded-lg border border-slate-200 bg-white px-3 py-2 text-[12px] text-slate-700 shadow-lg group-hover:block group-focus-visible:block ${i > data.length / 2 ? 'right-1/2' : 'left-1/2'}`}
            >
              <b className="block text-slate-900">{d.label}</b>
              {d.name}: <b>{format(d.value)}</b>
              {d.back && (
                <span className="block">
                  {d.back.name}: <b>{format(d.back.value)}</b>
                </span>
              )}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Thanh ngang có vân, mỗi dòng một nhóm. */
export function StripedRows({ rows }: { rows: [string, number][] }) {
  const largest = Math.max(1, ...rows.map((r) => r[1]));
  return (
    <ul className="mt-4 space-y-3.5">
      {rows.map(([label, n]) => (
        <li key={label} className="grid grid-cols-[104px_minmax(0,1fr)_32px] items-center gap-2 text-[12px] text-slate-700">
          <span className="truncate">{label}</span>
          <span className="h-3">
            <span className="block h-3 rounded-[4px] bg-[repeating-linear-gradient(115deg,#a893ee_0_6px,#9a82ea_6px_12px)]" style={{ width: `${(n / largest) * 100}%` }} />
          </span>
          <b className="text-right text-slate-900">{n}</b>
        </li>
      ))}
    </ul>
  );
}

/** Danh sách xếp hạng kèm tỉ lệ trên tổng. */
export function Ranking({ rows, total, empty }: { rows: [string, number][]; total: number; empty: string }) {
  if (!rows.length) return <p className="py-6 text-center text-[12.5px] text-slate-500">{empty}</p>;
  return (
    <ol className="space-y-3">
      {rows.map(([label, n], i) => (
        <li key={label} className="flex items-center gap-3 text-[12.5px] text-slate-700">
          <span className="w-3 text-slate-500">{i + 1}</span>
          <span className="truncate">{label}</span>
          <b className="ml-auto text-slate-900">{Math.round(percent(n, total))}%</b>
        </li>
      ))}
    </ol>
  );
}

/** Lịch một tuần. `marked` là các ngày (yyyy-mm-dd) có việc, được chấm một dấu. */
export function WeekPicker({ picked, onPick, today, marked }: { picked: number; onPick: (t: number) => void; today: number; marked: Set<string> }) {
  const start = picked - new Date(picked).getDay() * DAY;
  const days = Array.from({ length: 7 }, (_, i) => start + i * DAY);
  const arrow = 'rounded-lg p-1.5 text-slate-500 hover:bg-[#f4f4f6] hover:text-slate-900';
  return (
    <>
      <div className="mt-3 flex items-center justify-between">
        <button type="button" aria-label="Tuần trước" className={arrow} onClick={() => onPick(picked - 7 * DAY)}>
          <ChevronLeft className="h-4 w-4" />
        </button>
        <b className="text-[14px] text-slate-900">
          Tháng {new Date(picked).getMonth() + 1}/{new Date(picked).getFullYear()}
        </b>
        <button type="button" aria-label="Tuần sau" className={arrow} onClick={() => onPick(picked + 7 * DAY)}>
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
      <div className="mt-2 grid grid-cols-7 text-center">
        {['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'].map((name, i) => {
          const key = dayKey(days[i]);
          const on = key === dayKey(picked);
          return (
            <button
              key={name}
              type="button"
              aria-pressed={on}
              aria-label={`Ngày ${new Date(days[i]).toLocaleDateString('vi-VN')}`}
              onClick={() => onPick(days[i])}
              className="flex flex-col items-center gap-2 py-1"
            >
              <span className="text-[11px] text-slate-500">{name}</span>
              <span
                className={`flex h-8 w-8 items-center justify-center rounded-full text-[12.5px] ${on ? 'bg-[#1d8fe1] font-bold text-white' : key === dayKey(today) ? 'font-bold text-[#1d8fe1]' : 'text-slate-800 hover:bg-[#f4f4f6]'}`}
              >
                {new Date(days[i]).getDate()}
              </span>
              <span className={`h-1 w-1 rounded-full ${marked.has(key) ? 'bg-[#1d8fe1]' : 'bg-transparent'}`} />
            </button>
          );
        })}
      </div>
    </>
  );
}

export function Table({ head, rows, foot, numeric = [] }: { head: string[]; rows: ReactNode[][]; foot?: ReactNode[]; numeric?: number[] }) {
  const align = (i: number) => (numeric.includes(i) ? 'text-right tabular-nums' : 'text-left');
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-sm text-slate-700">
        <thead>
          <tr className="bg-[var(--thead,#f6f6f8)]">
            {head.map((h, i) => (
              <th key={i} className={`whitespace-nowrap border-b border-[var(--line,#ececf0)] px-3 py-2.5 text-sm font-medium text-slate-600 ${align(i)}`}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="hover:bg-[#f6fbff]">
              {row.map((cell, j) => (
                <td key={j} className={`border-b border-[color:var(--ad-accent,#f1f5f9)] px-3 py-2.5 align-top ${align(j)}`}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
          {!rows.length && (
            <tr>
              <td colSpan={head.length} className="px-3 py-6 text-center text-slate-500">
                Chưa có dữ liệu.
              </td>
            </tr>
          )}
          {foot && rows.length > 0 && (
            <tr className="bg-[var(--thead,#f6f6f8)] font-bold text-slate-900">
              {foot.map((cell, j) => (
                <td key={j} className={`px-2.5 py-2 ${align(j)}`}>
                  {cell}
                </td>
              ))}
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

/** Đọc dữ liệu từ `path`; `act` chạy một thao tác sửa rồi tải lại, báo lỗi nếu máy chủ từ chối. `at` là lúc tải xong. */
/** path = null: không gọi máy chủ (người dùng không có quyền xem mục này) */
export function useRows<T>(path: string | null) {
  const [state, setState] = useState<{ data: T | null; at: Date | null }>({ data: null, at: null });
  const [error, setError] = useState<string | null>(null);
  const reload = useCallback(
    async (stale: () => boolean = () => false) => {
      if (path === null) return;
      const data = await api<T>(path);
      if (stale()) return;
      setState({ data, at: new Date() });
      setError(null);
    },
    [path],
  );
  useEffect(() => {
    // đổi bộ lọc nhanh thì bỏ qua kết quả của lần hỏi cũ
    let old = false;
    void reload(() => old).catch((e: Error) => setError(e.message));
    return () => {
      old = true;
    };
  }, [reload]);
  const act = async (run: () => Promise<unknown>) => {
    try {
      await run();
      await reload();
      return true;
    } catch (e) {
      setError((e as Error).message);
      return false;
    }
  };
  const refresh = useCallback(() => void reload().catch((e: Error) => setError(e.message)), [reload]);
  return { ...state, error, act, refresh };
}

export function State({ data, error, children }: { data: unknown; error: string | null; children: ReactNode }) {
  return (
    <>
      {error && (
        <p role="alert" className="my-3 rounded-lg bg-red-50 p-3 text-[14px] text-red-700">
          {error}
        </p>
      )}
      {data === null ? !error && <p className="py-6 text-slate-600">Đang tải...</p> : children}
    </>
  );
}
