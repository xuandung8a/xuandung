/**
 * Thư viện ảnh: lưới hoặc bảng, tìm và lọc phía máy chủ, hộp chi tiết có so sánh ảnh gốc và kết quả.
 * Ảnh thu nhỏ dùng ảnh kết quả; ảnh gốc chỉ tải khi admin bấm xem, và máy chủ ghi nhật ký mỗi lần mở.
 */
import { useEffect, useState, type ReactNode } from 'react';
import { Eye, Copy, Images, LayoutGrid, PencilRuler, Rows3, Trash2, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { api } from '../../lib/backend';
import { fileUrl, type FileName } from '../staff/store';
import { useCan } from './useCan';
import { ListState, Pager, useDebounced, useServerList } from './list';
import { toast } from './toast';
import { useDateRange } from './DateRange';
import { Stat } from './PaymentsPage';

export interface LibraryPhoto {
  id: string;
  owner: string | null;
  owner_email: string | null;
  contact?: string | null;
  order_code: string | null;
  doc_name: string;
  size_label: string;
  created_at: string;
  expires_at: string;
  edited_at: string | null;
  status: 'stored' | 'edited';
  files: Record<FileName, number | null>;
}

const when = (s: string) => new Date(s).toLocaleString('vi-VN');
const mb = (n: number | null) => (n === null ? '–' : n < 1024 ? `${n} B` : n < 1024 * 1024 ? `${(n / 1024).toFixed(0)} KB` : `${(n / 1024 / 1024).toFixed(1)} MB`);
const total = (f: LibraryPhoto['files']) => Object.values(f).reduce<number>((n, v) => n + (v ?? 0), 0);
const STATUS = {
  stored: ['Đang lưu', 'bg-blue-700'],
  edited: ['Đã sửa', 'bg-emerald-700'],
} as const;
const Badge = ({ status }: { status: LibraryPhoto['status'] }) => (
  <span className={`inline-flex whitespace-nowrap rounded px-2 py-1 text-[11px] font-bold uppercase leading-none tracking-wide text-white ${STATUS[status][1]}`}>{STATUS[status][0]}</span>
);

function Thumb({ photo, className }: { photo: LibraryPhoto; className: string }) {
  const [failed, setFailed] = useState(false);
  return failed || photo.files.result === null ? (
    <span className={`flex items-center justify-center bg-[var(--ad-accent,#f1f5f9)] text-[11px] text-[color:var(--ad-muted,#64748b)] ${className}`}>Không có ảnh</span>
  ) : (
    <img
      src={fileUrl(photo.id, 'result')}
      alt={`${photo.doc_name} ${photo.size_label}`}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`bg-[var(--ad-accent,#f1f5f9)] object-cover ${className}`}
    />
  );
}

export function ImagesPage({ initialOrder, initialStatus, onClearOrder }: { initialOrder: string; initialStatus: string; onClearOrder: () => void }) {
  const can = useCan();
  const [view, setView] = useState<'grid' | 'table'>('table');
  const [q, setQ] = useState('');
  const [status, setStatus] = useState(initialStatus);
  const { range, picker } = useDateRange();
  const [openId, setOpenId] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const search = useDebounced(q.trim());
  const params = { q: search, status, ...range, order: initialOrder };
  const { data, error, loading, page, setPage, reload } = useServerList<LibraryPhoto>('/admin/photos', params, 10);
  const opened = data?.items.find((p) => p.id === openId) ?? null;

  const remove = async (list: { id: string }[], question: string) => {
    if (!confirm(`${question} Không khôi phục lại được.`)) return false;
    setBusy(true);
    try {
      for (const p of list) await api(`/photos/${p.id}`, 'DELETE');
      toast(`Đã xóa ${list.length} ảnh.`);
      return true;
    } catch (e) {
      toast((e as Error).message, 'err');
      return false;
    } finally {
      setBusy(false);
      reload();
    }
  };
  const seg = (on: boolean) =>
    `inline-flex h-8 w-8 items-center justify-center ${on ? 'bg-[var(--ad-accent,#f1f5f9)] text-[color:var(--ad-fg,#0f172a)]' : 'bg-white text-[color:var(--ad-muted,#64748b)] hover:bg-[var(--ad-hover,#f8fafc)]'}`;
  const sum = data?.summary;
  const cell = 'border border-[color:var(--ad-border,#e2e8f0)] px-3 py-2.5 text-center align-middle';
  return (
    <>
      {picker}
      {sum && (
        <div className="mb-4 grid gap-4 sm:grid-cols-3">
          <Stat title="Tổng số ảnh" value={String(data!.total)} color="#5969ff" />
          <Stat title="Đang lưu" value={String(sum.stored ?? 0)} color="#25d5f2" />
          <Stat title="Đã sửa" value={String(sum.edited ?? 0)} color="#ffc750" />
        </div>
      )}
      <section className="border-t-[3px] border-[color:var(--ad-primary,#1d8fe1)] bg-white shadow-sm">
        <div className="flex flex-wrap items-center gap-2 border-b border-[color:var(--ad-border,#e2e8f0)] px-4 py-3">
          <select
            aria-label="Lọc trạng thái"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="h-9 w-48 rounded border border-[color:var(--ad-border,#e2e8f0)] bg-white px-2 text-sm outline-none focus:border-[color:var(--ad-primary,#1d8fe1)]"
          >
            {[['', 'Tất cả'], ...Object.entries(STATUS).map(([v, [label]]) => [v, label])].map(([v, label]) => (
              <option key={v} value={v}>
                {label}
              </option>
            ))}
          </select>
          <input
            aria-label="Tìm ảnh"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Nhập email, mã đơn, ID ảnh"
            className="ml-auto h-9 w-60 rounded border border-[color:var(--ad-border,#e2e8f0)] bg-white px-3 text-sm outline-none focus:border-[color:var(--ad-primary,#1d8fe1)]"
          />
          <div role="group" aria-label="Kiểu hiển thị" className="inline-flex overflow-hidden rounded border border-[color:var(--ad-border,#e2e8f0)]">
            <button type="button" aria-pressed={view === 'table'} aria-label="Dạng bảng" onClick={() => setView('table')} className={seg(view === 'table')}>
              <Rows3 className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-pressed={view === 'grid'}
              aria-label="Dạng lưới"
              onClick={() => setView('grid')}
              className={`${seg(view === 'grid')} border-l border-[color:var(--ad-border,#e2e8f0)]`}
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
          </div>
        </div>
        <div className="p-4">
          {initialOrder && (
            <p className="mb-3 flex items-center gap-2 text-sm">
              Đang lọc theo đơn <b>{initialOrder}</b>
              <button type="button" onClick={onClearOrder} className="font-semibold hover:underline">
                Bỏ lọc
              </button>
            </p>
          )}
          {data && !data.items.length && !loading ? (
            <div className="flex flex-col items-center gap-2 rounded-lg border border-dashed border-[color:var(--ad-border,#e2e8f0)] py-12 text-center">
              <Images className="h-8 w-8 text-[color:var(--ad-muted,#64748b)]" aria-hidden />
              <p className="text-sm font-medium">Chưa có ảnh nào được duyệt đạt</p>
              <p className="text-xs text-[color:var(--ad-muted,#64748b)]">Ảnh xuất hiện sau khi được đánh giá "Đạt" ở Kiểm duyệt ảnh.</p>
            </div>
          ) : (
            <ListState loading={loading} error={error} data={data} empty="Không có ảnh nào khớp bộ lọc.">
              {(list) => (
                <>
                  {view === 'grid' ? (
                    <ul className="grid grid-cols-[repeat(auto-fill,minmax(170px,200px))] gap-4">
                      {list.items.map((p) => (
                        <li key={p.id}>
                          <button
                            type="button"
                            onClick={() => setOpenId(p.id)}
                            className="group w-full overflow-hidden rounded-xl border border-[color:var(--ad-border,#e2e8f0)] bg-white text-left shadow-xs transition hover:border-[color:var(--ad-primary,#1d8fe1)] hover:shadow-md"
                          >
                            <span className="relative block bg-[var(--ad-accent,#f1f5f9)]">
                              <Thumb photo={p} className="aspect-[3/4] w-full" />
                              <span className="absolute left-2 top-2 shadow-sm">
                                <Badge status={p.status} />
                              </span>
                              <span className="absolute right-2 top-2 rounded-md bg-slate-900/65 px-1.5 py-0.5 text-[11px] font-semibold text-white">{p.size_label}</span>
                              <span
                                aria-hidden
                                className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-1.5 bg-[var(--ad-primary,#1d8fe1)] py-2 text-xs font-semibold text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                              >
                                <Eye className="h-3.5 w-3.5" /> Xem chi tiết
                              </span>
                            </span>
                            <span className="block p-3">
                              <span className="block truncate text-[13px] font-semibold" title={p.doc_name}>
                                {p.doc_name}
                              </span>
                              <span className="mt-0.5 block truncate text-xs text-[color:var(--ad-muted,#64748b)]">{p.owner_email ?? 'Khách vãng lai'}</span>
                              <span className="mt-2 flex items-center justify-between gap-2 border-t border-[color:var(--ad-accent,#f1f5f9)] pt-2 text-[11px] tabular-nums text-[color:var(--ad-muted,#64748b)]">
                                <span className="truncate font-medium">{p.order_code ?? '–'}</span>
                                <span className="shrink-0" title={when(p.created_at)}>
                                  {new Date(p.created_at).toLocaleDateString('vi-VN')}
                                </span>
                              </span>
                            </span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="overflow-x-auto">
                      <table className="w-full min-w-[920px] table-fixed border-collapse text-[13px]">
                        <colgroup>
                          {['5%', '8%', '21%', '13%', '15%', '10%', '11%', '17%'].map((width, i) => (
                            <col key={i} style={{ width }} />
                          ))}
                        </colgroup>
                        <thead className="bg-[var(--ad-primary,#1d8fe1)] text-white">
                          <tr>
                            {['STT', 'Hình ảnh', 'Loại ảnh', 'Khách hàng', 'Mã đơn', 'Tải lên', 'Trạng thái', 'Tác vụ'].map((h) => (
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
                                <span className="inline-block min-w-9 rounded-sm border border-[color:var(--ad-border,#e2e8f0)] bg-[var(--ad-accent,#f1f5f9)] px-2 py-1 font-semibold tabular-nums">
                                  {(page - 1) * 10 + n + 1}
                                </span>
                              </td>
                              <td className={cell}>
                                <button type="button" aria-label={`Mở ảnh ${p.id}`} onClick={() => setOpenId(p.id)} className="inline-block">
                                  <Thumb photo={p} className="h-14 w-11 rounded" />
                                </button>
                              </td>
                              <td className={cell}>
                                <span className="block truncate font-semibold text-[color:var(--ad-primary,#1d8fe1)]" title={p.doc_name}>
                                  {p.doc_name}
                                </span>
                                <span className="block text-xs text-[color:var(--ad-muted,#64748b)]">{p.size_label}</span>
                              </td>
                              <td className={`${cell} truncate`} title={p.owner_email ?? undefined}>
                                {p.owner_email ?? 'Khách vãng lai'}
                              </td>
                              <td className={`${cell} truncate font-medium`} title={p.order_code ?? undefined}>
                                {p.order_code ?? '–'}
                              </td>
                              <td className={`${cell} tabular-nums`} title={`Tải lên ${when(p.created_at)}, hết hạn ${when(p.expires_at)}`}>
                                {new Date(p.created_at).toLocaleDateString('vi-VN')}
                              </td>
                              <td className={cell}>
                                <Badge status={p.status} />
                              </td>
                              <td className={cell}>
                                <div className="flex justify-center gap-1.5">
                                  <button
                                    type="button"
                                    aria-label={`Xem ảnh ${p.id}`}
                                    onClick={() => setOpenId(p.id)}
                                    className="inline-flex h-7 items-center gap-1 rounded bg-[var(--ad-primary,#1d8fe1)] px-2.5 text-xs font-semibold text-white hover:brightness-95"
                                  >
                                    <Eye className="h-3.5 w-3.5" aria-hidden /> Xem
                                  </button>
                                  {can('images.delete') && (
                                    <button
                                      type="button"
                                      aria-label={`Xóa ảnh ${p.id}`}
                                      disabled={busy}
                                      onClick={() => void remove([p], `Xóa vĩnh viễn ảnh ${p.id.slice(0, 8)}?`)}
                                      className="inline-flex h-7 items-center gap-1 rounded bg-red-600 px-2.5 text-xs font-semibold text-white hover:brightness-95 disabled:opacity-40"
                                    >
                                      <Trash2 className="h-3.5 w-3.5" aria-hidden /> Xóa
                                    </button>
                                  )}
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                  <Pager page={page} total={list.total} onPage={setPage} size={10} />
                </>
              )}
            </ListState>
          )}
        </div>
      </section>

      {opened && (
        <Detail photo={opened} busy={busy} onClose={() => setOpenId(null)} onDelete={async () => (await remove([opened], `Xóa vĩnh viễn ảnh ${opened.id.slice(0, 8)}?`)) && setOpenId(null)} />
      )}
    </>
  );
}

function Detail({ photo, busy, onClose, onDelete }: { photo: LibraryPhoto; busy: boolean; onClose: () => void; onDelete: () => void }) {
  const can = useCan();
  const navigate = useNavigate();
  // null = chưa mở ô ghi yêu cầu của khách
  const [request, setRequest] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const sendRequest = async () => {
    setSending(true);
    try {
      await api(`/admin/quality/${photo.id}`, 'POST', { verdict: 'redo', reason: 'customer', note: request });
      toast('Đã chuyển ảnh sang trang sửa ảnh.');
      navigate('/nhan-vien');
    } catch (e) {
      toast((e as Error).message, 'err');
      setSending(false);
    }
  };
  // ảnh gốc chỉ tải khi admin chủ động xem
  const [picked, setView] = useState<FileName | 'compare' | null>(null);
  useEffect(() => {
    const key = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', key);
    return () => document.removeEventListener('keydown', key);
  }, [onClose]);
  const line = 'border-[color:var(--ad-border,#e2e8f0)]';
  const muted = 'text-[color:var(--ad-muted,#64748b)]';
  const names: Record<FileName | 'compare', string> = { compare: 'So sánh', result: 'Kết quả', edited: 'Đã sửa', original: 'Ảnh gốc', cutout: 'Tách nền' };
  const original = can('images.photos') && photo.files.original !== null;
  const views: (FileName | 'compare')[] = [
    ...(original ? (['compare'] as const) : []),
    ...(['result', 'edited'] as const).filter((f) => photo.files[f] !== null),
    ...(original ? (['original'] as const) : []),
  ];
  // mở popup là vào thẳng thẻ đầu tiên
  const view = picked ?? views[0] ?? 'result';
  const shown: FileName[] = view === 'compare' ? ['original', photo.files.edited !== null ? 'edited' : 'result'] : [view];
  const daysLeft = Math.ceil((new Date(photo.expires_at).getTime() - Date.now()) / 86_400_000);
  const copy = (value: string) =>
    navigator.clipboard.writeText(value).then(
      () => toast('Đã sao chép.'),
      () => toast('Không sao chép được.', 'err'),
    );
  const code = (value: string, text: string) => (
    <button type="button" onClick={() => void copy(value)} title="Bấm để sao chép" className="inline-flex items-center gap-1.5 hover:text-[color:var(--ad-primary,#1d8fe1)]">
      {text} <Copy className="h-3.5 w-3.5 opacity-50" aria-hidden />
    </button>
  );
  const rows: [string, ReactNode][] = [
    ['Trạng thái', <Badge status={photo.status} />],
    ['Khổ ảnh', photo.size_label],
    ['Khách hàng', photo.owner_email ?? 'Khách vãng lai'],
    ['SĐT / liên hệ', photo.contact ?? 'Khách không để lại'],
    ['Đơn hàng', photo.order_code ? code(photo.order_code, photo.order_code) : '–'],
    ['Mã ảnh', code(photo.id, photo.id.slice(0, 8))],
    ['Tải lên', when(photo.created_at)],
    ...(photo.edited_at ? [['Sửa lần cuối', when(photo.edited_at)] as [string, ReactNode]] : []),
    ['Dung lượng', mb(total(photo.files))],
    ['Hạn lưu', <span className={daysLeft > 3 ? '' : 'text-amber-700'}>{daysLeft > 0 ? `${new Date(photo.expires_at).toLocaleDateString('vi-VN')} (còn ${daysLeft} ngày)` : 'Đã quá hạn'}</span>],
  ];
  const cell = `border ${line} px-2.5 py-1.5 align-middle`;
  const solid = 'inline-flex h-8 items-center gap-1.5 rounded px-3 text-[13px] font-semibold text-white hover:brightness-95 disabled:opacity-40';
  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-900/50 p-4" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div role="dialog" aria-modal="true" aria-label={`Chi tiết ảnh ${photo.id}`} className="flex max-h-[92vh] w-full max-w-[760px] flex-col overflow-hidden rounded-md bg-white shadow-2xl">
        <header className="flex items-center gap-3 bg-[var(--ad-primary,#1d8fe1)] px-4 py-2.5 text-white">
          <h3 className="truncate text-sm font-bold uppercase">{photo.doc_name}</h3>
          <button type="button" aria-label="Đóng" onClick={onClose} className="ml-auto flex h-7 w-7 items-center justify-center rounded hover:bg-white/20">
            <X className="h-4 w-4" />
          </button>
        </header>

        <div className="grid min-h-0 flex-1 gap-4 overflow-y-auto p-4 sm:grid-cols-[minmax(0,1fr)_290px]">
          <div className="flex min-w-0 flex-col">
            <div role="tablist" aria-label="Bản ảnh" className="flex gap-1.5">
              {views.map((v) => (
                <button
                  key={v}
                  type="button"
                  role="tab"
                  aria-selected={view === v}
                  onClick={() => setView(v)}
                  className={`h-8 rounded border px-3 text-xs font-semibold ${view === v ? 'border-[color:var(--ad-primary,#1d8fe1)] bg-[var(--ad-primary,#1d8fe1)] text-white' : `${line} ${muted} hover:bg-[var(--ad-accent,#f1f5f9)]`}`}
                >
                  {names[v]}
                </button>
              ))}
            </div>
            <div className={`mt-2 flex flex-1 items-center justify-center gap-3 border ${line} bg-[var(--ad-hover,#f8fafc)] p-3`}>
              {shown.map((name) => (
                <figure key={name} className={`min-w-0 border ${line} bg-white p-1 shadow-sm`}>
                  <img src={fileUrl(photo.id, name)} alt={names[name]} className="block max-h-[44vh] w-auto max-w-full object-contain" />
                  <figcaption className={`pt-1 text-center text-xs font-semibold ${muted}`}>{names[name]}</figcaption>
                </figure>
              ))}
            </div>
          </div>

          <table className="h-full w-full table-fixed border-collapse text-xs">
            <tbody>
              {rows.map(([label, value]) => (
                <tr key={label}>
                  <th scope="row" className={`${cell} w-[92px] bg-[var(--ad-accent,#f1f5f9)] text-left font-semibold`}>
                    {label}
                  </th>
                  <td className={`${cell} break-words font-medium`}>{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {request !== null && (
          <div className={`border-t ${line} px-4 py-3`}>
            <label className="block text-xs font-semibold">
              Khách yêu cầu sửa gì?
              <textarea
                autoFocus
                rows={2}
                maxLength={300}
                value={request}
                onChange={(e) => setRequest(e.target.value)}
                placeholder="Ví dụ: đổi nền sang xanh, chỉnh lại cổ áo"
                className={`mt-1 block w-full rounded border ${line} bg-white px-3 py-2 text-[13px] font-normal outline-none focus:border-[color:var(--ad-primary,#1d8fe1)]`}
              />
            </label>
            <div className="mt-2 flex items-center gap-2">
              <p className={`mr-auto text-xs ${muted}`}>Ảnh rời Thư viện cho đến khi được sửa và duyệt đạt lại.</p>
              <button type="button" onClick={() => setRequest(null)} className={`h-8 rounded border ${line} bg-white px-3 text-[13px] font-semibold`}>
                Hủy
              </button>
              <button type="button" disabled={sending || !request.trim()} onClick={() => void sendRequest()} className={`${solid} bg-amber-500`}>
                Gửi đi sửa
              </button>
            </div>
          </div>
        )}

        <footer className={`flex flex-wrap items-center gap-2 border-t ${line} bg-[var(--ad-hover,#f8fafc)] px-4 py-2.5`}>
          <p className={`mr-auto text-xs ${muted}`}>{(view === 'original' || view === 'compare') && 'Mỗi lần mở ảnh gốc đều được ghi vào Nhật ký hoạt động.'}</p>
          {can('quality.update') && (
            <button type="button" aria-expanded={request !== null} onClick={() => setRequest((r) => r ?? '')} className={`${solid} bg-amber-500`}>
              <PencilRuler className="h-3.5 w-3.5" aria-hidden /> Khách yêu cầu sửa
            </button>
          )}
          {can('images.delete') && (
            <button type="button" disabled={busy} onClick={onDelete} className={`${solid} bg-red-600`}>
              <Trash2 className="h-3.5 w-3.5" aria-hidden /> Xóa ảnh
            </button>
          )}
          <button type="button" onClick={onClose} className={`inline-flex h-8 items-center rounded border ${line} bg-white px-3 text-[13px] font-semibold hover:bg-[var(--ad-accent,#f1f5f9)]`}>
            Đóng
          </button>
        </footer>
      </div>
    </div>
  );
}
