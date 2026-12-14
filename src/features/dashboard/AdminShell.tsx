/**
 * Khung trang quản trị theo mẫu shadcn-admin: thanh bên trắng có viền, thanh tiêu đề cao 64px có nút thu gọn,
 * vùng nội dung bo góc, thẻ bo `rounded-xl` có bóng nhẹ, chữ Inter, bảng màu slate.
 */
import { type CSSProperties, type ReactNode, useEffect, useRef, useState } from 'react';
import './admin-theme.css';
import { Link } from 'react-router-dom';
import {
  BarChart3,
  Bell,
  PanelLeft,
  ShieldCheck,
  Search,
  ClipboardList,
  CreditCard,
  History,
  Images,
  KeyRound,
  LayoutDashboard,
  LogOut,
  PencilRuler,
  Settings,
  Shirt,
  Users,
  type LucideIcon,
} from 'lucide-react';
import { Toaster, toast } from '../admin/toast';
import { api, signOut } from '../../lib/backend';

/** live: chạy bằng dữ liệu thật; partial: chạy một phần; planned: chưa có backend. */
export type Status = 'live' | 'partial' | 'planned';
interface NavItem {
  id: string;
  label: string;
  icon: LucideIcon;
  status: Status;
}
const item = (id: string, label: string, icon: LucideIcon, status: Status): NavItem => ({ id, label, icon, status });

export const NAV = [
  { group: 'Tổng quan', items: [item('dashboard', 'Dashboard', LayoutDashboard, 'live')] },
  {
    group: 'Kinh doanh',
    items: [
      item('orders', 'Đơn hàng', ClipboardList, 'live'),
      item('customers', 'Khách hàng', Users, 'live'),
      item('payments', 'Thanh toán', CreditCard, 'live'),
      item('revenue', 'Báo cáo & Phân tích', BarChart3, 'live'),
    ],
  },
  { group: 'Ảnh', items: [item('images', 'Thư viện ảnh', Images, 'partial'), item('quality', 'Kiểm duyệt ảnh', ShieldCheck, 'live')] },
  { group: 'Sản phẩm & Tăng trưởng', items: [item('products', 'Kích thước, nền & trang phục', Shirt, 'live')] },
  {
    group: 'Hệ thống',
    items: [item('settings', 'Cấu hình hệ thống', Settings, 'live'), item('roles', 'Admin & Phân quyền', KeyRound, 'partial'), item('audit', 'Nhật ký hoạt động', History, 'live')],
  },
] as const;
/** Quyền cần để thấy từng mục; mục chưa tích hợp chỉ hiện cho admin */
export const NEED: Partial<Record<string, string>> = {
  dashboard: 'dashboard.view',
  orders: 'orders.view',
  revenue: 'dashboard.view',
  customers: 'customers.view',
  images: 'images.view',
  roles: 'roles.view',
  payments: 'payments.view',
  quality: 'quality.view',
  audit: 'audit.view',
};
export type ModuleId = (typeof NAV)[number]['items'][number]['id'];
export const MODULES = NAV.flatMap((g) => g.items);
export const moduleOf = (id: ModuleId) => MODULES.find((m) => m.id === id)!;

/** Thẻ: tiêu đề đậm có biểu tượng, nội dung bên dưới, bo `rounded-xl`, viền và bóng nhẹ như Card của shadcn. */
export function Box({ title, icon: Icon, extra, children, className = '' }: { title: string; icon?: LucideIcon; extra?: ReactNode; children: ReactNode; className?: string }) {
  return (
    <section className={`flex min-w-0 flex-col gap-3 rounded-xl bg-[var(--ad-card)] py-4 border border-[color:var(--ad-border,#e2e8f0)] shadow-sm ${className}`}>
      <div className="flex min-h-7 flex-wrap items-center gap-2 px-4">
        {Icon && <Icon className="h-4 w-4 text-[color:var(--ad-muted,#64748b)]" aria-hidden />}
        <h2 className="mr-auto text-[15px] font-semibold leading-none tracking-tight text-[color:var(--ad-fg,#0f172a)]">{title}</h2>
        {extra}
      </div>
      <div className="flex-1 px-4">{children}</div>
    </section>
  );
}

/** Lưới các thẻ, cách nhau 16px như bố cục Dashboard của mẫu. */
export function LineGrid({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`grid gap-4 ${className}`}>{children}</div>;
}

const row = 'flex h-10 items-center gap-3.5 rounded-md px-3 text-[13.5px] transition-colors';
const groupTitle = 'px-3 pb-1.5 pt-3.5 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[color:var(--ad-muted,#64748b)]';

export function AdminShell({
  tab,
  onTab,
  email,
  can,
  top,
  children,
}: {
  tab: ModuleId;
  onTab: (t: ModuleId) => void;
  email: string;
  can: (perm: string) => boolean;
  top: boolean;
  children: ReactNode;
}) {
  // open: thanh bên rộng có chữ; tắt thì thu về cột biểu tượng như mẫu shadcn-admin
  const [open, setOpen] = useState(true);
  const [find, setFind] = useState('');
  // số việc đang chờ cạnh mục menu: hỏi lại khi đổi mục, sau mỗi lần duyệt hay đổi đơn và mỗi 20 giây
  const [waiting, setWaiting] = useState<Partial<Record<string, number>>>({});
  const seePhotos = can('quality.view') && can('images.view');
  const seeOrders = can('orders.view');
  useEffect(() => {
    let old = false;
    const put = (id: string, n: number) => !old && setWaiting((w) => ({ ...w, [id]: n }));
    // lỗi thì giữ số cũ, lần sau hỏi lại
    const load = () => {
      if (seePhotos) void api<{ summary: { pending: number } }>('/admin/quality?status=pending').then((r) => put('quality', r.summary.pending), () => {});
      if (seeOrders) void api<{ total: number }>('/admin/orders?page=1&status=pending').then((r) => put('orders', r.total), () => {});
    };
    load();
    const again = setInterval(load, 20_000);
    window.addEventListener('pixaid:changed', load);
    return () => {
      old = true;
      clearInterval(again);
      window.removeEventListener('pixaid:changed', load);
    };
  }, [seePhotos, seeOrders, tab]);
  const WAITING: Record<string, string> = { quality: 'ảnh chờ kiểm duyệt', orders: 'đơn chờ thanh toán' };
  const [bell, setBell] = useState(false);
  const notes = (['orders', 'quality'] as const).filter((id) => waiting[id]);
  const total = notes.reduce((sum, id) => sum + waiting[id]!, 0);
  const seen = useRef<number | undefined>(undefined);
  useEffect(() => {
    const now = waiting.orders;
    if (now === undefined) return;
    if (seen.current !== undefined && now > seen.current) toast(`Có ${now - seen.current} đơn mới.`);
    seen.current = now;
  }, [waiting.orders]);
  const groups = NAV.map((g) => ({ group: g.group, items: g.items.filter((m) => (NEED[m.id] ? can(NEED[m.id]!) : top)) })).filter((g) => g.items.length);
  const items = groups.flatMap((g) => g.items);
  const hits = find.trim() ? items.filter((m) => m.label.toLowerCase().includes(find.trim().toLowerCase())) : [];
  const go = (id: ModuleId) => {
    setFind('');
    onTab(id);
  };
  return (
    <div
      className={`pixa-admin min-h-screen lg:grid ${open ? 'lg:grid-cols-[256px_minmax(0,1fr)]' : 'lg:grid-cols-[56px_minmax(0,1fr)]'}`}
      style={
        {
          '--radius-sm': '6px',
          '--radius-md': '8px',
          '--radius-lg': '10px',
          '--radius-xl': '14px',
          '--radius-2xl': '18px',
          '--accent': 'var(--ad-primary)',
          '--thead': 'var(--ad-hover)',
          '--line': 'var(--ad-border)',
          fontFamily: 'Inter, ui-sans-serif, system-ui, sans-serif',
        } as CSSProperties
      }
    >
      <aside className={`flex min-w-0 flex-col border-b border-[color:var(--ad-border,#e2e8f0)] bg-[var(--ad-card)] lg:sticky lg:top-0 lg:h-screen lg:border-b-0 lg:border-r`}>
        {/* bản logo nền trong suốt, chữ sáng cho thanh bên tối; thu gọn thì chỉ còn biểu tượng */}
        <div className="flex h-16 shrink-0 items-center justify-center border-b border-[color:var(--ad-border,#e2e8f0)]">
          <img src="/logo-sidebar.webp" alt="PixaID" className={`w-[160px] ${open ? '' : 'lg:hidden'}`} />
          <img src="/logo.png" alt="PixaID" className={`h-8 w-8 object-contain ${open ? 'hidden' : 'hidden lg:block'}`} />
        </div>
        <nav
          aria-label="Mục quản trị"
          className="flex gap-0.5 overflow-x-auto px-3 py-1 lg:flex-1 lg:flex-col lg:overflow-x-hidden lg:overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {groups.map((g) => (
            <div key={g.group} className="flex gap-0.5 lg:w-full lg:flex-col lg:border-t lg:border-[color:var(--ad-border,#e2e8f0)] lg:first:border-t-0">
              <p className={`hidden ${groupTitle} ${open ? 'lg:block' : 'lg:hidden'}`}>{g.group}</p>
              {g.items.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  aria-current={tab === m.id ? 'page' : undefined}
                  onClick={() => onTab(m.id)}
                  title={m.label}
                  className={`${row} ${open ? '' : 'lg:justify-center lg:px-0'} shrink-0 whitespace-nowrap lg:w-full lg:text-left ${tab === m.id ? 'bg-[linear-gradient(90deg,#1c4fd6,#1d63f0)] font-semibold text-[color:var(--ad-active-fg,#1d4ed8)] shadow-[inset_4px_0_0_#29b6ff,0_6px_16px_rgb(0_0_0/0.3)]' : m.status === 'planned' ? 'text-[color:var(--ad-fg3,#94a3b8)] hover:bg-[var(--ad-accent,#f1f5f9)] hover:text-[color:var(--ad-fg2,#475569)]' : 'text-[color:var(--ad-fg2,#334155)] hover:bg-[var(--ad-accent,#f1f5f9)] hover:text-[color:var(--ad-fg,#0f172a)]'}`}
                >
                  <m.icon className="h-[18px] w-[18px] shrink-0" aria-hidden /> <span className={open ? '' : 'lg:sr-only'}>{m.label}</span>
                  {Boolean(waiting[m.id]) && (
                    <span className={`min-w-5 rounded bg-red-600 px-1.5 text-center text-[11px] font-bold leading-5 text-white tabular-nums ${open ? 'ml-auto' : 'lg:-ml-3 lg:-mt-4'}`}>
                      {waiting[m.id]! > 99 ? '99+' : waiting[m.id]}
                      <span className="sr-only"> {WAITING[m.id]}</span>
                    </span>
                  )}
                  {m.status === 'planned' && open && (
                    <>
                      <span aria-hidden className="ml-auto h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--ad-fg3,#cbd5e1)]" />
                      <span className="sr-only">(chưa tích hợp)</span>
                    </>
                  )}
                  {m.status === 'planned' && !open && <span className="sr-only">(chưa tích hợp)</span>}
                </button>
              ))}
            </div>
          ))}
          {can('images.update') && (
            <div className="hidden flex-col gap-0.5 border-t border-[color:var(--ad-border,#e2e8f0)] lg:flex">
              <p className={`${groupTitle} ${open ? '' : 'hidden'}`}>Khác</p>
              <Link
                to="/nhan-vien"
                title="Sửa ảnh khách"
                className={`${row} ${open ? '' : 'justify-center px-0'} text-[color:var(--ad-fg2,#334155)] hover:bg-[var(--ad-accent,#f1f5f9)] hover:text-[color:var(--ad-fg,#0f172a)]`}
              >
                <PencilRuler className="h-[18px] w-[18px] shrink-0" aria-hidden /> <span className={open ? '' : 'sr-only'}>Sửa ảnh khách</span>
              </Link>
            </div>
          )}
        </nav>
        {/* tài khoản đang đăng nhập: chữ cái đầu, vai trò, email và nút đăng xuất */}
        <div className={`hidden items-center gap-2.5 border-t border-[color:var(--ad-border,#e2e8f0)] px-3 py-3 lg:flex ${open ? '' : 'justify-center'}`}>
          {open && (
            <>
              <span aria-hidden className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#1d8fe1] text-sm font-semibold uppercase text-white">
                {email.charAt(0)}
              </span>
              <span className="min-w-0 flex-1 leading-tight">
                <b className="block truncate text-[13px] font-semibold text-[color:var(--ad-fg,#0f172a)]">{top ? 'Quản trị viên' : 'Nhân viên'}</b>
                <span className="block truncate text-[11.5px] text-[color:var(--ad-muted,#64748b)]" title={email}>
                  {email}
                </span>
              </span>
            </>
          )}
          <button
            type="button"
            onClick={() => void signOut()}
            aria-label="Đăng xuất"
            title="Đăng xuất"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded text-[color:var(--ad-muted,#64748b)] transition-colors hover:bg-red-500/20 hover:text-[color:#fecaca]"
          >
            <LogOut className="h-4 w-4" aria-hidden />
          </button>
        </div>
      </aside>
      <main className="min-w-0">
        <header className="flex h-16 items-center gap-3 border-b border-[color:var(--ad-border,#e2e8f0)] px-4 lg:px-6">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? 'Thu gọn thanh bên' : 'Mở thanh bên'}
            aria-pressed={!open}
            className="hidden rounded-md p-2 text-[color:var(--ad-muted,#64748b)] hover:bg-[var(--ad-accent,#f1f5f9)] hover:text-[color:var(--ad-fg,#0f172a)] lg:block"
          >
            <PanelLeft className="h-4 w-4" />
          </button>
          <h1 className="truncate text-[15px] font-semibold">{moduleOf(tab).label}</h1>
          <div id="admin-header-slot" className="ml-auto flex items-center gap-2" />
          <div
            className={`relative ml-auto w-full max-w-[280px] ${tab === 'dashboard' || tab === 'orders' || tab === 'customers' || tab === 'payments' || tab === 'revenue' || tab === 'images' || tab === 'quality' || tab === 'audit' || tab === 'roles' || tab === 'settings' || tab === 'products' ? 'hidden' : ''}`}
          >
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[color:var(--ad-muted,#64748b)]" aria-hidden />
            <input
              value={find}
              onChange={(e) => setFind(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && hits[0]) go(hits[0].id);
                if (e.key === 'Escape') setFind('');
              }}
              placeholder="Tìm chức năng…"
              aria-label="Tìm chức năng"
              className="h-9 w-full rounded-md border border-[color:var(--ad-border,#e2e8f0)] bg-[var(--ad-card)] pl-8 pr-3 text-sm shadow-xs outline-none placeholder:text-[color:var(--ad-muted,#64748b)] focus-visible:border-[color:var(--ad-focus,#94a3b8)] focus-visible:ring-[3px] focus-visible:ring-[color:var(--ad-ring,rgb(148_163_184/0.5))]"
            />
            {find.trim() && (
              <ul role="listbox" aria-label="Kết quả" className="absolute right-0 z-20 mt-1 w-full overflow-hidden rounded-md border border-[color:var(--ad-border,#e2e8f0)] bg-white py-1 shadow-md">
                {hits.length ? (
                  hits.map((m) => (
                    <li key={m.id}>
                      <button type="button" onClick={() => go(m.id)} className="flex h-9 w-full items-center gap-2 px-3 text-left text-sm hover:bg-[var(--ad-accent,#f1f5f9)]">
                        <m.icon className="h-4 w-4 shrink-0 text-[color:var(--ad-muted,#64748b)]" aria-hidden /> {m.label}
                      </button>
                    </li>
                  ))
                ) : (
                  <li className="px-3 py-2 text-sm text-[color:var(--ad-muted,#64748b)]">Không có chức năng nào khớp.</li>
                )}
              </ul>
            )}
          </div>
          <div className="relative" onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setBell(false)} onKeyDown={(e) => e.key === 'Escape' && setBell(false)}>
            <button
              type="button"
              aria-label={total ? `Thông báo: ${total} việc đang chờ` : 'Thông báo'}
              aria-expanded={bell}
              title="Thông báo"
              onClick={() => setBell((v) => !v)}
              className="relative rounded-md p-2 text-[color:var(--ad-muted,#64748b)] hover:bg-[var(--ad-accent,#f1f5f9)] hover:text-[color:var(--ad-fg,#0f172a)]"
            >
              <Bell className="h-4 w-4" aria-hidden />
              {total > 0 && <span aria-hidden className="absolute -right-0.5 -top-0.5 min-w-4 rounded bg-red-600 px-1 text-center text-[10px] font-bold leading-4 text-white">{total > 99 ? '99+' : total}</span>}
            </button>
            {bell && (
              <ul className="absolute right-0 z-30 mt-1 w-64 overflow-hidden rounded border border-[color:var(--ad-border,#e2e8f0)] bg-[var(--ad-card,#fff)] py-1 shadow-lg">
                {notes.length ? (
                  notes.map((id) => (
                    <li key={id}>
                      <button
                        type="button"
                        onClick={() => {
                          setBell(false);
                          go(id);
                        }}
                        className="w-full px-3 py-2.5 text-left text-[13px] hover:bg-[var(--ad-accent,#f1f5f9)]"
                      >
                        <strong className="tabular-nums">{waiting[id]}</strong> {WAITING[id]}
                      </button>
                    </li>
                  ))
                ) : (
                  <li className="px-3 py-2.5 text-[13px] text-[color:var(--ad-muted,#64748b)]">Không có việc nào đang chờ.</li>
                )}
              </ul>
            )}
          </div>
          <button type="button" onClick={() => void signOut()} className="text-sm font-medium text-[color:var(--ad-fg2,#334155)] hover:text-[color:var(--ad-fg,#0f172a)] lg:hidden">
            Đăng xuất
          </button>
        </header>
        <div className="mx-auto max-w-[88rem] px-4 pb-6 pt-4 lg:px-6 lg:pt-5">{children}</div>
      </main>
      <Toaster />
    </div>
  );
}
