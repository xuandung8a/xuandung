import { useEffect, useMemo, useRef, useState } from 'react';
import { CalendarClock, CircleCheck, Images, LayoutDashboard, LayoutGrid, Lock, PencilLine, Rows3, ShieldCheck, TrendingUp } from 'lucide-react';
import { Shell, ShortcutLink } from '../features/dashboard/Shell';
import { Bars, DAY, dayKey, field, num, percent, Ranking, State, useRows, WeekPicker } from '../features/dashboard/ui';
import { Box } from '../features/dashboard/AdminShell';
import { Donut, Kpi, Trend } from '../features/dashboard/Overview';
import { useDateRange } from '../features/admin/DateRange';
import { Pager } from '../features/admin/list';
import { Stat } from '../features/admin/PaymentsPage';
import { PhotoEditor } from '../features/staff/PhotoEditor';
import { fileUrl, type PhotoRow } from '../features/staff/store';
import { canDo, type User } from '../lib/backend';
import { RoleGate } from './RoleGate';

const thumb = (p: PhotoRow) => `${fileUrl(p.id, p.edited_at ? 'edited' : 'result')}?v=${p.edited_at ?? ''}`;
const shortDay = (key: string) => `${key.slice(8)}/${key.slice(5, 7)}`;
const FIX_REASON: Record<string, string> = {
  blurry: 'Ảnh mờ',
  lighting: 'Ánh sáng chưa đạt',
  background: 'Nền chưa sạch',
  edges: 'Viền tóc, vai bị lỗi',
  face: 'Khuôn mặt chưa đạt',
  size: 'Sai kích thước hoặc tỉ lệ',
  other: 'Lý do khác',
  customer: 'Khách yêu cầu sửa',
};
const why = (p: PhotoRow) => [p.fix_reason && FIX_REASON[p.fix_reason], p.fix_note].filter(Boolean).join(' · ');
const METRICS = { received: 'Ảnh nhận', expiring: 'Ảnh hết hạn lưu' };

/** Đếm theo nhóm, nhóm nhiều đứng trước. */
function countBy(list: PhotoRow[], key: (p: PhotoRow) => string): [string, number][] {
  const counts = list.reduce((m, p) => m.set(key(p), (m.get(key(p)) ?? 0) + 1), new Map<string, number>());
  return [...counts].sort((a, b) => b[1] - a[1]);
}

function Overview({ list, open, onAll }: { list: PhotoRow[]; open: (p: PhotoRow) => void; onAll: () => void }) {
  const [metric, setMetric] = useState<keyof typeof METRICS>('received');
  const [days, setDays] = useState<number>(14);
  const [group, setGroup] = useState<'state' | 'size'>('state');
  const [today] = useState(() => Date.now());
  const [picked, setPicked] = useState(today);

  const shown = list;
  const edited = shown.filter((p) => keyOf(p) === 'edited').length;
  const waiting = shown.length - edited;
  const soon = shown.filter((p) => Date.parse(p.expires_at) >= today && Date.parse(p.expires_at) < today + 7 * DAY).length;
  const receivedToday = shown.filter((p) => dayKey(p.created_at) === dayKey(today)).length;
  // ảnh nhận: các ngày đã qua; ảnh hết hạn: các ngày sắp tới
  const range = Array.from({ length: days }, (_, i) => dayKey(today + (metric === 'received' ? i - days + 1 : i) * DAY));
  const perDay = range.map((d) => shown.filter((p) => dayKey(metric === 'received' ? p.created_at : p.expires_at) === d).length);
  const week = Array.from({ length: 7 }, (_, i) => dayKey(today + (i - 6) * DAY));
  const ofDay = shown.filter((p) => dayKey(p.created_at) === dayKey(picked));
  const overdue = shown.filter((p) => Date.parse(p.expires_at) < today).length;
  const spark = (rows: PhotoRow[], at: (p: PhotoRow) => string | null | undefined, first = -13) =>
    Array.from({ length: 14 }, (_, i) => rows.filter((p) => at(p) && dayKey(at(p)!) === dayKey(today + (first + i) * DAY)).length);
  const BLUES = ['#1d9bf0', '#4dbdf5', '#a9dcf8', '#1668a8', '#cbd5e1'];
  const parts: [string, number][] =
    group === 'state'
      ? [
          ['Đã sửa', edited],
          ['Chưa sửa', waiting],
        ]
      : countBy(shown, (p) => p.size_label).slice(0, 5);

  return (
    <div className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2 min-[1500px]:grid-cols-4">
        <Kpi icon={Images} tone="blue" title="Tổng số ảnh" value={num(shown.length)} note={`${receivedToday} ảnh nhận hôm nay`} values={spark(shown, (p) => p.created_at)} />
        <Kpi
          icon={PencilLine}
          tone="amber"
          title="Chưa sửa"
          value={num(waiting)}
          note={`${Math.round(percent(waiting, shown.length))}% tổng số ảnh`}
          values={spark(
            shown.filter((p) => keyOf(p) !== 'edited'),
            (p) => p.created_at,
          )}
        />
        <Kpi icon={CircleCheck} tone="teal" title="Đã sửa" value={num(edited)} note={`${Math.round(percent(edited, shown.length))}% tổng số ảnh`} values={spark(shown, (p) => p.edited_at)} />
        <Kpi icon={CalendarClock} tone="rose" title="Sắp hết hạn" value={num(soon)} note="trong 7 ngày tới" values={spark(shown, (p) => p.expires_at, 0)} />
      </div>

      <div className="grid gap-4 xl:grid-cols-12">
        <Box
          className="xl:col-span-8"
          icon={TrendingUp}
          title="Theo thời gian"
          extra={
            <>
              <select aria-label="Chỉ số của biểu đồ" className={`${field} !w-auto`} value={metric} onChange={(e) => setMetric(e.target.value as keyof typeof METRICS)}>
                {Object.entries(METRICS).map(([v, label]) => (
                  <option key={v} value={v}>
                    {label}
                  </option>
                ))}
              </select>
              <select aria-label="Số ngày" className={`${field} !w-auto`} value={days} onChange={(e) => setDays(Number(e.target.value))}>
                {[7, 14, 30].map((n) => (
                  <option key={n} value={n}>
                    {n} ngày
                  </option>
                ))}
              </select>
            </>
          }
        >
          <p className="mb-2 text-center text-3xl font-bold tracking-tight text-[#1d8fe1]">{num(perDay.reduce((a, b) => a + b, 0))} ảnh</p>
          <Trend labels={range.map(shortDay)} now={perDay} format={num} name={METRICS[metric]} />
        </Box>

        <Box
          className="xl:col-span-4"
          title="Quản lý ảnh"
          extra={
            <select aria-label="Cách chia ảnh" className={`${field} !w-auto`} value={group} onChange={(e) => setGroup(e.target.value as 'state' | 'size')}>
              <option value="state">Trạng thái</option>
              <option value="size">Khổ ảnh</option>
            </select>
          }
        >
          <Donut center={num(shown.length) + ' ảnh'} parts={parts.map(([label, value], i) => ({ label, value, color: BLUES[i] }))} />
          {group === 'state' && (
            <p className="mt-3 text-center text-[12.5px] text-slate-500">
              Quá hạn lưu: <b className="text-slate-900">{num(overdue)}</b>
            </p>
          )}
        </Box>
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Box title="Lịch nhận ảnh">
          <div className="flex h-full flex-col">
            <WeekPicker picked={picked} onPick={setPicked} today={today} marked={new Set(shown.map((p) => dayKey(p.created_at)))} />
            <ul className="mt-2 max-h-[190px] space-y-2 overflow-y-auto">
              {ofDay.map((p) => (
                <li key={p.id}>
                  <button type="button" onClick={() => open(p)} className="flex w-full items-center gap-3 rounded-md border border-[#e2e8f0] p-2 text-left hover:bg-[#eaf5fd]">
                    <img src={thumb(p)} alt="" className="h-12 w-9 rounded object-cover" loading="lazy" />
                    <span className="min-w-0 flex-1">
                      <b className="block truncate text-[12.5px] text-slate-900">{p.order_code}</b>
                      <span className="block truncate text-[11.5px] text-slate-500">{p.doc_name}</span>
                    </span>
                    <span className={`shrink-0 rounded px-2 py-1 text-[11px] font-semibold ${keyOf(p) === 'edited' ? 'bg-emerald-50 text-emerald-800' : 'bg-amber-50 text-amber-800'}`}>
                      {stateOf(p)[0]}
                    </span>
                  </button>
                </li>
              ))}
              {!ofDay.length && <li className="rounded-md bg-[#f6f8fa] p-4 text-center text-[12.5px] text-slate-500">Ngày này không nhận ảnh nào.</li>}
            </ul>
            <button type="button" onClick={onAll} className="mt-auto self-end pt-3 text-[12.5px] font-semibold text-[#1d8fe1] hover:underline">
              Xem tất cả ảnh →
            </button>
          </div>
        </Box>
        <Box title="Loại ảnh nhận nhiều">
          <Ranking rows={countBy(shown, (p) => p.doc_name).slice(0, 5)} total={shown.length} empty="Chưa có ảnh nào." />
        </Box>
        <Box title="Tiến độ sửa">
          <p className="text-center text-3xl font-bold tracking-tight text-[#1d8fe1]">
            {Math.round(percent(edited, shown.length))}% <span className="text-[12px] font-normal text-slate-500">ảnh đã sửa</span>
          </p>
          <p className="mb-2 mt-2 flex justify-center gap-4 text-[11.5px] text-slate-600">
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-[#c5e4f9]" /> Nhận trong ngày
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-[#1d8fe1]" /> Trong đó đã sửa
            </span>
          </p>
          <Bars
            height={140}
            data={week.map((d) => {
              const ofThatDay = shown.filter((p) => dayKey(p.created_at) === d);
              return { label: shortDay(d), name: 'Đã sửa', value: ofThatDay.filter((p) => keyOf(p) === 'edited').length, back: { name: 'Nhận', value: ofThatDay.length } };
            })}
          />
        </Box>
      </div>
      {list.length === 500 && <p className="text-[11.5px] text-slate-500">Số liệu tính trên 500 ảnh mới nhất.</p>}
    </div>
  );
}

// Chưa sửa: bên duyệt báo cần chỉnh lần đầu. Chỉnh sửa lại: đã sửa rồi hoặc khách yêu cầu mà vẫn bị trả về.
const STATES = { new: ['Chưa sửa', 'bg-blue-700'], edited: ['Đã sửa', 'bg-emerald-700'], fix: ['Chỉnh sửa lại', 'bg-amber-600'] } as const;
const keyOf = (p: PhotoRow): keyof typeof STATES => (!p.needs_fix ? 'edited' : p.edited_at || p.fix_reason === 'customer' ? 'fix' : 'new');
const stateOf = (p: PhotoRow) => STATES[keyOf(p)];
const Badge = ({ photo }: { photo: PhotoRow }) => (
  <span className={`inline-flex whitespace-nowrap rounded px-2 py-1 text-[11px] font-bold uppercase leading-none tracking-wide text-white ${stateOf(photo)[1]}`}>{stateOf(photo)[0]}</span>
);
const SIZE = 10;

/** Cùng kiểu bảng với Thư viện ảnh của trang quản trị. */
function Photos({ list, open }: { list: PhotoRow[]; open: (p: PhotoRow) => void }) {
  const [filter, setFilter] = useState(() => ({ state: '', code: '' }));
  const [view, setView] = useState<'table' | 'grid'>('table');
  const { range, picker } = useDateRange();
  const [page, setPage] = useState(1);
  const set = (key: keyof typeof filter) => (e: { target: { value: string } }) => {
    setFilter({ ...filter, [key]: e.target.value });
    setPage(1);
  };
  const shown = list.filter((p) => {
    const day = dayKey(p.created_at);
    return (
      (!range.from || day >= range.from) &&
      (!range.to || day <= range.to) &&
      (!filter.state || keyOf(p) === filter.state) &&
      (p.order_code ?? '').toLowerCase().includes(filter.code.trim().toLowerCase())
    );
  });
  // lưu xong một ảnh có thể làm số trang ít đi
  const current = Math.min(page, Math.max(1, Math.ceil(shown.length / SIZE)));
  const rows = shown.slice((current - 1) * SIZE, current * SIZE);
  const input = 'h-9 rounded border border-[color:var(--ad-border)] bg-white px-2 text-sm outline-none focus:border-[color:var(--ad-primary)]';
  const cell = 'border border-[color:var(--ad-border)] px-3 py-2.5 text-center align-middle';
  const seg = (on: boolean) => `inline-flex h-8 w-8 items-center justify-center ${on ? 'bg-[var(--ad-accent)] text-[color:var(--ad-fg)]' : 'bg-white text-[color:var(--ad-muted)] hover:bg-[var(--ad-hover)]'}`;

  return (
    <>
      {picker}
      <div className="mb-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Stat title="Tổng số ảnh" value={num(list.length)} color="#5969ff" />
        <Stat title="Chưa sửa" value={num(list.filter((p) => keyOf(p) === 'new').length)} color="#25d5f2" />
        <Stat title="Đã sửa" value={num(list.filter((p) => keyOf(p) === 'edited').length)} color="#ffc750" />
        <Stat title="Chỉnh sửa lại" value={num(list.filter((p) => keyOf(p) === 'fix').length)} color="#ff407b" />
      </div>
      <section className="border-t-[3px] border-[color:var(--ad-primary)] bg-white shadow-sm">
        <div className="flex flex-wrap items-center gap-2 border-b border-[color:var(--ad-border)] px-4 py-3 text-sm text-[color:var(--ad-muted)]">
          <select aria-label="Trạng thái" className={`${input} w-32`} value={filter.state} onChange={set('state')}>
            <option value="">Tất cả</option>
            <option value="new">Chưa sửa</option>
            <option value="edited">Đã sửa</option>
            <option value="fix">Chỉnh sửa lại</option>
          </select>
          <input className={`${input} ml-auto w-36 !px-3`} placeholder="Tìm mã đơn" aria-label="Tìm mã đơn" value={filter.code} onChange={set('code')} />
          <div role="group" aria-label="Kiểu hiển thị" className="inline-flex overflow-hidden rounded border border-[color:var(--ad-border)]">
            <button type="button" aria-pressed={view === 'table'} aria-label="Dạng bảng" onClick={() => setView('table')} className={seg(view === 'table')}>
              <Rows3 className="h-4 w-4" />
            </button>
            <button type="button" aria-pressed={view === 'grid'} aria-label="Dạng lưới" onClick={() => setView('grid')} className={`${seg(view === 'grid')} border-l border-[color:var(--ad-border)]`}>
              <LayoutGrid className="h-4 w-4" />
            </button>
          </div>
        </div>
        <div className="p-4">
          {!rows.length ? (
            <p className="rounded-lg border border-dashed border-[color:var(--ad-border)] py-12 text-center text-sm text-[color:var(--ad-muted)]">
              {list.length ? 'Không có ảnh khớp bộ lọc.' : 'Chưa có ảnh nào cần sửa. Ảnh hiện ở đây khi bên kiểm duyệt báo cần chỉnh lại.'}
            </p>
          ) : view === 'grid' ? (
            <ul className="grid grid-cols-[repeat(auto-fill,minmax(170px,200px))] gap-4">
              {rows.map((p) => (
                <li key={p.id}>
                  <button type="button" onClick={() => open(p)} className="w-full overflow-hidden rounded-xl border border-[color:var(--ad-border)] bg-white text-left transition hover:border-[color:var(--ad-primary)] hover:shadow-md">
                    <span className="relative block bg-[var(--ad-accent)]">
                      <img src={thumb(p)} alt={`Ảnh đơn ${p.order_code}`} className="aspect-[3/4] w-full object-contain" loading="lazy" />
                      <span className="absolute left-2 top-2">
                        <Badge photo={p} />
                      </span>
                    </span>
                    <span className="block p-3">
                      <span className="block truncate text-[13px] font-semibold">{p.order_code ?? '–'}</span>
                      <span className="block truncate text-xs text-[color:var(--ad-muted)]">
                        {p.doc_name} · {p.size_label}
                      </span>
                      {p.needs_fix && (
                        <span className="mt-1 block truncate text-[11px] font-medium text-amber-800" title={why(p)}>
                          {why(p)}
                        </span>
                      )}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[820px] table-fixed border-collapse text-[13px]">
                <colgroup>
                  {['6%', '9%', '23%', '19%', '13%', '15%', '15%'].map((width, k) => (
                    <col key={k} style={{ width }} />
                  ))}
                </colgroup>
                <thead className="bg-emerald-600 text-white">
                  <tr>
                    {['STT', 'Hình ảnh', 'Loại ảnh', 'Mã đơn', 'Tải lên', 'Trạng thái', 'Tác vụ'].map((h) => (
                      <th key={h} className="h-11 border border-white/25 px-2 text-center text-xs font-semibold uppercase">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {rows.map((p, n) => (
                    <tr key={p.id} className="transition-colors even:bg-[var(--ad-hover)] hover:bg-sky-50">
                      <td className={cell}>
                        <span className="inline-block min-w-9 rounded-sm border border-[color:var(--ad-border)] bg-[var(--ad-accent)] px-2 py-1 font-semibold tabular-nums">{(current - 1) * SIZE + n + 1}</span>
                      </td>
                      <td className={cell}>
                        <button type="button" aria-label={`Mở ảnh đơn ${p.order_code}`} onClick={() => open(p)} className="inline-block">
                          <img src={thumb(p)} alt="" className="h-14 w-11 rounded bg-[var(--ad-accent)] object-cover" loading="lazy" />
                        </button>
                      </td>
                      <td className={cell}>
                        <span className="block truncate font-semibold text-[color:var(--ad-primary)]" title={p.doc_name}>
                          {p.doc_name}
                        </span>
                        <span className="block text-xs text-[color:var(--ad-muted)]">{p.size_label}</span>
                      </td>
                      <td className={`${cell} truncate font-medium`} title={p.order_code ?? undefined}>
                        {p.order_code ?? '–'}
                      </td>
                      <td className={`${cell} tabular-nums`}>{new Date(p.created_at).toLocaleDateString('vi-VN')}</td>
                      <td className={cell}>
                        <Badge photo={p} />
                        {p.needs_fix && (
                          <span className="mt-1 block truncate text-[11px] font-medium text-amber-800" title={why(p)}>
                            {why(p)}
                          </span>
                        )}
                      </td>
                      <td className={cell}>
                        {keyOf(p) === 'edited' ? (
                          <span title="Đã sửa xong. Mở lại khi bên kiểm duyệt báo cần chỉnh." className="inline-flex h-7 items-center gap-1 rounded border border-[color:var(--ad-border)] bg-[var(--ad-accent)] px-3 text-xs font-semibold text-[color:var(--ad-muted)]">
                            <Lock className="h-3.5 w-3.5" aria-hidden /> Đã khóa
                          </span>
                        ) : (
                        <button type="button" onClick={() => open(p)} className="inline-flex h-7 items-center gap-1 rounded bg-[var(--ad-primary)] px-3 text-xs font-semibold text-white hover:brightness-95">
                          <PencilLine className="h-3.5 w-3.5" aria-hidden /> Sửa ảnh
                        </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {shown.length > 0 && <Pager page={current} total={shown.length} onPage={setPage} size={SIZE} />}
        </div>
      </section>
    </>
  );
}

type Tab = 'Tổng quan' | 'Sửa ảnh';
const NAV = [
  ['Tổng quan', LayoutDashboard],
  ['Sửa ảnh', Images],
] as const;

function Workspace({ user }: { user: User }) {
  const { data: all, error, refresh } = useRows<PhotoRow[]>('/photos');
  // trang này chỉ làm việc với ảnh bên kiểm duyệt báo cần chỉnh, và ảnh đã sửa xong
  const list = all && all.filter((p) => p.needs_fix || p.edited_at);
  const [tab, setTab] = useState<Tab>('Tổng quan');
  const [editing, setEditing] = useState<PhotoRow | null>(null);

  const openPhoto = (p: PhotoRow) => {
    if (keyOf(p) !== 'edited') setEditing(p);
  };

  const goTo = (t: Tab) => {
    if (editing) refresh();
    setEditing(null);
    setTab(t);
  };

  return (
    <Shell<Tab>
      nav={NAV}
      tab={tab}
      onTab={goTo}
      email={user.email}
      counts={{ 'Sửa ảnh': list?.filter((p) => keyOf(p) !== 'edited').length ?? 0 }}
      shortcuts={
        canDo(user, 'quality.view') && (
          <ShortcutLink to="/admin" icon={ShieldCheck}>
            {user.role === 'admin' || user.role === 'super_admin' ? 'Quản trị' : 'Kiểm duyệt ảnh'}
          </ShortcutLink>
        )
      }
    >
      {editing ? (
        <>
          {editing.needs_fix && <p className="mb-3 rounded border border-amber-200 bg-amber-50 px-3 py-2 text-[13px] font-medium text-amber-800">Cần chỉnh: {why(editing)}. Lưu xong ảnh quay lại hàng chờ duyệt.</p>}
          <PhotoEditor photo={editing} onClose={() => goTo(tab)} />
        </>
      ) : (
        <State data={list} error={error}>
          {list && (tab === 'Tổng quan' ? <Overview list={list} open={openPhoto} onAll={() => goTo('Sửa ảnh')} /> : <Photos list={list} open={openPhoto} />)}
        </State>
      )}
    </Shell>
  );
}

export function StaffPage() {
  return (
    <RoleGate allow={['staff', 'admin', 'super_admin']} title="Nhân viên">
      {(user) => <Workspace user={user} />}
    </RoleGate>
  );
}
