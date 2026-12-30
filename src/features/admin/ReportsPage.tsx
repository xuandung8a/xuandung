/**
 * Báo cáo & Phân tích, toàn bộ lấy từ /admin/report. Chưa có chi phí và lợi nhuận vì hệ thống không ghi
 * khoản chi nào, nên trang không ước đoán hai số đó.
 */
import { useState } from 'react';
import { money, num, percent, useRows } from '../dashboard/ui';
import { useDateRange } from './DateRange';
import { FREE_CARDS, OrderStats } from './OrderStats';

interface Report {
  series: { label: string; revenue: number; orders: number; paidOrders: number; visitors: number; newUsers: number; created: number; saves: number; digitalOrders: number; printOrders: number }[];
  byDelivery: { delivery: 'digital' | 'print'; revenue: number; paidOrders: number }[];
  split: { paid: number; pending: number; cancelled: number; refunded: number; startup: number; pro: number };
}

const border = 'border-[color:var(--ad-border,#e2e8f0)]';
const muted = 'text-[color:var(--ad-muted,#64748b)]';

function Panel({ title, note, children, className = '' }: { title: string; note?: string; children: React.ReactNode; className?: string }) {
  return (
    <section className={`min-w-0 rounded-lg border ${border} bg-white shadow-sm ${className}`}>
      <h2 className={`border-b ${border} px-4 py-3 text-[15px] font-semibold`}>{title}</h2>
      <div className="p-4">
        {children}
        {note && <p className={`mt-3 text-xs ${muted}`}>{note}</p>}
      </div>
    </section>
  );
}

/** Thanh ngang: nhãn, số và độ dài theo giá trị lớn nhất trong nhóm. */
function Rows({ items }: { items: { label: string; value: number; extra?: string }[] }) {
  const top = Math.max(1, ...items.map((i) => i.value));
  return (
    <ul className="space-y-3 text-sm">
      {items.map((i) => (
        <li key={i.label}>
          <p className="flex justify-between gap-3">
            <span>{i.label}</span>
            <span>
              <b className="tabular-nums">{num(i.value)}</b>
              {i.extra && <span className={`ml-2 text-xs ${muted}`}>{i.extra}</span>}
            </span>
          </p>
          <div className="mt-1 h-2 rounded bg-[var(--ad-accent,#f1f5f9)]">
            <div className="h-2 rounded bg-[var(--ad-primary,#1d8fe1)]" style={{ width: `${(i.value / top) * 100}%` }} />
          </div>
        </li>
      ))}
    </ul>
  );
}

/** Cột theo ngày (hoặc tháng khi khoảng dài). */
function Bars({ title, note, data, format }: { title: string; note: string; data: { label: string; value: number }[]; format: (n: number) => string }) {
  const max = Math.max(0, ...data.map((d) => d.value));
  return (
    <Panel title={title} note={note}>
      <div className="flex h-44 items-end gap-1">
        {data.map((d) => (
          <div key={d.label} title={`${d.label}: ${format(d.value)}`} className="flex h-full min-w-0 flex-1 items-end">
            <div className="w-full rounded-t bg-[var(--ad-primary,#1d8fe1)]" style={{ height: `${Math.max(1, (d.value / Math.max(1, max)) * 100)}%` }} />
          </div>
        ))}
      </div>
      <p className={`mt-1 flex justify-between text-xs ${muted}`}>
        <span>{data[0]?.label}</span>
        <span>Cao nhất {format(max)}</span>
        <span>{data[data.length - 1]?.label}</span>
      </p>
    </Panel>
  );
}

function FreeView({ data }: { data: Report }) {
  const sum = (key: 'visitors' | 'created' | 'saves') => data.series.reduce((n, d) => n + d[key], 0);
  const [visits, created, saves] = [sum('visitors'), sum('created'), sum('saves')];
  return (
    <div className="space-y-4">
      <Bars title="Lượt lưu ảnh Free theo thời gian" note="Rê chuột vào cột để xem số." data={data.series.map((d) => ({ label: d.label, value: d.saves }))} format={num} />
      <div className="grid gap-4 lg:grid-cols-2">
        <Panel title="Từ truy cập đến lưu ảnh" note="Truy cập: mỗi trình duyệt tính 1 lần/ngày. Lượt truy cập và tạo ảnh gồm mọi khách, vì lúc đó khách chưa chọn gói.">
          <Rows
            items={[
              { label: 'Lượt truy cập', value: visits },
              { label: 'Lượt tạo ảnh đã xử lý', value: created },
              { label: 'Ảnh đã lưu gói Free', value: saves },
            ]}
          />
        </Panel>
        <Panel title="Tỉ lệ chuyển đổi" note="Tính theo số lượt, nên có thể trên 100% khi một khách tạo hoặc lưu nhiều lần.">
          <dl className="grid grid-cols-2 gap-4">
            {(
              [
                ['Ảnh xử lý trên lượt truy cập', created, visits],
                ['Lưu Free trên ảnh đã xử lý', saves, created],
              ] as const
            ).map(([label, part, whole]) => (
              <div key={label} className={`rounded-lg border ${border} p-4`}>
                <dt className={`text-sm ${muted}`}>{label}</dt>
                <dd className="mt-1 text-2xl font-bold tracking-tight">{whole ? `${Math.round(percent(part, whole))}%` : '–'}</dd>
              </div>
            ))}
          </dl>
        </Panel>
      </div>
    </div>
  );
}

function PaidView({ data }: { data: Report }) {
  const orders = data.series.reduce((n, d) => n + d.orders, 0);
  const types = (
    [
      ['File số', 'digital', 'digitalOrders'],
      ['In và giao', 'print', 'printOrders'],
    ] as const
  ).map(([label, delivery, key]) => {
    const paid = data.byDelivery.find((d) => d.delivery === delivery);
    return { label, orders: data.series.reduce((n, d) => n + d[key], 0), paid: paid?.paidOrders ?? 0, revenue: paid?.revenue ?? 0 };
  });
  return (
    <div className="space-y-4">
      <Bars
        title="Doanh thu theo thời gian"
        note="Tính theo ngày xác nhận đã nhận tiền. Rê chuột vào cột để xem số."
        data={data.series.map((d) => ({ label: d.label, value: d.revenue }))}
        format={money}
      />
      <Panel title="So sánh File số và In giao" note="Tính trên các đơn đặt trong khoảng đang chọn. Doanh thu đơn in đã gồm phí in và giao.">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className={`text-left ${muted}`}>
                {['Hình thức', 'Số đơn', 'Đã thanh toán', 'Doanh thu'].map((h, i) => (
                  <th key={h} className={`border-b ${border} pb-2 font-medium ${i ? 'text-right' : ''}`}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="tabular-nums">
              {types.map((t) => (
                <tr key={t.label}>
                  <td className="pt-3 font-medium">{t.label}</td>
                  <td className="pt-3 text-right">{num(t.orders)}</td>
                  <td className="pt-3 text-right">{num(t.paid)}</td>
                  <td className="pt-3 text-right font-semibold">{money(t.revenue)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>
      <div className="grid gap-4 lg:grid-cols-2">
        {(
          [
            [
              'Trạng thái đơn',
              [
                ['Đã thanh toán', data.split.paid],
                ['Chờ thanh toán', data.split.pending],
                ['Hủy hoặc hoàn tiền', data.split.cancelled + data.split.refunded],
              ],
            ],
            [
              'Gói đã chọn',
              [
                ['Gói Kiểm duyệt', data.split.startup],
                ['Gói Trọn gói', data.split.pro],
              ],
            ],
          ] as [string, [string, number][]][]
        ).map(([title, items]) => (
          <Panel key={title} title={title} note="Phần trăm so với tổng số đơn trong khoảng.">
            <Rows items={items.map(([label, value]) => ({ label, value, extra: `${Math.round(percent(value, orders))}%` }))} />
          </Panel>
        ))}
      </div>
    </div>
  );
}

const VIEWS = [
  ['free', 'Gói Free'],
  ['paid', 'File số & In giao'],
] as const;

export function ReportsPage() {
  const { stats, picker } = useDateRange(30);
  const [view, setView] = useState<(typeof VIEWS)[number][0]>('free');
  const { data, error } = useRows<Report>(`/admin/report?${new URLSearchParams({ plan: '', delivery: '', from: stats.from, to: stats.to })}`);

  return (
    <>
      {picker}
      <div role="tablist" aria-label="Màn phân tích" className={`mb-4 flex gap-6 border-b ${border}`}>
        {VIEWS.map(([id, label]) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={view === id}
            onClick={() => setView(id)}
            className={`-mb-px h-10 border-b-2 text-sm font-semibold ${view === id ? 'border-[color:var(--ad-primary,#1d8fe1)] text-[color:var(--ad-primary,#1d8fe1)]' : `border-transparent ${muted}`}`}
          >
            {label}
          </button>
        ))}
      </div>
      <OrderStats key={view} {...stats} {...(view === 'free' ? { cards: FREE_CARDS } : {})} />
      {error && (
        <p role="alert" className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">
          {error}
        </p>
      )}
      {!data && !error && <p className={`py-10 text-center text-sm ${muted}`}>Đang tải...</p>}
      {data && (view === 'free' ? <FreeView data={data} /> : <PaidView data={data} />)}
    </>
  );
}
