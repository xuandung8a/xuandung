/** Quản lý đơn hàng: tìm, lọc, phân trang phía máy chủ, xem chi tiết, đổi trạng thái, hoàn tiền, xuất CSV. */
import { useState } from 'react';
import { Eye, X, Undo2 } from 'lucide-react';
import { OrderStats } from './OrderStats';
import { useDateRange } from './DateRange';
import { useCan } from './useCan';
import { api } from '../../lib/backend';
import { fileUrl } from '../staff/store';
import { money, num } from '../dashboard/ui';
import { ORDER_STATUS, StatusBadge } from './StatusBadge';
import type { OrderRow } from '../dashboard/Overview';

export { StatusBadge };
import { ListState, Pager, useDebounced, useServerList } from './list';
import { toast } from './toast';

export interface AdminOrder extends OrderRow {
  customer_email: string | null;
  customer_name: string | null;
  photos: number;
  photo_id: string | null;
  paid_at: string | null;
}

const SOLID = { pending: 'bg-amber-600', paid: 'bg-blue-700', done: 'bg-emerald-700', cancelled: 'bg-slate-500', refunded: 'bg-red-700' };
const line = 'border-[color:var(--ad-border,#e2e8f0)]';
const panel = 'border-t-[3px] border-[color:var(--ad-primary,#1d8fe1)] bg-white shadow-sm';
const badge = (status: AdminOrder['status']) => (
  <span className={`inline-flex whitespace-nowrap rounded px-2 py-1 text-[11px] font-bold uppercase leading-none tracking-wide text-white ${SOLID[status]}`}>{ORDER_STATUS[status]}</span>
);
const when = (s: string) => new Date(s).toLocaleString('vi-VN');
export function OrdersPage({ initialStatus, initialQuery = '' }: { initialStatus: string; initialQuery?: string }) {
  const [q, setQ] = useState(initialQuery);
  const [status, setStatus] = useState(initialStatus);
  const search = useDebounced(q.trim());
  const { range, stats, picker } = useDateRange();
  const filters = { q: search, status, ...range };
  const [busy, setBusy] = useState(false);
  // đổi trạng thái đơn thì số liệu cũng phải đọc lại
  const [version, setVersion] = useState(0);

  const setOrderStatus = async (o: AdminOrder, next: string, question: string) => {
    if (!confirm(question)) return;
    setBusy(true);
    try {
      await api(`/admin/orders/${o.code}`, 'PATCH', { status: next });
      toast(`Đã đổi đơn ${o.code} sang "${ORDER_STATUS[next as keyof typeof ORDER_STATUS]}".`);
      window.dispatchEvent(new Event('pixaid:changed'));
      setVersion((v) => v + 1);
    } catch (e) {
      toast((e as Error).message, 'err');
    }
    setBusy(false);
  };

  return (
    <>
      <OrderStats key={`s${version}`} {...stats} />
      {picker}

      <div className={`mb-4 flex flex-wrap items-center gap-2 bg-white px-4 py-3 shadow-sm`}>
        <select
          aria-label="Lọc trạng thái"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="h-9 w-48 rounded border border-[color:var(--ad-border,#e2e8f0)] bg-white px-2 text-sm outline-none focus:border-[color:var(--ad-primary,#1d8fe1)]"
        >
          {[['', 'Tất cả'], ...Object.entries(ORDER_STATUS)].map(([v, label]) => (
            <option key={v} value={v}>
              {label}
            </option>
          ))}
        </select>
        <input
          aria-label="Tìm đơn hàng"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Nhập mã đơn, khách, sản phẩm"
          className={`ml-auto h-9 w-64 rounded border ${line} bg-white px-3 text-sm outline-none focus:border-[color:var(--ad-primary,#1d8fe1)]`}
        />
      </div>

      <div className="space-y-4">
        <OrderList title="Đơn file số" filters={{ ...filters, delivery: 'digital' }} version={version} busy={busy} onStatus={setOrderStatus} />
        <OrderList title="Đơn in và giao" filters={{ ...filters, delivery: 'print' }} version={version} busy={busy} onStatus={setOrderStatus} />
      </div>
    </>
  );
}

/** Một bảng đơn theo hình thức nhận, phân trang riêng. */
function OrderList({
  title,
  filters,
  version,
  busy,
  onStatus,
}: {
  title: string;
  filters: Record<string, string>;
  version: number;
  busy: boolean;
  onStatus: (o: AdminOrder, next: string, question: string) => void;
}) {
  // version đổi thì đọc lại sau khi đơn vừa đổi trạng thái
  const { data, error, loading, page, setPage } = useServerList<AdminOrder>('/admin/orders', { ...filters, v: String(version) }, 5);
  const [open, setOpen] = useState<string | null>(null);
  return (
    <section className={panel}>
      <h2 className={`flex items-center gap-2 border-b ${line} px-4 py-3 text-sm font-bold uppercase`}>
        {title}
        {data && <span className="rounded-sm bg-[var(--ad-accent,#f1f5f9)] px-2 py-0.5 text-xs tabular-nums">{num(data.total)}</span>}
      </h2>
      <div className="p-4">
        <ListState loading={loading} error={error} data={data} empty="Chưa có đơn nào.">
          {(list) => (
            <>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[860px] table-fixed border-collapse text-[13px]">
                  {/* chia cột cố định để khoảng cách đều, không phụ thuộc độ dài chữ */}
                  <colgroup>
                    {['6%', '16%', '19%', '20%', '12%', '17%', '10%'].map((width, i) => (
                      <col key={i} style={{ width }} />
                    ))}
                  </colgroup>
                  <thead className="bg-[var(--ad-primary,#1d8fe1)] text-white">
                    <tr>
                      {['STT', 'Mã đơn', 'Khách hàng', 'Sản phẩm', 'Tổng tiền', 'Trạng thái', 'Tác vụ'].map((h) => (
                        <th key={h} className="h-11 border border-white/25 px-2 text-center text-xs font-semibold uppercase">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {list.items.map((o, n) => (
                      <OrderRowView
                        key={o.code}
                        index={(page - 1) * 5 + n + 1}
                        o={o}
                        expanded={open === o.code}
                        onToggle={() => setOpen(open === o.code ? null : o.code)}
                        busy={busy}
                        onStatus={onStatus}
                      />
                    ))}
                  </tbody>
                </table>
              </div>
              <Pager page={page} total={list.total} onPage={setPage} size={5} />
            </>
          )}
        </ListState>
      </div>
    </section>
  );
}

function OrderRowView({
  index,
  o,
  expanded,
  onToggle,
  busy,
  onStatus,
}: {
  index: number;
  o: AdminOrder;
  expanded: boolean;
  onToggle: () => void;
  busy: boolean;
  onStatus: (o: AdminOrder, next: string, question: string) => void;
}) {
  const cell = `border ${line} px-3 py-2.5 text-center align-middle`;
  const can = useCan();
  const canRefund = (o.status === 'paid' || o.status === 'done') && can('orders.refund');
  return (
    <>
      <tr className="transition-colors even:bg-[var(--ad-hover,#f8fafc)] hover:bg-sky-50">
        <td className={cell}>
          <span className={`inline-block min-w-9 rounded-sm border ${line} bg-[var(--ad-accent,#f1f5f9)] px-2 py-1 font-semibold tabular-nums`}>{index}</span>
        </td>
        <td className={`${cell} whitespace-nowrap font-semibold text-[color:var(--ad-primary,#1d8fe1)]`} title={o.code}>
          {o.code}
        </td>
        <td className={cell}>
          {o.customer_email ? (
            <>
              <span className="block truncate font-medium">{o.customer_name || o.customer_email.split('@')[0]}</span>
              <span className="block truncate text-xs text-[color:var(--ad-muted,#64748b)]">{o.customer_email}</span>
            </>
          ) : (
            <span className="text-[color:var(--ad-muted,#64748b)]">Khách vãng lai</span>
          )}
        </td>
        <td className={cell}>
          <span className="block">{o.doc_name}</span>
          <span className="block whitespace-nowrap text-xs text-[color:var(--ad-muted,#64748b)]">{o.size_label}</span>
        </td>
        <td className={`${cell} whitespace-nowrap font-bold tabular-nums`}>{money(o.total)}</td>
        <td className={cell}>{badge(o.status)}</td>
        <td className={cell}>
          <button
            type="button"
            aria-haspopup="dialog"
            aria-label={`Chi tiết đơn ${o.code}`}
            onClick={onToggle}
            className="inline-flex h-7 items-center gap-1 rounded bg-[var(--ad-primary,#1d8fe1)] px-2.5 text-xs font-semibold text-white hover:brightness-95"
          >
            <Eye className="h-3.5 w-3.5" aria-hidden /> Xem
          </button>
          {expanded && (
            <dialog
              ref={(el) => {
                if (el && !el.open) el.showModal();
              }}
              onClose={onToggle}
              onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
              aria-labelledby={`order-${o.code}`}
              className="m-auto w-[min(30rem,calc(100vw-2rem))] whitespace-normal overflow-hidden rounded-md bg-[var(--ad-card,#fff)] p-0 text-left text-[color:var(--ad-fg,#0f172a)] shadow-2xl backdrop:bg-slate-900/50"
            >
              <div className="flex items-center gap-3 bg-[var(--ad-primary,#1d8fe1)] px-4 py-2.5 text-white">
                <h3 id={`order-${o.code}`} className="text-sm font-bold uppercase">
                  Đơn hàng {o.code}
                </h3>
                <button type="button" aria-label="Đóng" onClick={onToggle} className="ml-auto flex h-7 w-7 items-center justify-center rounded hover:bg-white/20">
                  <X className="h-4 w-4" aria-hidden />
                </button>
              </div>
              <div className="p-4">
                <table className="w-full table-fixed border-collapse text-[13px]">
                  <tbody>
                    {(
                      [
                        ['Trạng thái', badge(o.status)],
                        ['Khách hàng', o.customer_email ? `${o.customer_name || o.customer_email.split('@')[0]} (${o.customer_email})` : 'Khách vãng lai'],
                        ['Sản phẩm', `${o.doc_name} · ${o.size_label}`],
                        ['Gói', `${o.plan === 'pro' ? 'Pro' : 'Start up'} × ${o.qty}`],
                        ['Tổng tiền', <b className="text-base tabular-nums">{money(o.total)}</b>],
                        ['Thời gian đặt', when(o.created_at)],
                        ['Thanh toán lúc', o.paid_at ? when(o.paid_at) : 'Chưa thanh toán'],
                        ['Hình thức nhận', o.delivery === 'print' ? `In và giao: ${o.address ?? ''}` : 'File số'],
                        ...(o.notes ? [['Ghi chú của khách', o.notes] as const] : []),
                      ] as const
                    ).map(([k, v]) => (
                      <tr key={k}>
                        <th scope="row" className={`w-36 border ${line} bg-[var(--ad-accent,#f1f5f9)] px-3 py-2 text-left font-semibold`}>
                          {k}
                        </th>
                        <td className={`break-words border ${line} px-3 py-2 font-medium`}>{v}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {o.status === 'pending' && can('orders.update') && (
                <div className="flex justify-end border-t border-[color:var(--ad-border,#e2e8f0)] bg-[var(--ad-hover,#f8fafc)] px-5 py-3">
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => onStatus(o, 'paid', `Bạn đã thấy ${money(o.total)} về tài khoản, nội dung ${o.code.replace(/-/g, '')}? Khách sẽ được mở khóa tải ảnh.`)}
                    className="h-9 rounded-md bg-[var(--ad-primary,#1d8fe1)] px-4 text-sm font-medium text-white hover:bg-[var(--ad-primary-hover,#1479c0)] disabled:opacity-40"
                  >
                    Đã nhận tiền
                  </button>
                </div>
              )}
              {o.delivery === 'print' && (o.status === 'pending' || o.status === 'paid') && (
                <div className="flex flex-wrap items-center justify-end gap-2 border-t border-[color:var(--ad-border,#e2e8f0)] px-5 py-3 text-sm">
                  {!o.photo_id ? (
                    <span className="mr-auto text-amber-700">Chưa có ảnh để in, hãy liên hệ khách.</span>
                  ) : (
                    can('images.photos') && (
                      <a href={fileUrl(o.photo_id, 'result')} download={`${o.code}.jpg`} className="mr-auto font-medium text-[color:var(--ad-primary,#1d8fe1)] hover:underline">
                        Tải ảnh để in
                      </a>
                    )
                  )}
                  {o.status === 'paid' && can('orders.update') && (
                    <button
                      type="button"
                      disabled={busy}
                      onClick={() => onStatus(o, 'done', `Đơn ${o.code} đã in và giao cho khách?`)}
                      className="h-9 rounded-md bg-[var(--ad-primary,#1d8fe1)] px-4 font-medium text-white hover:bg-[var(--ad-primary-hover,#1479c0)] disabled:opacity-40"
                    >
                      Đã in và giao
                    </button>
                  )}
                </div>
              )}
              {canRefund && (
                <div className="flex flex-wrap items-center gap-2 border-t border-[color:var(--ad-border,#e2e8f0)] bg-[var(--ad-hover,#f8fafc)] px-5 py-3">
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => onStatus(o, 'refunded', `Hoàn tiền đơn ${o.code} (${money(o.total)})? Hệ thống chỉ ghi nhận trạng thái, tiền cần được hoàn ở cổng thanh toán.`)}
                    className="inline-flex h-9 items-center gap-1.5 rounded-md border border-red-200 bg-white px-3 text-sm font-medium text-red-700 hover:bg-red-50 disabled:opacity-40"
                  >
                    <Undo2 className="h-4 w-4" aria-hidden /> Hoàn tiền
                  </button>
                </div>
              )}
            </dialog>
          )}
        </td>
      </tr>
    </>
  );
}
