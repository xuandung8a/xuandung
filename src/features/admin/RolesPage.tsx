/** Admin & Phân quyền: tài khoản nội bộ và ma trận quyền theo vai trò. Máy chủ kiểm tra lại mọi quyền. */
import { Fragment, useState, type FormEvent } from 'react';
import { Eye, EyeOff, KeyRound, Lock, LockOpen, Mail, Plus, Trash2, User, UserPlus, X } from 'lucide-react';
import { api, type Role } from '../../lib/backend';
import { button, field, primary, State, useRows } from '../dashboard/ui';

export const ROLE_LABEL: Record<Role, string> = { user: 'Khách hàng', staff: 'Nhân viên', support: 'Hỗ trợ khách hàng', admin: 'Admin', super_admin: 'Super Admin' };

interface Profile {
  id: string;
  email: string | null;
  full_name: string | null;
  role: Role;
  locked: boolean;
  created_at: string;
}

const border = 'border-[color:var(--ad-border,#e2e8f0)]';
const muted = 'text-[color:var(--ad-muted,#64748b)]';
const cell = `border ${border} px-3 py-2.5 align-middle`;
const head = 'h-11 border border-white/25 px-3 text-center text-xs font-semibold uppercase';
const thead = 'bg-[var(--ad-primary,#1d8fe1)] text-white';
const panel = 'border-t-[3px] border-[color:var(--ad-primary,#1d8fe1)] bg-white shadow-sm';
const action = 'inline-flex h-7 items-center gap-1 whitespace-nowrap rounded px-2 text-xs font-semibold text-white hover:brightness-95 disabled:pointer-events-none disabled:opacity-35';

/** Vai trò mà người đang đăng nhập được giao cho người khác: Super Admin giao được tất cả, Admin chỉ giao nhân viên và hỗ trợ */
const grantable = (actor: Role): Role[] => (actor === 'super_admin' ? ['staff', 'support', 'admin', 'super_admin'] : ['staff', 'support']);

const EMPTY = { name: '', email: '', password: '', role: 'staff' as Role };

const ROLE_NOTE: Partial<Record<Role, string>> = {
  staff: 'Xử lý và kiểm duyệt ảnh',
  support: 'Chăm sóc khách hàng',
  admin: 'Quản trị hệ thống',
  super_admin: 'Toàn bộ quyền',
};

function Accounts({ me, role: actor, can }: Props) {
  const { data, error, act } = useRows<Profile[]>('/admin/users');
  const options = grantable(actor);
  const [draft, setDraft] = useState(EMPTY);
  const [adding, setAdding] = useState(false);
  const [reveal, setReveal] = useState(false);
  const [query, setQuery] = useState('');
  const shown = (data ?? []).filter((p) => `${p.email} ${p.full_name ?? ''}`.toLowerCase().includes(query.trim().toLowerCase()));
  const update = (id: string, patch: Partial<Profile> & { password?: string }) => act(() => api(`/admin/users/${id}`, 'PATCH', patch));
  const close = () => {
    setAdding(false);
    setDraft(EMPTY);
    setReveal(false);
  };
  const create = async (e: FormEvent) => {
    e.preventDefault();
    if (await act(() => api('/admin/users', 'POST', draft))) close();
  };
  const remove = (p: Profile) => {
    if (confirm(`Xóa vĩnh viễn tài khoản ${p.email}? Không khôi phục lại được.`)) void act(() => api(`/admin/users/${p.id}`, 'DELETE'));
  };
  const resetPassword = (p: Profile) => {
    const password = prompt(`Mật khẩu mới cho ${p.email} (ít nhất 8 ký tự):`);
    if (password) void update(p.id, { password });
  };
  // Admin không sửa được Admin hoặc Super Admin khác; không ai tự đổi quyền hay tự khóa mình
  const locked = (p: Profile) => !can('roles.update') || (actor !== 'super_admin' && (p.role === 'admin' || p.role === 'super_admin') && p.id !== me);

  return (
    <section className={panel}>
      <div className={`flex flex-wrap items-center gap-2 border-b ${border} px-4 py-3`}>
        <input
          aria-label="Tìm tài khoản"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Nhập email hoặc tên cần tìm"
          className={`h-9 w-72 rounded border ${border} bg-white px-3 text-sm outline-none focus:border-[color:var(--ad-primary,#1d8fe1)]`}
        />
        {can('roles.create') && (
          <button
            type="button"
            onClick={() => setAdding(true)}
            className="ml-auto inline-flex h-9 items-center gap-1.5 rounded bg-[var(--ad-primary,#1d8fe1)] px-4 text-sm font-semibold text-white hover:brightness-95"
          >
            <Plus className="h-4 w-4" aria-hidden /> Thêm mới
          </button>
        )}
      </div>
      <div className="p-4">
        <State data={data} error={adding ? null : error}>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[860px] table-fixed border-collapse text-[13px]">
              <colgroup>
                {['6%', '27%', '14%', '11%', '13%', '29%'].map((width, i) => (
                  <col key={i} style={{ width }} />
                ))}
              </colgroup>
              <thead className={thead}>
                <tr>
                  {['STT', 'Tài khoản', 'Vai trò', 'Ngày tạo', 'Trạng thái', 'Tác vụ'].map((h) => (
                    <th key={h} className={head}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {shown.map((p, n) => (
                  <tr key={p.id} className="transition-colors even:bg-[var(--ad-hover,#f8fafc)] hover:bg-sky-50">
                    <td className={`${cell} text-center`}>
                      <span className={`inline-block min-w-9 rounded-sm border ${border} bg-[var(--ad-accent,#f1f5f9)] px-2 py-1 font-semibold tabular-nums`}>{n + 1}</span>
                    </td>
                    <td className={cell}>
                      <span className="block truncate font-semibold text-[color:var(--ad-primary,#1d8fe1)]">
                        {p.full_name || '–'}
                        {p.id === me && <span className={`ml-1.5 text-xs font-normal ${muted}`}>(bạn)</span>}
                      </span>
                      <span className={`block truncate text-xs ${muted}`} title={p.email ?? undefined}>
                        {p.email}
                      </span>
                    </td>
                    <td className={`${cell} text-center`}>{ROLE_LABEL[p.role]}</td>
                    <td className={`${cell} text-center tabular-nums`} title={new Date(p.created_at).toLocaleString('vi-VN')}>
                      {new Date(p.created_at).toLocaleDateString('vi-VN')}
                    </td>
                    <td className={`${cell} text-center`}>
                      <span className={`inline-flex items-center gap-1.5 whitespace-nowrap font-medium ${p.locked ? 'text-red-700' : 'text-emerald-700'}`}>
                        <span className={`h-2 w-2 rounded-full ${p.locked ? 'bg-red-600' : 'bg-emerald-600'}`} aria-hidden />
                        {p.locked ? 'Đang khóa' : 'Hoạt động'}
                      </span>
                    </td>
                    <td className={`${cell} text-center`}>
                      <div className="flex flex-wrap justify-center gap-1.5">
                        <button
                          type="button"
                          className={`${action} bg-amber-500`}
                          aria-label={`${p.locked ? 'Mở khóa' : 'Khóa'} ${p.email}`}
                          disabled={p.id === me || locked(p)}
                          onClick={() => void update(p.id, { locked: !p.locked })}
                        >
                          {p.locked ? <LockOpen className="h-3.5 w-3.5" aria-hidden /> : <Lock className="h-3.5 w-3.5" aria-hidden />}
                          {p.locked ? 'Mở' : 'Khóa'}
                        </button>
                        <button
                          type="button"
                          className={`${action} bg-[var(--ad-primary,#1d8fe1)]`}
                          aria-label={`Đổi mật khẩu ${p.email}`}
                          disabled={locked(p) && p.id !== me}
                          onClick={() => resetPassword(p)}
                        >
                          <KeyRound className="h-3.5 w-3.5" aria-hidden /> Mật khẩu
                        </button>
                        {actor === 'super_admin' && (
                          <button type="button" className={`${action} bg-red-600`} aria-label={`Xóa ${p.email}`} disabled={p.id === me} onClick={() => remove(p)}>
                            <Trash2 className="h-3.5 w-3.5" aria-hidden /> Xóa
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
                {!shown.length && (
                  <tr>
                    <td colSpan={6} className={`${cell} py-8 text-center ${muted}`}>
                      Không có tài khoản nào khớp.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </State>
        <p className={`mt-3 text-xs ${muted}`}>Khóa tài khoản hoặc đổi mật khẩu sẽ đăng xuất người đó ngay. Tài khoản khách hàng quản lý ở mục Khách hàng.</p>
      </div>
      {adding && (
        <dialog
          ref={(el) => {
            if (el && !el.open) el.showModal();
          }}
          onClose={close}
          aria-labelledby="new-account"
          className="m-auto w-[min(460px,calc(100vw-32px))] overflow-hidden rounded-xl bg-white p-0 shadow-2xl backdrop:bg-slate-900/50 backdrop:backdrop-blur-[2px]"
        >
          <div className={`flex items-start gap-3 border-b ${border} px-5 py-4`}>
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sky-50 text-[color:var(--ad-primary,#1d8fe1)]">
              <UserPlus className="h-5 w-5" aria-hidden />
            </span>
            <div className="min-w-0 flex-1">
              <h3 id="new-account" className="text-base font-semibold">
                Tạo tài khoản nội bộ
              </h3>
              <p className={`text-xs ${muted}`}>Dành cho người trong nhóm PixaID đăng nhập trang quản trị.</p>
            </div>
            <button type="button" aria-label="Đóng" onClick={close} className={`-mr-1 rounded-md p-1.5 ${muted} hover:bg-[var(--ad-accent,#f1f5f9)]`}>
              <X className="h-4 w-4" aria-hidden />
            </button>
          </div>
          <form onSubmit={(e) => void create(e)} className="text-sm">
            <div className="space-y-4 px-5 py-4">
              {error && (
                <p role="alert" className="rounded-md bg-red-50 p-2.5 text-red-700">
                  {error}
                </p>
              )}
              <div className="grid gap-3 sm:grid-cols-2">
                <label className="block font-medium">
                  Họ tên
                  <span className="relative mt-1.5 block">
                    <User className={`pointer-events-none absolute left-3 top-3 h-4 w-4 ${muted}`} aria-hidden />
                    <input className={`${field} !h-10 !pl-9 font-normal`} placeholder="Nguyễn Văn A" value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} />
                  </span>
                </label>
                <label className="block font-medium">
                  Email <span className="text-red-600">*</span>
                  <span className="relative mt-1.5 block">
                    <Mail className={`pointer-events-none absolute left-3 top-3 h-4 w-4 ${muted}`} aria-hidden />
                    <input
                      className={`${field} !h-10 !pl-9 font-normal`}
                      type="email"
                      required
                      placeholder="ten@congty.com"
                      value={draft.email}
                      onChange={(e) => setDraft({ ...draft, email: e.target.value })}
                    />
                  </span>
                </label>
              </div>
              <div>
                <label htmlFor="new-password" className="font-medium">
                  Mật khẩu <span className="text-red-600">*</span>
                </label>
                <span className="relative mt-1.5 block">
                  <KeyRound className={`pointer-events-none absolute left-3 top-3 h-4 w-4 ${muted}`} aria-hidden />
                  <input
                    id="new-password"
                    className={`${field} !h-10 !px-9`}
                    type={reveal ? 'text' : 'password'}
                    required
                    minLength={8}
                    autoComplete="new-password"
                    value={draft.password}
                    onChange={(e) => setDraft({ ...draft, password: e.target.value })}
                  />
                  <button
                    type="button"
                    aria-label={reveal ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                    onClick={() => setReveal(!reveal)}
                    className={`absolute right-1.5 top-1.5 rounded p-1.5 ${muted} hover:bg-[var(--ad-accent,#f1f5f9)]`}
                  >
                    {reveal ? <EyeOff className="h-4 w-4" aria-hidden /> : <Eye className="h-4 w-4" aria-hidden />}
                  </button>
                </span>
                <p className={`mt-1 text-xs ${draft.password.length >= 8 ? 'text-emerald-700' : muted}`}>
                  {draft.password.length >= 8 ? 'Đủ độ dài.' : `Ít nhất 8 ký tự (đã nhập ${draft.password.length}).`}
                </p>
              </div>
              <fieldset>
                <legend className="font-medium">Vai trò</legend>
                <div className="mt-1.5 grid gap-2 sm:grid-cols-2">
                  {options.map((v) => (
                    <label
                      key={v}
                      className={`flex cursor-pointer items-start gap-2.5 rounded-lg border p-3 transition-colors ${draft.role === v ? 'border-[color:var(--ad-primary,#1d8fe1)] bg-sky-50' : `${border} hover:bg-[var(--ad-hover,#f8fafc)]`}`}
                    >
                      <input type="radio" name="role" className="mt-0.5 h-4 w-4 accent-[color:var(--ad-primary,#1d8fe1)]" checked={draft.role === v} onChange={() => setDraft({ ...draft, role: v })} />
                      <span className="min-w-0">
                        <span className="block font-medium">{ROLE_LABEL[v]}</span>
                        <span className={`block text-xs ${muted}`}>{ROLE_NOTE[v]}</span>
                      </span>
                    </label>
                  ))}
                </div>
                <p className={`mt-1.5 text-xs ${muted}`}>Quyền cụ thể của từng vai trò chỉnh ở tab Phân quyền.</p>
              </fieldset>
            </div>
            <div className={`flex justify-end gap-2 border-t ${border} bg-[var(--ad-hover,#f8fafc)] px-5 py-3`}>
              <button type="button" className={button} onClick={close}>
                Hủy
              </button>
              <button type="submit" className={`${primary} inline-flex items-center gap-1.5`}>
                <UserPlus className="h-4 w-4" aria-hidden /> Tạo tài khoản
              </button>
            </div>
          </form>
        </dialog>
      )}
    </section>
  );
}

const MODULE_LABEL: Record<string, string> = {
  dashboard: 'Dashboard',
  orders: 'Đơn hàng',
  payments: 'Thanh toán',
  quality: 'Kiểm duyệt ảnh',
  customers: 'Khách hàng',
  images: 'Thư viện ảnh',
  roles: 'Tài khoản & phân quyền',
  audit: 'Nhật ký hoạt động',
};
const ACTION_LABEL: Record<string, string> = { view: 'Xem', create: 'Thêm', update: 'Sửa', delete: 'Xóa', refund: 'Hoàn tiền', photos: 'Xem ảnh gốc của khách' };
const order = (labels: Record<string, string>, key: string) => {
  const i = Object.keys(labels).indexOf(key);
  return i < 0 ? 99 : i;
};
const MATRIX_ROLES: Role[] = ['staff', 'support', 'admin'];

/** Ma trận quyền theo vai trò. Super Admin luôn có tất cả và là người duy nhất đổi được; mọi lần đổi được ghi vào nhật ký. */
function Permissions({ role }: { role: Role }) {
  const { data, error, act } = useRows<{ catalog: { module: string; action: string }[]; granted: { role: Role; module: string; action: string }[] }>('/admin/permissions');
  const editable = role === 'super_admin';
  const has = (r: Role, m: string, a: string) => !!data?.granted.some((g) => g.role === r && g.module === m && g.action === a);
  const set = (r: Role, m: string, a: string, granted: boolean) => act(() => api('/admin/permissions', 'PUT', { role: r, module: m, action: a, granted }));
  const sorted = (data?.catalog ?? [])
    .filter((c) => c.module !== 'ai')
    .sort((x, y) => order(MODULE_LABEL, x.module) - order(MODULE_LABEL, y.module) || order(ACTION_LABEL, x.action) - order(ACTION_LABEL, y.action));
  const modules = [...new Set(sorted.map((c) => c.module))];

  return (
    <section className={panel}>
      <h2 className={`border-b ${border} px-4 py-3 text-[15px] font-semibold`}>Ma trận quyền theo vai trò</h2>
      <div className="p-4">
        <p className={`mb-3 text-xs ${muted}`}>
          {editable ? 'Tích để cấp quyền, bỏ tích để thu hồi. Có hiệu lực ngay ở lần thao tác tiếp theo của người đó.' : 'Chỉ Super Admin được đổi quyền. Bạn đang xem ma trận hiện tại.'} Super Admin
          luôn có tất cả quyền.
        </p>
        <State data={data} error={error}>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] table-fixed border-collapse text-[13px]">
              <colgroup>
                {['43%', '19%', '19%', '19%'].map((width, i) => (
                  <col key={i} style={{ width }} />
                ))}
              </colgroup>
              <thead className={thead}>
                <tr>
                  <th className={`${head} !text-left`}>Quyền</th>
                  {MATRIX_ROLES.map((r) => (
                    <th key={r} className={head}>
                      {ROLE_LABEL[r]}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {modules.map((m) => (
                  <Fragment key={m}>
                    <tr>
                      <th colSpan={4} scope="rowgroup" className={`border ${border} bg-[var(--ad-accent,#f1f5f9)] px-4 py-1.5 text-left text-xs font-semibold`}>
                        {MODULE_LABEL[m] ?? m}
                      </th>
                    </tr>
                    {sorted
                      .filter((c) => c.module === m)
                      .map((c) => (
                        <tr key={c.action} className="hover:bg-[var(--ad-hover,#f8fafc)]">
                          <td className={`${cell} !py-2 !pl-7`}>{ACTION_LABEL[c.action] ?? c.action}</td>
                          {MATRIX_ROLES.map((r) => (
                            <td key={r} className={`${cell} !py-2 text-center`}>
                              <input
                                type="checkbox"
                                aria-label={`${ROLE_LABEL[r]}: ${MODULE_LABEL[m] ?? m} · ${ACTION_LABEL[c.action] ?? c.action}`}
                                checked={has(r, m, c.action)}
                                disabled={!editable}
                                onChange={(e) => void set(r, m, c.action, e.target.checked)}
                                className="h-4 w-4 accent-[color:var(--ad-primary,#1d8fe1)]"
                              />
                            </td>
                          ))}
                        </tr>
                      ))}
                  </Fragment>
                ))}
              </tbody>
            </table>
          </div>
        </State>
      </div>
    </section>
  );
}

interface Props {
  me: string;
  role: Role;
  can: (perm: string) => boolean;
}

const VIEWS = [
  ['accounts', 'Tài khoản'],
  ['permissions', 'Phân quyền'],
] as const;

export function RolesPage(props: Props) {
  const [view, setView] = useState<(typeof VIEWS)[number][0]>('accounts');
  return (
    <>
      <div role="tablist" aria-label="Quản trị tài khoản" className={`mb-4 flex gap-6 border-b ${border}`}>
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
      {view === 'accounts' ? <Accounts {...props} /> : <Permissions role={props.role} />}
    </>
  );
}
