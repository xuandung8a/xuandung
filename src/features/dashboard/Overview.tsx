/**
 * Màn Tổng quan của admin. Mọi số lấy từ /admin/report, /admin/orders, /admin/customers, /admin/photos và /admin/audit;
 * chi phí AI và tỉ lệ AI thành công chưa có nguồn dữ liệu nên hiện "–" kèm lý do, không đoán số.
 */
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Banknote, CalendarDays, ImagePlus, MousePointerClick, Save, ShoppingBag, TrendingUp, Users, type LucideIcon } from 'lucide-react';
import { ORDER_STATUS } from '../admin/StatusBadge';
import { Box, LineGrid } from './AdminShell';
import { DAY, dayKey, money, num, State, useRows } from './ui';

export { ORDER_STATUS };

export interface OrderRow {
  code: string;
  doc_name: string;
  size_label: string;
  plan: string;
  qty: number;
  total: number;
  delivery: string;
  address: string | null;
  notes: string | null;
  status: keyof typeof ORDER_STATUS;
  created_at: string;
}

interface Day {
  label: string;
  revenue: number;
  orders: number;
  visitors: number;
  creators: number;
  created: number;
  newUsers: number;
  savers: number;
  saves: number;
  paidSaves: number;
}
interface Report {
  series: Day[];
  docs: {
    doc: string;
    size: string;
    orders: number;
    qty: number;
    revenue: number;
    pending: number;
    paidOrders: number;
  }[];
  split: { cancelled: number; refunded: number };
  people: { visitors: number; creators: number; savers: number };
  byDelivery?: { delivery: string; revenue: number; paidOrders: number }[];
  totals: { revenueToday: number; revenueMonth: number; users: number };
}
interface Page<T> {
  items: T[];
  total: number;
}
interface Recent {
  code: string;
  total: number;
  status: string;
  customer_email: string | null;
  customer_name: string | null;
  created_at: string;
}
/** days = 0 nghĩa là khoảng tùy chọn, lấy từ from và to (yyyy-mm-dd). */
export const RANGES = [
  ['Hôm nay', 1],
  ['7 ngày qua', 7],
  ['30 ngày qua', 30],
  ['12 tháng qua', 365],
  ['Tùy chọn', 0],
] as const;
export interface Filters {
  days: number;
  plan: string;
  delivery: string;
  from?: string;
  to?: string;
}

const METRICS = {
  revenue: 'Doanh thu',
  orders: 'Đơn hàng',
  created: 'Ảnh đã xử lý',
  newUsers: 'Người dùng mới',
  visitors: 'Người truy cập',
  saves: 'Lượt lưu ảnh Free',
  paidSaves: 'Lượt lưu ảnh tính phí',
};
type Metric = keyof typeof METRICS;

const INK = 'var(--ad-chart, #2563eb)';
const MUTED = '#64748b';
const UP = '#0f766e';
const DOWN = '#b91c1c';

const changeOf = (now: number, before: number | undefined) => (before ? ((now - before) / before) * 100 : null);
const short = (n: number) => (n >= 1e6 ? `${num(+(n / 1e6).toFixed(1))}tr` : n >= 1e3 ? `${num(+(n / 1e3).toFixed(1))}k` : num(+n.toFixed(1)));

const solid =
  'inline-flex h-9 items-center gap-1.5 rounded-md bg-[var(--ad-primary,#0f172a)] px-4 text-sm font-medium text-white shadow-xs transition-colors hover:bg-[var(--ad-primary-hover,#1e293b)] active:translate-y-px disabled:opacity-40';
const select =
  'h-9 rounded-md border border-[color:var(--ad-border,#e2e8f0)] bg-white pl-3 pr-7 text-sm shadow-xs text-[color:var(--ad-fg,#0f172a)] focus:border-[color:var(--ad-fg3,#94a3b8)] focus:outline-none';

/** Ô chọn nhỏ trên thanh đầu trang. */
const chip =
  'field-sizing-content h-8 rounded-md border border-[color:var(--ad-border,#e2e8f0)] bg-white pl-2.5 pr-2 text-sm text-[color:var(--ad-fg,#0f172a)] focus:border-[color:var(--ad-focus,#94a3b8)] focus:outline-none';

/** Mức tăng giảm kiểu huy hiệu: có mũi tên và chữ, không chỉ dựa vào màu. */
function Badge({ value }: { value: number | null }) {
  if (value === null) return <span className="rounded-md bg-[var(--ad-accent,#f1f5f9)] px-1.5 py-0.5 text-[12px] font-medium text-[color:var(--ad-muted,#64748b)]">chưa có kỳ trước</span>;
  const down = value < 0;
  return (
    <span
      className="rounded-md px-1.5 py-0.5 text-[12px] font-medium"
      style={{
        color: down ? DOWN : UP,
        backgroundColor: down ? '#fef2f2' : '#f0fdfa',
      }}
    >
      {down ? '▼ giảm' : '▲ tăng'} {num(Math.round(Math.abs(value)))}%
    </span>
  );
}

const TONE = {
  teal: 'bg-emerald-50 text-emerald-600',
  blue: 'bg-blue-50 text-blue-600',
  amber: 'bg-amber-50 text-amber-600',
  violet: 'bg-violet-50 text-violet-600',
  rose: 'bg-rose-50 text-rose-600',
} as const;
const BAR = { teal: '#10b981', blue: '#3b82f6', amber: '#f59e0b', violet: '#8b5cf6', rose: '#f43f5e' } as const;

/** Cột nhỏ theo ngày, chỉ để thấy xu hướng. */
function MiniBars({ values, color }: { values: number[]; color: string }) {
  const v = values.slice(-14);
  const top = Math.max(1, ...v);
  return (
    <div className="flex h-9 items-end gap-[3px]" aria-hidden>
      {v.map((n, i) => (
        <span key={i} className="w-[5px] rounded-sm" style={{ height: Math.max(8, (n / top) * 100) + '%', backgroundColor: color, opacity: 0.35 + 0.65 * (i / Math.max(1, v.length - 1)) }} />
      ))}
    </div>
  );
}

export function Kpi({
  icon: Icon,
  tone,
  title,
  value,
  change,
  note,
  values,
}: {
  icon: LucideIcon;
  tone: keyof typeof TONE;
  title: string;
  value: string;
  change?: number | null;
  note: string;
  values?: number[];
}) {
  return (
    <section className="flex min-w-0 items-center gap-3 rounded-xl border border-[color:var(--ad-border,#e2e8f0)] bg-white px-4 py-3 shadow-sm">
      <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${TONE[tone]}`}>
        <Icon className="h-[18px] w-[18px]" aria-hidden />
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-[11px] font-medium uppercase tracking-wide text-[color:var(--ad-muted,#64748b)]">{title}</p>
        <p className="flex flex-wrap items-center gap-x-2">
          <b className="text-xl font-bold leading-tight tracking-tight">{value}</b>
          {typeof change === 'number' && <Badge value={change} />}
        </p>
        <p className="truncate text-[11.5px] text-[color:var(--ad-muted,#64748b)]">{note}</p>
      </div>
      {values && values.length > 1 && values.some((n) => n > 0) && <MiniBars values={values} color={BAR[tone]} />}
    </section>
  );
}

/** Biểu đồ tròn: phần trăm ghi giữa vòng, chú thích bên dưới. */
export function Donut({ parts, center }: { parts: { label: string; value: number; color: string }[]; center: string }) {
  const sum = parts.reduce((n, p) => n + p.value, 0) || 1;
  const R = 52;
  const C = 2 * Math.PI * R;
  let acc = 0;
  return (
    <div className="flex flex-col items-center gap-6">
      <svg viewBox="0 0 140 140" className="h-56 w-56" role="img" aria-label={parts.map((p) => p.label + ' ' + p.value).join(', ')}>
        <circle cx="70" cy="70" r={R} fill="none" stroke="var(--ad-accent, #eef6fc)" strokeWidth="18" />
        {parts.map((p) => {
          const len = (p.value / sum) * C;
          const el = (
            <circle key={p.label} cx="70" cy="70" r={R} fill="none" stroke={p.color} strokeWidth="18" strokeDasharray={len + ' ' + (C - len)} strokeDashoffset={-acc} transform="rotate(-90 70 70)" />
          );
          acc += len;
          return el;
        })}
        <text x="70" y="75" textAnchor="middle" fontSize="17" fontWeight="700" fill="var(--ad-fg, #0f172a)">
          {center}
        </text>
      </svg>
      <ul className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-[13px]">
        {parts.map((p) => (
          <li key={p.label} className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: p.color }} />
            {p.label} <b className="tabular-nums">{num(p.value)}</b>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Cột đứng, giá trị ghi ngay trên đầu cột. */
function Bars({ items, format = num }: { items: { label: string; value: number }[]; format?: (n: number) => string }) {
  const top = Math.max(1, ...items.map((i) => i.value));
  return (
    <div className="flex h-48 items-end justify-around gap-3">
      {items.map((it) => (
        <div key={it.label} className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-1">
          <span className="text-[12px] font-semibold tabular-nums text-[color:var(--ad-fg2,#334155)]">{format(it.value)}</span>
          <div className="w-full max-w-16 rounded-t-md bg-[var(--ad-chart2,#4dbdf5)]" style={{ height: Math.max(2, (it.value / top) * 70) + '%' }} />
          <span className="w-full truncate text-center text-[12px] text-[color:var(--ad-muted,#64748b)]" title={it.label}>
            {it.label}
          </span>
        </div>
      ))}
    </div>
  );
}

const W = 640;
const H = 230;
const LEFT = 48;
const BOTTOM = 24;

/** Biểu đồ đường: kỳ này (đen đậm) so với kỳ trước (xám đứt), chung một trục, có đường chạy theo con trỏ. */
export function Trend({ labels, now, before, format, name = 'Kỳ này' }: { name?: string; labels: string[]; now: number[]; before?: number[]; format: (n: number) => string }) {
  const [hover, setHover] = useState<number | null>(null);
  const top = before ? Math.max(1, ...now, ...before) : Math.max(4, Math.ceil(Math.max(...now) / 4) * 4);
  const slot = (W - LEFT - 8) / Math.max(1, labels.length - 1);
  const x = (i: number) => LEFT + i * slot;
  const y = (v: number) => 10 + (H - BOTTOM - 10) * (1 - v / top);
  // điểm điều khiển nằm ngang nên đường cong không vọt quá giá trị thật
  const smooth = (values: number[]) => values.map((v, i) => (i ? `C ${x(i - 0.5)} ${y(values[i - 1])}, ${x(i - 0.5)} ${y(v)}, ${x(i)} ${y(v)}` : `M ${x(0)} ${y(v)}`)).join(' ');
  const every = Math.ceil(labels.length / 8);

  return (
    <div className="relative" onPointerLeave={() => setHover(null)}>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="block h-auto w-full"
        role="img"
        aria-label={`${name} tổng ${format(now.reduce((a, b) => a + b, 0))}` + (before ? `, kỳ trước tổng ${format(before.reduce((a, b) => a + b, 0))}` : '')}
      >
        {[0, 0.25, 0.5, 0.75, 1].map((t) => (
          <g key={t}>
            <line x1={LEFT} x2={W - 4} y1={y(top * t)} y2={y(top * t)} stroke="var(--ad-border, #e2e8f0)" strokeDasharray="3 3" />
            <text x={LEFT - 8} y={y(top * t) + 3} textAnchor="end" fill={MUTED} fontSize="11">
              {short(top * t)}
            </text>
          </g>
        ))}
        {labels.map((label, i) =>
          i % every === 0 ? (
            <text key={i} x={x(i)} y={H - 6} textAnchor="middle" fill={MUTED} fontSize="11">
              {label}
            </text>
          ) : null,
        )}
        {before && <path d={smooth(before)} fill="none" stroke="var(--ad-chart3, #a9dcf8)" strokeWidth="2" strokeDasharray="5 4" />}
        <path d={smooth(now)} fill="none" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
        {labels.length <= 14 &&
          now.map((v, i) => (
            <g key={i}>
              <circle cx={x(i)} cy={y(v)} r="3.5" fill="#fff" stroke={INK} strokeWidth="2" />
              <text x={x(i)} y={y(v) - 9} textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--ad-fg2, #334155)">
                {short(v)}
              </text>
            </g>
          ))}
        {hover !== null && (
          <>
            <line x1={x(hover)} x2={x(hover)} y1="10" y2={H - BOTTOM} stroke="#cbd5e1" />
            <circle cx={x(hover)} cy={y(now[hover])} r="4.5" fill={INK} stroke="#fff" strokeWidth="2" />
          </>
        )}
        {labels.map((_, i) => (
          <rect key={i} x={x(i) - slot / 2} y="0" width={slot} height={H} fill="transparent" onPointerEnter={() => setHover(i)} />
        ))}
      </svg>
      {hover !== null && (
        <div
          className="pointer-events-none absolute top-0 z-10 grid min-w-36 gap-1.5 rounded-lg border border-[color:var(--ad-border,#e2e8f0)] bg-white px-2.5 py-2 text-[12px] shadow-xl"
          style={x(hover) > W / 2 ? { right: `${100 - (x(hover) / W) * 100 + 2}%` } : { left: `${(x(hover) / W) * 100 + 2}%` }}
        >
          <b>{labels[hover]}</b>
          <span className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-[2px]" style={{ backgroundColor: INK }} />
            {name} <b className="ml-auto pl-3 tabular-nums">{format(now[hover])}</b>
          </span>
          {before && (
            <span className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-[2px] bg-[var(--ad-fg3,#94a3b8)]" />
              Kỳ trước <b className="ml-auto pl-3 tabular-nums">{format(before[hover] ?? 0)}</b>
            </span>
          )}
        </div>
      )}
    </div>
  );
}

const ymd = (ms: number) => new Date(ms).toISOString().slice(0, 10);

export function Overview({ filters, onFilters }: { filters: Filters; onFilters: (f: Filters) => void }) {
  const { plan, delivery } = filters;
  const [metric, setMetric] = useState<Metric>('revenue');
  // bộ chọn khoảng thời gian nằm trên thanh đầu trang, cạnh tên mục
  const [slot, setSlot] = useState<HTMLElement | null>(null);
  useEffect(() => setSlot(document.getElementById('admin-header-slot')), []);
  const [today] = useState(() => Date.now());
  const custom = filters.days === 0;

  // khoảng đang xem và khoảng liền trước, cùng độ dài
  const from = custom ? filters.from || dayKey(today - 29 * DAY) : dayKey(today - (filters.days - 1) * DAY);
  const to = custom ? (filters.to && filters.to >= from ? filters.to : from) : dayKey(today);
  const span = custom ? Math.round((Date.parse(to) - Date.parse(from)) / DAY) + 1 : filters.days;
  const before = custom
    ? {
        from: ymd(Date.parse(from) - span * DAY),
        to: ymd(Date.parse(from) - DAY),
      }
    : {
        from: dayKey(today - (2 * span - 1) * DAY),
        to: dayKey(today - span * DAY),
      };
  const vs = !custom && span === 1 ? 'hôm qua' : `${span} ngày trước`;
  const url = (r: { from: string; to: string }) => `/admin/report?${new URLSearchParams({ plan, delivery, ...r })}`;

  const { data, error } = useRows<Report>(url({ from, to }));
  const { data: previous } = useRows<Report>(url(before));

  const choose = (value: string, options: readonly (readonly [string, string])[], label: string, onChange: (v: string) => void, icon?: LucideIcon) => {
    const Icon = icon;
    return (
      <label className="relative flex items-center">
        <span className="sr-only">{label}</span>
        {Icon && <Icon className="pointer-events-none absolute left-2.5 h-4 w-4 text-[color:var(--ad-muted,#64748b)]" aria-hidden />}
        <select className={`${chip} ${Icon ? '!pl-8' : ''}`} value={value} onChange={(e) => onChange(e.target.value)}>
          {options.map(([text, v]) => (
            <option key={v} value={v}>
              {text}
            </option>
          ))}
        </select>
      </label>
    );
  };
  const date = (value: string, label: string, apply: (v: string) => void, limit: { min?: string; max?: string }) => (
    <input type="date" aria-label={label} value={value} {...limit} onChange={(e) => e.target.value && apply(e.target.value)} className={`${chip} !pr-2`} />
  );

  const sum = (r: Report, key: Metric) => r.series.reduce((n, d) => n + (d[key] ?? 0), 0);
  const prevSum = (key: Metric) => (previous ? sum(previous, key) : undefined);

  const header =
    slot &&
    createPortal(
      <div className="flex flex-wrap items-center gap-2">
        {choose(
          String(filters.days),
          RANGES.map(([text, d]) => [text, String(d)] as const),
          'Khoảng thời gian',
          (v) =>
            onFilters({
              ...filters,
              days: Number(v),
              from: filters.from ?? dayKey(today - 29 * DAY),
              to: filters.to ?? dayKey(today),
            }),
          CalendarDays,
        )}
        {custom && (
          <>
            {date(from, 'Từ ngày', (v) => onFilters({ ...filters, from: v, to: to < v ? v : to }), { max: dayKey(today) })}
            {date(to, 'Đến ngày', (v) => onFilters({ ...filters, from, to: v }), { min: from, max: dayKey(today) })}
          </>
        )}
      </div>,
      slot,
    );

  if (!data)
    return (
      <>
        {header}
        <State data={data} error={error}>
          {null}
        </State>
      </>
    );

  const series = (key: Metric) => data.series.map((d) => d[key] ?? 0);
  const revenue = sum(data, 'revenue');
  const orders = sum(data, 'orders');
  const photosDone = sum(data, 'created');
  const { visitors, creators } = data.people;
  const labels = data.series.map((d) => d.label);
  // kỳ trước xếp theo cùng thứ tự, canh theo ngày cuối
  const earlier = (key: Metric) => data.series.map((_, i) => previous?.series[previous.series.length - data.series.length + i]?.[key] ?? 0);
  const format = metric === 'revenue' ? money : num;
  const revenueChange = changeOf(revenue, prevSum('revenue'));

  const total = (key: 'orders' | 'revenue' | 'paidOrders') => data.docs.reduce((n, d) => n + d[key], 0);
  const paid = total('paidOrders');

  const legend = (
    <p className="mt-2 flex justify-center gap-5 text-[12.5px] text-[color:var(--ad-fg2,#475569)]">
      <span className="flex items-center gap-1.5">
        <span className="h-[3px] w-5 rounded bg-[var(--ad-primary,#0f172a)]" /> Kỳ này
      </span>
      <span className="flex items-center gap-1.5">
        <span className="w-5 border-t-[3px] border-dashed border-[color:var(--ad-fg3,#94a3b8)]" /> {vs === 'hôm qua' ? 'Hôm qua' : `${span} ngày trước đó`}
      </span>
    </p>
  );

  return (
    <>
      {header}
      {error && (
        <p role="alert" className="mb-3 rounded-md bg-red-50 p-3 text-[13.5px] text-red-700">
          {error}
        </p>
      )}
      <LineGrid className="grid-cols-12">
        <div className="col-span-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <Kpi icon={Banknote} tone="teal" title="Doanh thu" value={money(revenue)} change={revenueChange} note={span === 1 ? 'hôm nay' : span + ' ngày gần nhất'} values={series('revenue')} />
          <Kpi
            icon={MousePointerClick}
            tone="blue"
            title="Lượt truy cập web"
            value={num(sum(data, 'visitors'))}
            change={changeOf(sum(data, 'visitors'), prevSum('visitors'))}
            note="mỗi trình duyệt tính 1 lần/ngày"
            values={series('visitors')}
          />
          <Kpi icon={ShoppingBag} tone="amber" title="Số đơn hàng" value={num(orders)} change={changeOf(orders, prevSum('orders'))} note={num(paid) + ' đã thanh toán'} values={series('orders')} />
          <Kpi
            icon={Save}
            tone="violet"
            title="Lượt lưu ảnh"
            value={num(sum(data, 'saves') + sum(data, 'paidSaves'))}
            change={changeOf(sum(data, 'saves') + sum(data, 'paidSaves'), previous ? sum(previous, 'saves') + sum(previous, 'paidSaves') : undefined)}
            note={`Free ${num(sum(data, 'saves'))} · tính phí ${num(sum(data, 'paidSaves'))}`}
            values={data.series.map((d) => (d.saves ?? 0) + (d.paidSaves ?? 0))}
          />
          <Kpi icon={Users} tone="blue" title="Tổng người dùng" value={num(data.totals.users)} note="tài khoản khách" />
          <Kpi icon={ImagePlus} tone="rose" title="Ảnh đã xử lý" value={num(photosDone)} change={changeOf(photosDone, prevSum('created'))} note="đã ra ảnh thẻ (bước 4)" values={series('created')} />
        </div>

        <Box
          className="col-span-12 lg:col-span-8"
          icon={TrendingUp}
          title="Theo thời gian"
          extra={
            <select aria-label="Chỉ số của biểu đồ" className={select} value={metric} onChange={(e) => setMetric(e.target.value as Metric)}>
              {Object.entries(METRICS).map(([v, label]) => (
                <option key={v} value={v}>
                  {label}
                </option>
              ))}
            </select>
          }
        >
          <p className="mb-2 flex flex-wrap items-center justify-center gap-2">
            <b className="text-3xl font-bold tracking-tight text-[color:var(--ad-primary,#1d8fe1)]">{format(sum(data, metric))}</b>
            <Badge value={changeOf(sum(data, metric), prevSum(metric))} />
          </p>
          {labels.length > 1 ? (
            <>
              <Trend labels={labels} now={series(metric)} before={earlier(metric)} format={format} />
              {legend}
            </>
          ) : (
            <p className="py-12 text-center text-[13px] text-[color:var(--ad-muted,#64748b)]">Một ngày chỉ có một điểm dữ liệu. Chọn khoảng dài hơn để xem biểu đồ.</p>
          )}
        </Box>

        <Box className="col-span-12 sm:col-span-6 lg:col-span-4" title="Đơn hàng">
          <Donut
            center={num(orders) + ' đơn'}
            parts={[
              { label: 'Đã trả', value: paid, color: 'var(--ad-chart, #1d9bf0)' },
              { label: 'Chờ', value: Math.max(0, orders - paid - data.split.cancelled - data.split.refunded), color: 'var(--ad-chart2, #4dbdf5)' },
              { label: 'Hủy/hoàn', value: data.split.cancelled + data.split.refunded, color: 'var(--ad-chart3, #a9dcf8)' },
            ]}
          />
        </Box>

        <Box className="col-span-12 sm:col-span-6 lg:col-span-6" title="Doanh thu theo hình thức nhận">
          <Bars
            items={[
              { label: 'File số', value: data.byDelivery?.find((d) => d.delivery === 'digital')?.revenue ?? 0 },
              { label: 'In và giao', value: data.byDelivery?.find((d) => d.delivery === 'print')?.revenue ?? 0 },
            ]}
            format={money}
          />
        </Box>

        <Box className="col-span-12 sm:col-span-6 lg:col-span-6" title="Từ truy cập đến trả tiền">
          <Bars
            items={[
              { label: 'Truy cập', value: visitors },
              { label: 'Tạo ảnh', value: creators },
              { label: 'Đã trả', value: paid },
            ]}
          />
        </Box>
      </LineGrid>
    </>
  );
}
