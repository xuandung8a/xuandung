/** Nhật ký hoạt động: 300 thao tác gần nhất từ /admin/audit, lọc và phân trang ngay trên trình duyệt. */
import { Fragment, useState } from 'react';
import { Check, ChevronLeft, ChevronRight, Eye, KeyRound, Pencil, RefreshCw, RotateCcw, Trash2, User, X } from 'lucide-react';
import { useRows } from '../dashboard/ui';
import { useDateRange } from './DateRange';

interface Log {
  id: number;
  action: string;
  target: string;
  actor: string | null;
  created_at: string;
}

const SIZE = 10;
const GROUPS = [
  ['order', 'Đơn hàng'],
  ['photo', 'Ảnh'],
  ['review', 'Kiểm duyệt'],
  ['user', 'Tài khoản'],
  ['perm', 'Phân quyền'],
  ['settings', 'Cấu hình'],
] as const;
const LABEL: Record<string, string> = {
  'order:pending': 'Chờ thanh toán lại',
  'order:paid': 'Nhận tiền',
  'order:done': 'Hoàn thành đơn',
  'order:cancelled': 'Hủy đơn',
  'order:refunded': 'Hoàn tiền',
  'photo:view': 'Xem ảnh gốc',
  'photo:edit': 'Sửa ảnh',
  'photo:delete': 'Xóa ảnh',
  'review:approved': 'Duyệt ảnh',
  'review:redo': 'Yêu cầu sửa ảnh',
  'review:rejected': 'Từ chối ảnh',
  'user:delete': 'Xóa tài khoản',
  'settings:update': 'Đổi cấu hình',
  'settings:catalog': 'Đổi danh mục ảnh',
  'perm:grant': 'Cấp quyền',
  'perm:revoke': 'Thu hồi quyền',
};
/** Màu và biểu tượng của một việc: đỏ cho xóa, hủy, khóa, thu hồi; xanh lá cho nhận tiền, duyệt; còn lại xanh dương. */
function Activity({ action, text }: { action: string; text: string }) {
  const red = /delete|refunded|cancelled|rejected|locked|revoke/.test(action);
  const green = /paid|approved|grant/.test(action);
  const Icon = /refunded|redo/.test(action)
    ? RotateCcw
    : /delete/.test(action)
      ? Trash2
      : /cancelled|rejected|revoke/.test(action)
        ? X
        : /:view/.test(action)
          ? Eye
          : /edit/.test(action)
            ? Pencil
            : /^user/.test(action)
              ? User
              : /^perm/.test(action)
                ? KeyRound
                : Check;
  const round = Icon === Check || Icon === X;
  return (
    <span
      className={`inline-flex max-w-full items-center gap-2 rounded py-1 pl-2 pr-3 text-xs font-semibold ${red ? 'bg-red-50 text-red-700' : green ? 'bg-emerald-50 text-emerald-700' : 'bg-blue-50 text-blue-700'}`}
    >
      {round ? (
        <span className={`flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full text-white ${red ? 'bg-red-600' : green ? 'bg-emerald-600' : 'bg-blue-600'}`} aria-hidden>
          <Icon className="h-2.5 w-2.5" strokeWidth={4} />
        </span>
      ) : (
        <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden />
      )}
      <span className="truncate">{text}</span>
    </span>
  );
}
// 'user:<vai trò>[:locked][:password]' ghi trạng thái sau khi sửa; mở khóa và đổi vai trò ghi giống nhau
const label = (a: string) => LABEL[a] ?? (!a.startsWith('user:') ? a : a.endsWith(':password') ? 'Đổi mật khẩu' : a.endsWith(':locked') ? 'Khóa tài khoản' : 'Cập nhật tài khoản');
/** ID ảnh dài thì chỉ hiện 8 ký tự đầu. */
const short = (t: string) => (/^[0-9a-f]{8}-[0-9a-f-]{27}$/i.test(t) ? `Ảnh ${t.slice(0, 8)}` : t);

const border = 'border-[color:var(--ad-border,#e2e8f0)]';
const muted = 'text-[color:var(--ad-muted,#64748b)]';
const cell = `border ${border} px-3 py-2.5 text-center align-middle`;
const control = `h-9 rounded border ${border} bg-white px-3 text-sm outline-none focus:border-[color:var(--ad-primary,#1d8fe1)]`;
const moduleOf = (action: string) => GROUPS.find(([v]) => action.startsWith(`${v}:`))?.[1] ?? 'Khác';
const step = `inline-flex h-8 w-8 items-center justify-center rounded-md border ${border} bg-white text-sm ${muted} hover:bg-[var(--ad-accent,#f1f5f9)] disabled:pointer-events-none disabled:opacity-40`;

export function AuditPage() {
  const { data, error, refresh } = useRows<Log[]>('/admin/audit');
  const { range, picker } = useDateRange();
  const [q, setQ] = useState('');
  const [group, setGroup] = useState('');
  const [at, setAt] = useState({ key: '', page: 1 });

  const text = q.trim().toLowerCase();
  const items = (data ?? []).filter((l) => {
    const day = new Date(l.created_at).toLocaleDateString('sv-SE');
    return (
      (!range.from || day >= range.from) &&
      (!range.to || day <= range.to) &&
      (!group || l.action.startsWith(`${group}:`)) &&
      (!text || `${l.actor ?? 'hệ thống'} ${l.target} ${label(l.action)}`.toLowerCase().includes(text))
    );
  });
  // đổi bộ lọc thì về trang 1
  const key = `${text}|${group}|${range.from}|${range.to}`;
  const page = at.key === key ? at.page : 1;

  const pages = Math.max(1, Math.ceil(items.length / SIZE));
  const go = (p: number) => setAt({ key, page: p });
  const numbers = Array.from({ length: pages }, (_, n) => n + 1).filter((n) => n === 1 || n === pages || Math.abs(n - page) <= 1);

  return (
    <>
      {picker}
      <section className="border-t-[3px] border-[color:var(--ad-primary,#1d8fe1)] bg-white shadow-sm">
        <div className={`flex flex-wrap items-center gap-2 border-b ${border} px-4 py-3`}>
          <select aria-label="Lọc loại việc" className={control} value={group} onChange={(e) => setGroup(e.target.value)}>
            <option value="">Mọi loại việc</option>
            {GROUPS.map(([v, name]) => (
              <option key={v} value={v}>
                {name}
              </option>
            ))}
          </select>
          <input aria-label="Tìm trong nhật ký" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Nhập email, mã đơn, việc làm cần tìm" className={`${control} ml-auto w-72`} />
          <button
            type="button"
            aria-label="Tải lại"
            title="Xóa bộ lọc và tải lại"
            onClick={() => {
              setQ('');
              setGroup('');
              void refresh();
            }}
            className={`${control} inline-flex w-9 items-center justify-center !px-0 hover:bg-[var(--ad-accent,#f1f5f9)]`}
          >
            <RefreshCw className="h-4 w-4" aria-hidden />
          </button>
        </div>
        {error ? (
          <p role="alert" className="m-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">
            {error}
          </p>
        ) : !data ? (
          <p className={`py-10 text-center text-sm ${muted}`}>Đang tải...</p>
        ) : !items.length ? (
          <p className={`py-10 text-center text-sm ${muted}`}>Không có thao tác nào khớp bộ lọc.</p>
        ) : (
          <>
            <div className="overflow-x-auto p-4 pb-1">
              <table className="w-full min-w-[820px] table-fixed border-collapse text-[13px]">
                <colgroup>
                  {['7%', '14%', '24%', '22%', '14%', '19%'].map((width, n) => (
                    <col key={n} style={{ width }} />
                  ))}
                </colgroup>
                <thead className="bg-[var(--ad-primary,#1d8fe1)] text-white">
                  <tr>
                    {['STT', 'Thời gian', 'Người thực hiện', 'Hoạt động', 'Module', 'Đối tượng'].map((h) => (
                      <th key={h} className="h-11 border border-white/25 px-3 text-center text-xs font-semibold uppercase">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {items.slice((page - 1) * SIZE, page * SIZE).map((l, n) => (
                    <tr key={l.id} className="transition-colors even:bg-[var(--ad-hover,#f8fafc)] hover:bg-sky-50">
                      <td className={cell}>
                        <span className={`inline-block min-w-10 rounded-sm border ${border} bg-[var(--ad-accent,#f1f5f9)] px-2 py-1 font-semibold tabular-nums`}>{(page - 1) * SIZE + n + 1}</span>
                      </td>
                      <td className={`${cell} tabular-nums`}>
                        <span className="block font-semibold">{new Date(l.created_at).toLocaleTimeString('vi-VN')}</span>
                        <span className={`block text-xs ${muted}`}>{new Date(l.created_at).toLocaleDateString('vi-VN')}</span>
                      </td>
                      <td className={`${cell} truncate`} title={l.actor ?? undefined}>
                        {l.actor ?? 'Hệ thống'}
                      </td>
                      <td className={cell}>
                        <Activity action={l.action} text={label(l.action)} />
                      </td>
                      <td className={cell}>{moduleOf(l.action)}</td>
                      <td className={`${cell} truncate font-medium text-[color:var(--ad-primary,#1d8fe1)]`} title={l.target}>
                        {short(l.target)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3">
              <p className={`text-xs ${muted}`} title="Chỉ gồm 300 thao tác gần nhất">
                Hiển thị {(page - 1) * SIZE + 1} – {Math.min(items.length, page * SIZE)} trong {items.length} kết quả
              </p>
              <nav aria-label="Phân trang" className="flex items-center gap-1.5">
                <button type="button" aria-label="Trang trước" className={step} disabled={page <= 1} onClick={() => go(page - 1)}>
                  <ChevronLeft className="h-4 w-4" aria-hidden />
                </button>
                {numbers.map((n, x) => (
                  <Fragment key={n}>
                    {x > 0 && n - numbers[x - 1] > 1 && <span className={muted}>…</span>}
                    <button
                      type="button"
                      aria-current={n === page ? 'page' : undefined}
                      onClick={() => go(n)}
                      className={n === page ? 'h-8 w-8 rounded-md bg-[var(--ad-primary,#1d8fe1)] text-sm font-semibold text-white' : step}
                    >
                      {n}
                    </button>
                  </Fragment>
                ))}
                <button type="button" aria-label="Trang sau" className={step} disabled={page >= pages} onClick={() => go(page + 1)}>
                  <ChevronRight className="h-4 w-4" aria-hidden />
                </button>
              </nav>
            </div>
          </>
        )}
      </section>
    </>
  );
}
