/** Sổ giao dịch: mỗi lần đơn được ghi nhận đã nhận tiền hoặc hoàn tiền. Chỉ đọc; do trigger của đơn hàng ghi. */
import { useState } from 'react';
import { Eye, X } from 'lucide-react';
import { money, num } from '../dashboard/ui';
import { ListState, Pager, useDebounced, useServerList } from './list';
import { useDateRange } from './DateRange';

interface Payment {
  id: number;
  order_code: string;
  kind: 'payment' | 'refund';
  amount: number;
  method: 'manual';
  backfilled: boolean;
  created_at: string;
  doc_name: string;
  plan: string;
  order_status: string;
  customer_email: string | null;
  actor_email: string | null;
}

const KIND = { payment: 'Nhận tiền', refund: 'Hoàn tiền' } as const;
const METHOD = { manual: 'Admin xác nhận tay' } as const;
const when = (s: string) => new Date(s).toLocaleString('vi-VN');

/** Thẻ cùng kiểu với màn Đơn hàng; sổ giao dịch không trả số theo ngày nên chỉ có vạch màu, không vẽ biểu đồ. */
export function Stat({ title, value, color }: { title: string; value: string; color: string }) {
  return (
    <section className="min-w-0 rounded-lg border border-b-[3px] border-[color:var(--ad-border,#e2e8f0)] bg-white p-4 shadow-sm" style={{ borderBottomColor: color }}>
      <p className="text-sm text-[color:var(--ad-muted,#64748b)]">{title}</p>
      <p className="mt-1 text-2xl font-bold tabular-nums tracking-tight">{value}</p>
    </section>
  );
}

export function PaymentsPage({ onOpenOrder }: { onOpenOrder: (code: string) => void }) {
  const [q, setQ] = useState('');
  const [kind, setKind] = useState('');
  const [selected, setSelected] = useState<Payment | null>(null);
  const { range, picker } = useDateRange();
  const filters = { q: useDebounced(q.trim()), kind, ...range };
  const { data, error, loading, page, setPage } = useServerList<Payment>('/admin/payments', filters, 5);
  const sum = data?.summary;

  const line = 'border-[color:var(--ad-border,#e2e8f0)]';
  const cell = `border ${line} px-3 py-2.5 text-center align-middle`;
  const amount = (p: Payment) => `${p.kind === 'refund' ? '−' : ''}${money(p.amount)}`;
  const kindBadge = (p: Payment) => (
    <span className={`inline-flex whitespace-nowrap rounded px-2 py-1 text-[11px] font-bold uppercase leading-none tracking-wide text-white ${p.kind === 'refund' ? 'bg-red-700' : 'bg-emerald-700'}`}>
      {KIND[p.kind]}
    </span>
  );

  return (
    <>
      {picker}
      {sum && (
        <div className="mb-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <Stat title="Đã nhận" value={money(sum.received)} color="#5969ff" />
          <Stat title="Đã hoàn" value={money(sum.refunded)} color="#ff407b" />
          <Stat title="Thực thu" value={money(sum.net)} color="#25d5f2" />
          <Stat title="Số giao dịch" value={num(data!.total)} color="#ffc750" />
        </div>
      )}
      <section className="border-t-[3px] border-[color:var(--ad-primary,#1d8fe1)] bg-white shadow-sm">
        <div className={`flex flex-wrap items-center gap-2 border-b ${line} px-4 py-3`}>
          <select
            aria-label="Lọc loại giao dịch"
            value={kind}
            onChange={(e) => setKind(e.target.value)}
            className={`h-9 w-40 rounded border ${line} bg-white px-2 text-sm outline-none focus:border-[color:var(--ad-primary,#1d8fe1)]`}
          >
            <option value="">Tất cả</option>
            <option value="payment">{KIND.payment}</option>
            <option value="refund">{KIND.refund}</option>
          </select>
          <input
            aria-label="Tìm giao dịch"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Nhập mã đơn, khách, sản phẩm"
            className={`ml-auto h-9 w-64 rounded border ${line} bg-white px-3 text-sm outline-none focus:border-[color:var(--ad-primary,#1d8fe1)]`}
          />
        </div>
        <div className="p-4">
          <ListState loading={loading} error={error} data={data} empty="Chưa có giao dịch nào khớp bộ lọc.">
            {(list) => (
              <>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[820px] table-fixed border-collapse text-[13px]">
                    <colgroup>
                      {['6%', '17%', '25%', '14%', '14%', '13%', '11%'].map((width, i) => (
                        <col key={i} style={{ width }} />
                      ))}
                    </colgroup>
                    <thead className="bg-[var(--ad-primary,#1d8fe1)] text-white">
                      <tr>
                        {['STT', 'Mã đơn', 'Khách hàng', 'Thời gian', 'Số tiền', 'Loại', 'Tác vụ'].map((h) => (
                          <th key={h} className="h-11 border border-white/25 px-2 text-center text-xs font-semibold uppercase">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {list.items.map((p, n) => (
                        <tr key={p.id} className="transition-colors even:bg-[var(--ad-hover,#f8fafc)] hover:bg-sky-50">
                          <td className={cell}>
                            <span className={`inline-block min-w-9 rounded-sm border ${line} bg-[var(--ad-accent,#f1f5f9)] px-2 py-1 font-semibold tabular-nums`}>{(page - 1) * 5 + n + 1}</span>
                          </td>
                          <td className={`${cell} whitespace-nowrap font-semibold text-[color:var(--ad-primary,#1d8fe1)]`} title={p.order_code}>
                            {p.order_code}
                          </td>
                          <td className={cell}>
                            <span className="block truncate font-medium">{p.customer_email ?? 'Khách vãng lai'}</span>
                            <span className="block truncate text-xs text-[color:var(--ad-muted,#64748b)]">{p.doc_name}</span>
                          </td>
                          <td className={`${cell} tabular-nums`} title={when(p.created_at)}>
                            {new Date(p.created_at).toLocaleDateString('vi-VN')}
                          </td>
                          <td className={`${cell} whitespace-nowrap font-bold tabular-nums ${p.kind === 'refund' ? 'text-red-700' : ''}`}>{amount(p)}</td>
                          <td className={cell}>{kindBadge(p)}</td>
                          <td className={cell}>
                            <button
                              type="button"
                              aria-haspopup="dialog"
                              aria-label={`Chi tiết giao dịch đơn ${p.order_code}`}
                              onClick={() => setSelected(p)}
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
                <Pager page={page} total={list.total} onPage={setPage} size={5} />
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
          onClose={() => setSelected(null)}
          onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
          aria-label="Chi tiết giao dịch"
          className="m-auto w-[min(30rem,calc(100vw-2rem))] overflow-hidden rounded-md bg-[var(--ad-card,#fff)] p-0 text-[color:var(--ad-fg,#0f172a)] shadow-2xl backdrop:bg-slate-900/50"
        >
          <div className="flex items-center gap-3 bg-[var(--ad-primary,#1d8fe1)] px-4 py-2.5 text-white">
            <h3 className="text-sm font-bold uppercase">Giao dịch {selected.order_code}</h3>
            <button type="button" aria-label="Đóng" onClick={() => setSelected(null)} className="ml-auto flex h-7 w-7 items-center justify-center rounded hover:bg-white/20">
              <X className="h-4 w-4" aria-hidden />
            </button>
          </div>
          <div className="p-4">
            <table className="w-full table-fixed border-collapse text-[13px]">
              <tbody>
                {(
                  [
                    ['Loại', kindBadge(selected)],
                    ['Số tiền', amount(selected)],
                    ['Thời gian', when(selected.created_at) + (selected.backfilled ? ' (ghi bù)' : '')],
                    ['Khách hàng', selected.customer_email ?? 'Khách vãng lai'],
                    ['Sản phẩm', selected.doc_name],
                    ['Hình thức', METHOD[selected.method]],
                    ['Người ghi nhận', selected.actor_email ?? '–'],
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
          <div className={`flex justify-end gap-2 border-t ${line} bg-[var(--ad-hover,#f8fafc)] px-4 py-2.5`}>
            <button type="button" onClick={() => onOpenOrder(selected.order_code)} className="h-8 rounded bg-[var(--ad-primary,#1d8fe1)] px-3 text-[13px] font-semibold text-white hover:brightness-95">
              Mở đơn hàng
            </button>
            <button type="button" onClick={() => setSelected(null)} className={`h-8 rounded border ${line} bg-white px-3 text-[13px] font-semibold hover:bg-[var(--ad-accent,#f1f5f9)]`}>
              Đóng
            </button>
          </div>
        </dialog>
      )}
    </>
  );
}
