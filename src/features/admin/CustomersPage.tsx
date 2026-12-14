/** Quản lý khách hàng: danh sách phân trang, tìm theo tên, email, mã; trang chi tiết có đơn, ảnh, hoạt động; khóa và mở khóa. */
import { useEffect, useState } from 'react';
import { Eye, X } from 'lucide-react';
import { useCan } from './useCan';
import { api } from '../../lib/backend';
import { money } from '../dashboard/ui';
import { ListState, Pager, useDebounced, useServerList } from './list';
import { CUSTOMER_CARDS, OrderStats } from './OrderStats';
import { useDateRange } from './DateRange';
import { StatusBadge } from './OrdersPage';
import { toast } from './toast';

interface Customer {
  id: string;
  email: string;
  full_name: string | null;
  locked: boolean;
  created_at: string;
  orders: number;
  spent: number;
  photos: number;
}
interface Detail {
  user: {
    id: string;
    email: string;
    full_name: string | null;
    locked: boolean;
    created_at: string;
  };
  orders: {
    code: string;
    doc_name: string;
    size_label: string;
    plan: string;
    qty: number;
    total: number;
    delivery: string;
    status: string;
    created_at: string;
  }[];
  photos: {
    id: string;
    order_code: string | null;
    doc_name: string;
    size_label: string;
    created_at: string;
    expires_at: string;
    edited_at: string | null;
  }[];
  activity: { action: string; target: string; created_at: string }[];
}

const TABS = { orders: 'Đơn hàng', photos: 'Ảnh', activity: 'Hoạt động' } as const;
type Tab = keyof typeof TABS;
const when = (s: string) => new Date(s).toLocaleString('vi-VN');
const day = (s: string) => new Date(s).toLocaleDateString('vi-VN');
const LockBadge = ({ locked }: { locked: boolean }) => (
  <span className={`inline-flex whitespace-nowrap rounded px-2 py-1 text-[11px] font-bold uppercase leading-none tracking-wide text-white ${locked ? 'bg-red-700' : 'bg-emerald-700'}`}>
    {locked ? 'Đã khóa' : 'Hoạt động'}
  </span>
);

export function CustomersPage() {
  const [selected, setSelected] = useState<string | null>(null);
  const [q, setQ] = useState('');
  const [locked, setLocked] = useState('');
  const search = useDebounced(q.trim());
  const { range, stats, picker } = useDateRange();
  const filters = { q: search, locked, ...range };
  const { data, error, loading, page, setPage, reload } = useServerList<Customer>('/admin/customers', filters, 7);

  const line = 'border-[color:var(--ad-border,#e2e8f0)]';
  const cell = `border ${line} px-3 py-2.5 text-center align-middle`;
  return (
    <>
      <OrderStats {...stats} cards={CUSTOMER_CARDS} />
      {picker}
      <section className="border-t-[3px] border-[color:var(--ad-primary,#1d8fe1)] bg-white shadow-sm">
        <div className={`flex flex-wrap items-center gap-2 border-b ${line} px-4 py-3`}>
          <select
            aria-label="Lọc trạng thái tài khoản"
            value={locked}
            onChange={(e) => setLocked(e.target.value)}
            className="h-9 w-48 rounded border border-[color:var(--ad-border,#e2e8f0)] bg-white px-2 text-sm outline-none focus:border-[color:var(--ad-primary,#1d8fe1)]"
          >
            {[
              ['', 'Tất cả'],
              ['0', 'Hoạt động'],
              ['1', 'Đã khóa'],
            ].map(([v, label]) => (
              <option key={v} value={v}>
                {label}
              </option>
            ))}
          </select>
          <input
            aria-label="Tìm khách hàng"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Nhập tên, email hoặc ID"
            className={`ml-auto h-9 w-60 rounded border ${line} bg-white px-3 text-sm outline-none focus:border-[color:var(--ad-primary,#1d8fe1)]`}
          />
        </div>
        <div className="p-4">
          <ListState loading={loading} error={error} data={data} empty="Chưa có khách hàng nào khớp.">
            {(list) => (
              <>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[860px] table-fixed border-collapse text-[13px]">
                    <colgroup>
                      {['6%', '29%', '13%', '8%', '12%', '9%', '13%', '10%'].map((width, i) => (
                        <col key={i} style={{ width }} />
                      ))}
                    </colgroup>
                    <thead className="bg-[var(--ad-primary,#1d8fe1)] text-white">
                      <tr>
                        {['STT', 'Khách hàng', 'Đăng ký', 'Đơn', 'Đã chi', 'Ảnh lưu', 'Trạng thái', 'Tác vụ'].map((h) => (
                          <th
                            key={h}
                            title={h === 'Đã chi' ? 'Chỉ tính đơn đã nhận tiền' : h === 'Ảnh lưu' ? 'Ảnh khách đồng ý để PixaID lưu' : undefined}
                            className="h-11 border border-white/25 px-2 text-center text-xs font-semibold uppercase"
                          >
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {list.items.map((c, n) => (
                        <tr key={c.id} className="transition-colors even:bg-[var(--ad-hover,#f8fafc)] hover:bg-sky-50">
                          <td className={cell}>
                            <span className={`inline-block min-w-9 rounded-sm border ${line} bg-[var(--ad-accent,#f1f5f9)] px-2 py-1 font-semibold tabular-nums`}>{(page - 1) * 7 + n + 1}</span>
                          </td>
                          <td className={cell}>
                            <span className="block truncate font-semibold text-[color:var(--ad-primary,#1d8fe1)]">{c.full_name || c.email.split('@')[0]}</span>
                            <span className="block truncate text-xs text-[color:var(--ad-muted,#64748b)]">{c.email}</span>
                          </td>
                          <td className={`${cell} tabular-nums`}>{day(c.created_at)}</td>
                          <td className={`${cell} tabular-nums`}>{c.orders}</td>
                          <td className={`${cell} whitespace-nowrap font-bold tabular-nums`}>{money(c.spent)}</td>
                          <td className={`${cell} tabular-nums`}>{c.photos}</td>
                          <td className={cell}>
                            <LockBadge locked={c.locked} />
                          </td>
                          <td className={cell}>
                            <button
                              type="button"
                              aria-haspopup="dialog"
                              aria-label={`Chi tiết khách ${c.email}`}
                              onClick={() => setSelected(c.id)}
                              className="inline-flex h-7 items-center gap-1 rounded bg-[var(--ad-primary,#1d8fe1)] px-2.5 text-xs font-semibold text-white hover:brightness-95"
                            >
                              <Eye className="h-3.5 w-3.5" aria-hidden /> Xem
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <Pager page={page} total={list.total} onPage={setPage} size={7} />
              </>
            )}
          </ListState>
        </div>
      </section>
      {selected && (
        <dialog
          ref={(el) => {
            if (el && !el.open) el.showModal();
          }}
          onClose={() => {
            setSelected(null);
            reload();
          }}
          onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
          aria-label="Chi tiết khách hàng"
          className="m-auto max-h-[85vh] w-[min(34rem,calc(100vw-2rem))] overflow-hidden rounded-md bg-[var(--ad-card,#fff)] p-0 text-[color:var(--ad-fg,#0f172a)] shadow-2xl backdrop:bg-slate-900/50"
        >
          <CustomerDetail id={selected} />
        </dialog>
      )}
    </>
  );
}

function CustomerDetail({ id }: { id: string }) {
  const [tab, setTab] = useState<Tab>('orders');
  const can = useCan();
  const [state, setState] = useState<{
    data: Detail | null;
    error: string | null;
  }>({ data: null, error: null });
  const [tick, setTick] = useState(0);
  useEffect(() => {
    let old = false;
    api<Detail>(`/admin/customers/${id}`)
      .then((data) => !old && setState({ data, error: null }))
      .catch((e: Error) => !old && setState({ data: null, error: e.message }));
    return () => {
      old = true;
    };
  }, [id, tick]);
  const { data, error } = state;

  const toggle = async () => {
    if (!data) return;
    const next = !data.user.locked;
    if (!confirm(next ? `Khóa tài khoản ${data.user.email}? Người này bị đăng xuất ngay.` : `Mở khóa tài khoản ${data.user.email}?`)) return;
    try {
      await api(`/admin/users/${id}`, 'PATCH', { locked: next });
      toast(next ? 'Đã khóa tài khoản.' : 'Đã mở khóa tài khoản.');
      setTick((t) => t + 1);
    } catch (e) {
      toast((e as Error).message, 'err');
    }
  };

  const close = (
    <button type="button" aria-label="Đóng" onClick={(e) => e.currentTarget.closest('dialog')?.close()} className="ml-auto flex h-7 w-7 shrink-0 items-center justify-center rounded hover:bg-black/10">
      <X className="h-4 w-4" aria-hidden />
    </button>
  );
  if (!data)
    return (
      <div className="flex items-center gap-3 p-5 text-sm">
        <p role={error ? 'alert' : undefined} className={error ? 'text-red-700' : 'text-[color:var(--ad-muted,#64748b)]'}>
          {error ?? 'Đang tải...'}
        </p>
        {close}
      </div>
    );

  const { user } = data;
  const spent = data.orders.filter((o) => o.status === 'paid' || o.status === 'done').reduce((n, o) => n + o.total, 0);
  // mỗi dòng: tiêu đề, dòng phụ, phần bên phải
  const lists: Record<Tab, { key: string; title: string; sub: string; right?: React.ReactNode }[]> = {
    orders: data.orders.map((o) => ({
      key: o.code,
      title: `${o.doc_name} · ${o.size_label}`,
      sub: `${o.code} · ${day(o.created_at)}`,
      right: (
        <>
          <b className="block tabular-nums">{money(o.total)}</b>
          <StatusBadge status={o.status} />
        </>
      ),
    })),
    photos: data.photos.map((p) => ({ key: p.id, title: `${p.doc_name} · ${p.size_label}`, sub: `Lưu ${day(p.created_at)} · hết hạn ${day(p.expires_at)}`, right: p.order_code ?? undefined })),
    activity: data.activity.map((a, i) => ({ key: String(i), title: a.action, sub: `${a.target} · ${when(a.created_at)}` })),
  };

  return (
    <>
      <div className="flex items-center gap-3 bg-[var(--ad-primary,#1d8fe1)] px-5 py-3 text-white">
        <span aria-hidden className="flex h-10 w-10 shrink-0 items-center justify-center rounded bg-white text-lg font-bold uppercase text-[color:var(--ad-primary,#1d8fe1)]">
          {(user.full_name || user.email)[0]}
        </span>
        <div className="min-w-0 leading-tight">
          <p className="flex items-center gap-2">
            <b className="truncate text-base font-bold">{user.full_name || user.email.split('@')[0]}</b>
            <LockBadge locked={user.locked} />
          </p>
          <p className="truncate text-sm text-white/85" title={`ID: ${user.id}`}>
            {user.email} · đăng ký {day(user.created_at)}
          </p>
        </div>
        {close}
      </div>
      <dl className="grid grid-cols-3 divide-x divide-[var(--ad-border,#e2e8f0)] border-b border-[color:var(--ad-border,#e2e8f0)] text-center">
        {[
          ['Đơn hàng', data.orders.length],
          ['Đã chi', money(spent)],
          ['Ảnh đang lưu', data.photos.length],
        ].map(([k, v]) => (
          <div key={k} className="py-3">
            <dd className="text-lg font-bold tabular-nums">{v}</dd>
            <dt className="text-xs text-[color:var(--ad-muted,#64748b)]">{k}</dt>
          </div>
        ))}
      </dl>
      <div role="group" aria-label="Nội dung xem" className="flex gap-5 border-b border-[color:var(--ad-border,#e2e8f0)] px-5">
        {(Object.keys(TABS) as Tab[]).map((t) => (
          <button
            key={t}
            type="button"
            aria-pressed={tab === t}
            onClick={() => setTab(t)}
            className={`-mb-px h-10 border-b-2 text-sm font-medium ${tab === t ? 'border-[color:var(--ad-primary,#1d8fe1)] text-[color:var(--ad-primary,#1d8fe1)]' : 'border-transparent text-[color:var(--ad-muted,#64748b)]'}`}
          >
            {TABS[t]}
          </button>
        ))}
      </div>
      <ul className="max-h-60 min-h-32 divide-y divide-[var(--ad-border,#e2e8f0)] overflow-y-auto px-5 text-sm">
        {lists[tab].map((r) => (
          <li key={r.key} className="flex items-center justify-between gap-3 py-2.5">
            <span className="min-w-0">
              <span className="block truncate font-medium">{r.title}</span>
              <span className="block truncate text-xs text-[color:var(--ad-muted,#64748b)]">{r.sub}</span>
            </span>
            {r.right && <span className="shrink-0 text-right">{r.right}</span>}
          </li>
        ))}
        {!lists[tab].length && <li className="py-10 text-center text-[color:var(--ad-muted,#64748b)]">Chưa có dữ liệu.</li>}
      </ul>
      <div className="flex justify-end border-t border-[color:var(--ad-border,#e2e8f0)] bg-[var(--ad-hover,#f8fafc)] px-5 py-3">
        <button
          type="button"
          disabled={!can('customers.update')}
          title={can('customers.update') ? undefined : 'Bạn không có quyền sửa khách hàng'}
          onClick={() => void toggle()}
          className={`h-8 rounded-md border bg-white px-3 text-sm font-medium disabled:opacity-40 ${user.locked ? 'border-[color:var(--ad-border,#e2e8f0)] hover:bg-[var(--ad-accent,#f1f5f9)]' : 'border-red-200 text-red-700 hover:bg-red-50'}`}
        >
          {user.locked ? 'Mở khóa' : 'Khóa tài khoản'}
        </button>
      </div>
    </>
  );
}
