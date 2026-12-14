/** Thẻ số liệu của màn Đơn hàng và Khách hàng: khoảng đang chọn so với khoảng liền trước cùng độ dài, lấy từ /admin/report. */
import { useState } from 'react';
import { DAY, dayKey, money, num, useRows } from '../dashboard/ui';

interface Day {
  label: string;
  revenue: number;
  orders: number;
  paidOrders: number;
  pending: number;
  digitalOrders: number;
  printOrders: number;
  newUsers: number;
  visitors: number;
  creators: number;
  savers: number;
  created: number;
  saves: number;
}

const card = 'min-w-0 overflow-hidden rounded-lg border border-[color:var(--ad-border,#e2e8f0)] bg-white shadow-sm';
const muted = 'text-[color:var(--ad-muted,#64748b)]';

/** Đường và vùng tô trong khung 100×`h`, giãn theo bề ngang thẻ. */
function Area({ values, top, color, h, className }: { values: number[]; top: number; color: string; h: number; className: string }) {
  const points = values.map((v, i) => `${(i / Math.max(1, values.length - 1)) * 100},${h - 1 - (v / top) * (h - 4)}`).join(' ');
  return (
    <svg viewBox={`0 0 100 ${h}`} preserveAspectRatio="none" className={className} aria-hidden>
      <polygon points={`0,${h} ${points} 100,${h}`} fill={color} opacity="0.15" />
      <polyline points={points} fill="none" stroke={color} strokeWidth="2" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

interface Totals {
  users: number;
  buyers: number;
}

/** from, to dạng yyyy-mm-dd, tính cả hai đầu. */
function useSeries(from: string, to: string) {
  const days = Math.round((Date.parse(to) - Date.parse(from)) / DAY) + 1;
  const back = (d: string) => new Date(Date.parse(d) - days * DAY).toISOString().slice(0, 10);
  const url = (a: string, b: string) => `/admin/report?${new URLSearchParams({ plan: '', delivery: '', from: a, to: b })}`;
  const now = useRows<{ series: Day[]; totals: Totals }>(url(from, to));
  const before = useRows<{ series: Day[] }>(url(back(from), back(to)));
  return { now: now.data?.series, before: before.data?.series, totals: now.data?.totals };
}

const CARDS = [
  ['Đơn file số', 'digitalOrders', '#5969ff', num],
  ['Đơn in và giao', 'printOrders', '#ff407b', num],
  ['Đã thanh toán', 'paidOrders', '#25d5f2', num],
  ['Chờ thanh toán', 'pending', '#ffc750', money],
] as const;

export const CUSTOMER_CARDS = [
  ['Khách mới', 'newUsers', '#5969ff', num],
  ['Lượt truy cập', 'visitors', '#ff407b', num],
] as const;

export const FREE_CARDS = [
  ['Lượt truy cập', 'visitors', '#5969ff', num],
  ['Ảnh đã xử lý', 'created', '#ff407b', num],
  ['Lượt lưu ảnh Free', 'saves', '#25d5f2', num],
  ['Khách đăng ký mới', 'newUsers', '#ffc750', num],
] as const;

type Card = readonly [string, Exclude<keyof Day, 'label'>, string, (n: number) => string];

/** Không có quyền xem báo cáo hoặc máy chủ lỗi thì ẩn cả khối, bảng đơn vẫn dùng được. */
export function OrderStats({ from, to, label, cards = CARDS }: { from: string; to: string; label: string; cards?: readonly Card[] }) {
  const { now, before, totals } = useSeries(from, to);
  if (!now) return null;
  const sum = (s: Day[], key: Card[1]) => s.reduce((n, d) => n + (d[key] ?? 0), 0);
  return (
    <div className="mb-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map(([title, key, color, format]) => {
        const value = sum(now, key);
        const old = before ? sum(before, key) : 0;
        const change = old ? Math.round(((value - old) / old) * 100) : null;
        return (
          <section key={key} className={card}>
            <div className="px-4 pt-4">
              <p className={`text-sm ${muted}`}>{title}</p>
              <p className="mt-1 flex items-baseline justify-between gap-2">
                <b className="text-2xl font-bold tracking-tight">{format(value)}</b>
                {change !== null && (
                  <span className={`text-xs font-semibold ${change < 0 ? 'text-red-600' : 'text-emerald-600'}`}>
                    {change < 0 ? '↓' : '↑'} {num(Math.abs(change))}%
                  </span>
                )}
              </p>
              <p className={`text-xs ${muted}`}>{label}</p>
            </div>
            <Area values={now.map((d) => d[key] ?? 0)} top={Math.max(1, ...now.map((d) => d[key] ?? 0))} color={color} h={40} className="mt-2 block h-16 w-full" />
          </section>
        );
      })}
      {cards === CUSTOMER_CARDS &&
        totals &&
        (
          [
            ['Tổng khách hàng', totals.users, 'tài khoản đã đăng ký', '#25d5f2'],
            ['Khách đã mua', totals.buyers ?? 0, 'có đơn đã trả tiền, không tính khách vãng lai', '#ffc750'],
          ] as const
        ).map(([title, value, note, color]) => (
          <section key={title} className={`${card} border-b-[3px] p-4`} style={{ borderBottomColor: color }}>
            <p className={`text-sm ${muted}`}>{title}</p>
            <b className="mt-1 block text-2xl font-bold tracking-tight">{num(value)}</b>
            <p className={`text-xs ${muted}`}>{note}</p>
          </section>
        ))}
    </div>
  );
}
