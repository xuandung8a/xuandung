/** Khung trang làm việc: thanh bên trái, thanh tiêu đề, vùng nội dung. */
import type { CSSProperties, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Globe, LogOut, type LucideIcon } from 'lucide-react';
import { signOut } from '../../lib/backend';
import './admin-theme.css';

// cùng kiểu thanh bên với trang quản trị (màu lấy từ .pixa-admin aside)
const item = 'flex h-10 shrink-0 items-center gap-3.5 whitespace-nowrap rounded-md px-3 text-[13.5px] transition-colors';
const idle = `${item} text-[color:var(--ad-fg2)] hover:bg-[var(--ad-accent)] hover:text-[color:var(--ad-fg)]`;
const active = `${item} bg-[linear-gradient(90deg,#1c4fd6,#1d63f0)] font-semibold text-[color:var(--ad-active-fg)] shadow-[inset_4px_0_0_#29b6ff,0_6px_16px_rgb(0_0_0/0.3)]`;
const groupTitle = 'px-3 pb-1.5 pt-3.5 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[color:var(--ad-muted)]';

export function ShortcutLink({ to, icon: Icon, children, count }: { to: string; icon: LucideIcon; children: ReactNode; count?: number }) {
  return (
    <Link to={to} className={idle}>
      <Icon className="h-[18px] w-[18px] shrink-0" aria-hidden /> {children}
      {count !== undefined && <span className="ml-auto text-[12px] text-[color:var(--ad-muted)]">{count}</span>}
    </Link>
  );
}

/** Ô số liệu ở đáy thanh bên: một con số, thanh tỉ lệ, chú thích và một nút. */
export function SideCard({ title, value, share, note, action, onAction }: { title: string; value: number; share: number; note: string; action: string; onAction: () => void }) {
  return (
    <div className="rounded-xl border border-[#ececf0] bg-white p-3">
      <p className="flex justify-between text-[13px] font-semibold text-slate-900">
        {title} <span>{value}</span>
      </p>
      <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#ededf1]">
        <div className="h-full bg-[#d9822b]" style={{ width: `${share}%` }} />
      </div>
      <p className="mt-1.5 text-[11.5px] text-slate-500">{note}</p>
      <button
        type="button"
        onClick={onAction}
        className="mt-2 w-full rounded-lg border border-[#ececf0] py-1.5 text-[12.5px] font-semibold text-slate-700 hover:border-[var(--accent)] hover:text-[var(--accent)]"
      >
        {action}
      </button>
    </div>
  );
}

export function Shell<T extends string>({
  nav,
  tab,
  onTab,
  email,
  shortcuts,
  side,
  counts,
  children,
}: {
  nav: readonly (readonly [T, LucideIcon])[];
  tab: T;
  onTab: (t: T) => void;
  email: string;
  shortcuts?: ReactNode;
  side?: ReactNode;
  /** số việc đang chờ của từng mục, 0 thì không hiện */
  counts?: Partial<Record<T, number>>;
  children: ReactNode;
}) {
  const CurrentIcon = nav.find(([name]) => name === tab)![1];
  return (
    <div className="pixa-admin min-h-screen lg:grid lg:grid-cols-[256px_minmax(0,1fr)]" style={{ '--accent': '#1d8fe1', '--ad-primary': '#1d8fe1', '--ad-primary-hover': '#1778c0', '--ad-chart': '#1d9bf0', '--ad-card': '#fff', '--radius-sm': '6px', '--radius-md': '8px', '--radius-lg': '10px', '--radius-xl': '14px', '--radius-2xl': '18px' } as CSSProperties}>
      <aside className="flex min-w-0 flex-col border-b border-[color:var(--ad-border)] bg-[var(--ad-card)] lg:sticky lg:top-0 lg:h-screen lg:border-b-0 lg:border-r">
        <Link to="/" className="flex h-16 shrink-0 items-center justify-center border-b border-[color:var(--ad-border)]">
          <img src="/logo-sidebar.webp" alt="PixaID" className="w-[160px]" />
        </Link>
        <div className="px-3 py-1 lg:flex-1 lg:overflow-y-auto">
          <p className={`hidden lg:block ${groupTitle}`}>Công việc</p>
          <nav aria-label="Mục làm việc" className="flex gap-0.5 overflow-x-auto lg:flex-col">
            {nav.map(([name, Icon]) => (
              <button key={name} type="button" aria-current={tab === name ? 'page' : undefined} onClick={() => onTab(name)} className={tab === name ? active : idle}>
                <Icon className="h-[18px] w-[18px] shrink-0" aria-hidden /> {name}
                {Boolean(counts?.[name]) && (
                  <span className="ml-auto min-w-5 rounded bg-red-600 px-1.5 text-center text-[11px] font-bold leading-5 text-white tabular-nums">{counts![name]! > 99 ? '99+' : counts![name]}</span>
                )}
              </button>
            ))}
          </nav>
          <div className="mt-3 hidden border-t border-[color:var(--ad-border)] lg:block">
            <p className={groupTitle}>Lối tắt</p>
            <div className="flex flex-col gap-0.5">
              {shortcuts}
              <ShortcutLink to="/" icon={Globe}>
                Xem trang web
              </ShortcutLink>
            </div>
          </div>
        </div>
        {side && <div className="hidden px-3 pb-3 lg:block">{side}</div>}
        {/* tài khoản đang đăng nhập, giống trang quản trị */}
        <div className="flex items-center gap-2.5 border-t border-[color:var(--ad-border)] px-3 py-3">
          <span aria-hidden className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#1d8fe1] text-sm font-semibold uppercase text-white">
            {email.charAt(0)}
          </span>
          <span className="min-w-0 flex-1 leading-tight">
            <b className="block truncate text-[13px] font-semibold text-[color:var(--ad-fg)]">Tài khoản</b>
            <span className="block truncate text-[11.5px] text-[color:var(--ad-muted)]" title={email}>
              {email}
            </span>
          </span>
          <button
            type="button"
            onClick={() => void signOut()}
            aria-label="Đăng xuất"
            title="Đăng xuất"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded text-[color:var(--ad-muted)] transition-colors hover:bg-red-500/20 hover:text-[color:#fecaca]"
          >
            <LogOut className="h-4 w-4" aria-hidden />
          </button>
        </div>
      </aside>
      <main className="min-w-0">
        <header className="flex h-14 items-center gap-2.5 border-b border-[#ececf0] bg-white px-5">
          <CurrentIcon className="h-[18px] w-[18px]" aria-hidden />
          <h1 className="text-[16px] font-semibold text-slate-900">{tab}</h1>
          {/* chỗ cho bộ chọn ngày dùng chung với trang quản trị */}
          <div id="admin-header-slot" className="ml-auto flex items-center gap-2" />
        </header>
        <div className="mx-auto max-w-[1400px] p-4 lg:p-5">{children}</div>
      </main>
    </div>
  );
}
