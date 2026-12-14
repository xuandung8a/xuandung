/** Kiểm duyệt ảnh: hàng chờ, xem ảnh đầu ra và ảnh gốc, phê duyệt hoặc từ chối kèm lý do, lịch sử. */
import { useEffect, useState } from 'react';
import { CircleCheck, Eye, EyeOff, PencilRuler, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { api } from '../../lib/backend';
import { fileUrl } from '../staff/store';
import { num } from '../dashboard/ui';
import { ListState, Pager, useDebounced, useServerList } from './list';
import { toast } from './toast';
import { useCan } from './useCan';
import { useDateRange } from './DateRange';
import { Stat } from './PaymentsPage';

type Verdict = 'approved' | 'rejected' | 'redo';
interface Item {
  id: string;
  order_code: string | null;
  doc_name: string;
  size_label: string;
  created_at: string;
  edited_at: string | null;
  expires_at: string;
  owner_email: string | null;
  contact: string | null;
  verdict: Verdict | null;
  reason: string | null;
  note: string | null;
  reviewed_at: string | null;
  reviewer_email: string | null;
  reviews: number;
}

const VERDICT = {
  approved: ['Đạt', 'bg-emerald-700'],
  rejected: ['Không đạt', 'bg-red-700'],
  redo: ['Cần chỉnh lại', 'bg-amber-600'],
} as const;
const REASON: Record<string, string> = {
  blurry: 'Ảnh mờ',
  lighting: 'Ánh sáng chưa đạt',
  background: 'Nền chưa sạch',
  edges: 'Viền tóc, vai bị lỗi',
  face: 'Khuôn mặt chưa đạt',
  size: 'Sai kích thước hoặc tỉ lệ',
  other: 'Lý do khác',
  customer: 'Khách yêu cầu sửa',
};
const TABS = [
  ['all', 'Tất cả'],
  ['pending', 'Chờ kiểm duyệt'],
  ['approved', 'Đạt'],
  ['redo', 'Cần chỉnh lại'],
  ['rejected', 'Không đạt'],
] as const;
/** Chưa có kênh nhắn tin trong hệ thống: có email thì mở thư soạn sẵn, có số điện thoại thì hiện số để gọi hoặc nhắn. */
function Retake({ item }: { item: Item }) {
  const to = item.contact ?? item.owner_email;
  if (!to) return <span className="block text-xs text-[color:var(--ad-muted,#64748b)]">Khách không để lại liên hệ</span>;
  const link = 'block break-all text-xs font-semibold text-[color:var(--ad-primary,#1d8fe1)] hover:underline';
  if (!to.includes('@'))
    return (
      <a href={`tel:${to}`} className={link}>
        Báo chụp lại: {to}
      </a>
    );
  const subject = `PixaID: vui lòng chụp lại ảnh${item.order_code ? ` cho đơn ${item.order_code}` : ''}`;
  const body = `Chào bạn,\n\nẢnh ${item.doc_name} ${item.size_label} chưa đạt yêu cầu. Bạn vui lòng chụp lại và tải lên giúp PixaID.\n\nCảm ơn bạn.`;
  return (
    <a href={`mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`} className={link}>
      Gửi email báo chụp lại
    </a>
  );
}
const when = (s: string) => new Date(s).toLocaleString('vi-VN');

/** again: ảnh đã sửa xong, đang chờ duyệt lại; gộp vào một huy hiệu cho gọn. */
const Badge = ({ verdict, again }: { verdict: Verdict | null; again?: boolean }) => (
  <span className={`inline-flex whitespace-nowrap rounded px-2 py-1 text-[11px] font-bold uppercase leading-none tracking-wide text-white ${verdict ? VERDICT[verdict][1] : again ? 'bg-violet-600' : 'bg-slate-500'}`}>
    {verdict ? VERDICT[verdict][0] : again ? 'Chờ duyệt lại' : 'Chờ kiểm duyệt'}
  </span>
);

function Thumb({ id, label }: { id: string; label: string }) {
  const [failed, setFailed] = useState(false);
  return failed ? (
    <span className="flex h-14 w-11 items-center justify-center rounded bg-[var(--ad-accent,#f1f5f9)] text-[10px] text-[color:var(--ad-muted,#64748b)]">Không có</span>
  ) : (
    <img src={fileUrl(id, 'result')} alt={label} loading="lazy" onError={() => setFailed(true)} className="h-14 w-11 rounded bg-[var(--ad-accent,#f1f5f9)] object-cover" />
  );
}

function Review({ item, onClose, onDone }: { item: Item; onClose: () => void; onDone: () => void }) {
  const can = useCan();
  const [original, setOriginal] = useState(false);
  const [verdict, setVerdict] = useState<Verdict>('approved');
  const [reason, setReason] = useState('');
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);
  const [zoom, setZoom] = useState<{ src: string; caption: string } | null>(null);
  useEffect(() => {
    // đang phóng to ảnh thì Esc chỉ đóng ảnh, chưa đóng hộp kiểm duyệt
    const key = (e: KeyboardEvent) => e.key === 'Escape' && (zoom ? setZoom(null) : onClose());
    document.addEventListener('keydown', key);
    return () => document.removeEventListener('keydown', key);
  }, [onClose, zoom]);

  const submit = async () => {
    if (verdict !== 'approved' && !reason) return toast('Hãy chọn lý do.', 'err');
    setBusy(true);
    try {
      await api(`/admin/quality/${item.id}`, 'POST', { verdict, reason, note });
      toast(`Đã ghi nhận: ${VERDICT[verdict][0]}.`);
      window.dispatchEvent(new Event('pixaid:changed'));
      onDone();
    } catch (e) {
      toast((e as Error).message, 'err');
      setBusy(false);
    }
  };

  const line = 'border-[color:var(--ad-border,#e2e8f0)]';
  const input = `w-full rounded border ${line} bg-white px-3 text-sm outline-none focus:border-[color:var(--ad-primary,#1d8fe1)]`;
  const heading = 'mb-2 text-xs font-bold uppercase text-[color:var(--ad-muted,#64748b)]';
  const photo = (kind: 'original' | 'result' | 'edited', caption: string) => (
    <figure className="flex min-h-0 min-w-0 flex-1 flex-col">
      <div className="flex min-h-0 flex-1 items-center justify-center">
        <button type="button" aria-label={`Phóng to ${caption}`} title="Bấm để phóng to" className="cursor-zoom-in" onClick={() => setZoom({ src: fileUrl(item.id, kind), caption })}>
          <img src={fileUrl(item.id, kind)} alt={caption} className={`max-h-[60vh] max-w-full border ${line} bg-white object-contain`} />
        </button>
      </div>
      <figcaption className="mt-2 text-center text-xs text-[color:var(--ad-muted,#64748b)]">{caption}</figcaption>
    </figure>
  );
  const ACTIVE = { approved: 'border-emerald-700 bg-emerald-700', redo: 'border-amber-600 bg-amber-600', rejected: 'border-red-700 bg-red-700' };

  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-900/50 p-4" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      {zoom && (
        <div role="dialog" aria-modal="true" aria-label={zoom.caption} className="fixed inset-0 z-50 flex cursor-zoom-out items-center justify-center bg-slate-950/90 p-4" onClick={() => setZoom(null)}>
          {/* kéo ảnh lên gần hết màn hình, kể cả khi file nhỏ hơn */}
          <img src={zoom.src} alt={zoom.caption} className="h-[92vh] w-full object-contain" />
          <button type="button" autoFocus aria-label="Đóng ảnh phóng to" className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded bg-white/15 text-white hover:bg-white/30">
            <X className="h-5 w-5" aria-hidden />
          </button>
        </div>
      )}
      <div role="dialog" aria-modal="true" aria-label={`Kiểm duyệt ảnh ${item.id}`} className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-md bg-white shadow-2xl">
        <div className="flex items-center gap-3 bg-[var(--ad-primary,#1d8fe1)] px-4 py-2.5 text-white">
          <h3 className="truncate text-sm font-bold uppercase">
            {item.doc_name} · {item.size_label}
          </h3>
          <button type="button" aria-label="Đóng" onClick={onClose} className="ml-auto flex h-7 w-7 shrink-0 items-center justify-center rounded hover:bg-white/20">
            <X className="h-4 w-4" aria-hidden />
          </button>
        </div>

        {/* ảnh bên trái, thao tác bên phải để không phải cuộn mới thấy nút lưu */}
        <div className="grid min-h-0 flex-1 overflow-y-auto md:grid-cols-[minmax(0,1fr)_340px] md:overflow-hidden">
          <div className="flex min-h-0 flex-col gap-2 bg-[var(--ad-accent,#f1f5f9)] p-4">
            <div className="flex min-h-0 flex-1 gap-3">
              {original && photo('original', 'Ảnh gốc')}
              {photo(item.edited_at ? 'edited' : 'result', item.edited_at ? 'Ảnh đã sửa' : 'Ảnh đầu ra')}
            </div>
            {can('images.photos') && (
              <button
                type="button"
                aria-pressed={original}
                onClick={() => setOriginal((v) => !v)}
                className={`mx-auto inline-flex h-8 shrink-0 items-center gap-1.5 rounded border ${line} bg-white px-3 text-[13px] font-semibold hover:bg-sky-50`}
              >
                {original ? <EyeOff className="h-4 w-4" aria-hidden /> : <Eye className="h-4 w-4" aria-hidden />}
                {original ? 'Ẩn ảnh gốc' : 'So sánh với ảnh gốc'}
              </button>
            )}
          </div>

          <div className={`min-h-0 space-y-4 border-l ${line} p-4 md:overflow-y-auto`}>
            <table className="w-full table-fixed border-collapse text-xs">
              <tbody>
                {(
                  [
                    ['Trạng thái', <Badge verdict={item.verdict} again={Boolean(item.edited_at)} />],
                    ['Khách hàng', item.owner_email ?? 'Khách vãng lai'],
                    ['Liên hệ', item.contact ?? '–'],
                    ['Mã đơn', item.order_code ?? '–'],
                    ['Tạo lúc', when(item.created_at)],
                    ...(item.edited_at ? [['Sửa lúc', when(item.edited_at)] as const] : []),
                  ] as const
                ).map(([k, v]) => (
                  <tr key={k}>
                    <th scope="row" className={`w-24 border ${line} bg-[var(--ad-accent,#f1f5f9)] px-2.5 py-1.5 text-left font-semibold`}>
                      {k}
                    </th>
                    <td className={`break-words border ${line} px-2.5 py-1.5 font-medium`}>{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>

            {can('quality.update') && (
              <div>
                <h4 className={heading}>Kết quả kiểm duyệt</h4>
                <div role="radiogroup" aria-label="Kết quả kiểm duyệt" className="grid grid-cols-3 gap-1.5">
                  {(['approved', 'redo', 'rejected'] as const).map((v) => (
                    <button
                      key={v}
                      type="button"
                      role="radio"
                      aria-checked={verdict === v}
                      onClick={() => setVerdict(v)}
                      className={`h-9 whitespace-nowrap rounded border text-[13px] font-semibold ${verdict === v ? `${ACTIVE[v]} text-white` : `${line} hover:bg-[var(--ad-accent,#f1f5f9)]`}`}
                    >
                      {VERDICT[v][0]}
                    </button>
                  ))}
                </div>
                {verdict !== 'approved' && (
                  <select aria-label="Lý do không đạt" className={`${input} mt-2 h-9`} value={reason} onChange={(e) => setReason(e.target.value)}>
                    <option value="">Chọn lý do…</option>
                    {Object.entries(REASON).map(([v, label]) => (
                      <option key={v} value={v}>
                        {label}
                      </option>
                    ))}
                  </select>
                )}
                <textarea
                  aria-label="Ghi chú"
                  maxLength={300}
                  rows={2}
                  placeholder="Ghi chú (không bắt buộc)"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  className={`${input} mt-2 py-2`}
                />
                {verdict === 'redo' && (
                  <p className="mt-1 text-xs text-[color:var(--ad-muted,#64748b)]">
                    Ảnh chuyển sang{' '}
                    <Link to="/nhan-vien" className="font-medium underline">
                      trang sửa ảnh <PencilRuler className="inline h-3 w-3" aria-hidden />
                    </Link>
                    , sửa xong sẽ quay lại đây chờ duyệt.
                  </p>
                )}
                {item.verdict === 'rejected' && <Retake item={item} />}
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => void submit()}
                  className="mt-2 h-9 w-full rounded bg-[var(--ad-primary,#1d8fe1)] text-[13px] font-semibold text-white hover:brightness-95 disabled:opacity-40"
                >
                  Lưu kết quả
                </button>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}

export function QualityPage() {
  const [status, setStatus] = useState('all');
  const [q, setQ] = useState('');
  const { range, picker } = useDateRange();
  const filters = { status, q: useDebounced(q.trim()), ...range };
  const { data, error, loading, page, setPage, reload } = useServerList<Item>('/admin/quality', filters, 5);
  const [opened, setOpened] = useState<Item | null>(null);
  const sum = data?.summary;
  const count: Record<string, number | undefined> = { pending: sum?.pending, approved: sum?.approved, redo: sum?.redo, rejected: sum?.rejected };

  const cell = 'border border-[color:var(--ad-border,#e2e8f0)] px-3 py-2.5 text-center align-middle';
  const empty = data && !data.items.length && !loading && !error;
  return (
    <>
      {picker}
      {sum && (
        <div className="mb-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <Stat title="Chờ kiểm duyệt" value={num(sum.pending)} color="#ffc750" />
          <Stat title="Đạt" value={num(sum.approved)} color="#25d5f2" />
          <Stat title="Cần chỉnh / không đạt" value={num(sum.redo + sum.rejected)} color="#ff407b" />
          <Stat title="Chờ trung bình" value={`${num(sum.avg_wait_hours)} giờ`} color="#5969ff" />
        </div>
      )}
      <section className="border-t-[3px] border-[color:var(--ad-primary,#1d8fe1)] bg-white shadow-sm">
        <div className="flex flex-wrap items-center gap-2 border-b border-[color:var(--ad-border,#e2e8f0)] px-4 py-3">
          <select
            aria-label="Trạng thái kiểm duyệt"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="h-9 w-48 rounded border border-[color:var(--ad-border,#e2e8f0)] bg-white px-2 text-sm outline-none focus:border-[color:var(--ad-primary,#1d8fe1)]"
          >
            {TABS.map(([v, label]) => (
              <option key={v} value={v}>
                {count[v] === undefined ? label : `${label} (${num(count[v]!)})`}
              </option>
            ))}
          </select>
          <input
            aria-label="Tìm ảnh"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Nhập khách, mã đơn, mã ảnh"
            className="ml-auto h-9 w-60 rounded border border-[color:var(--ad-border,#e2e8f0)] bg-white px-3 text-sm outline-none focus:border-[color:var(--ad-primary,#1d8fe1)]"
          />
        </div>
        <div className="p-4">
          {empty ? (
            <div className="flex flex-col items-center gap-2 border border-dashed border-[color:var(--ad-border,#e2e8f0)] py-14 text-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                <CircleCheck className="h-6 w-6" aria-hidden />
              </span>
              <p className="text-sm font-semibold">{status === 'pending' && !q ? 'Không còn ảnh nào chờ kiểm duyệt.' : 'Không có ảnh nào khớp bộ lọc.'}</p>
            </div>
          ) : (
            <ListState loading={loading} error={error} data={data} empty="Không có ảnh nào khớp bộ lọc.">
              {(list) => (
                <>
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[860px] table-fixed border-collapse text-[13px]">
                      <colgroup>
                        {['6%', '9%', '18%', '16%', '16%', '11%', '13%', '11%'].map((width, i) => (
                          <col key={i} style={{ width }} />
                        ))}
                      </colgroup>
                      <thead className="bg-emerald-600 text-white">
                        <tr>
                          {['STT', 'Hình ảnh', 'Loại ảnh', 'Khách hàng', 'Mã đơn', 'Ngày tạo', 'Kết quả', 'Tác vụ'].map((h) => (
                            <th key={h} className="h-11 border border-white/25 px-2 text-center text-xs font-semibold uppercase">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {list.items.map((it, n) => (
                          <tr key={it.id} className="transition-colors even:bg-[var(--ad-hover,#f8fafc)] hover:bg-sky-50">
                            <td className={cell}>
                              <span className="inline-block min-w-9 rounded-sm border border-[color:var(--ad-border,#e2e8f0)] bg-[var(--ad-accent,#f1f5f9)] px-2 py-1 font-semibold tabular-nums">
                                {(page - 1) * 5 + n + 1}
                              </span>
                            </td>
                            <td className={cell}>
                              <span className="inline-block">
                                <Thumb id={it.id} label={`${it.doc_name} ${it.size_label}`} />
                              </span>
                            </td>
                            <td className={cell}>
                              <span className="block truncate font-semibold text-[color:var(--ad-primary,#1d8fe1)]" title={it.doc_name}>
                                {it.doc_name}
                              </span>
                              <span className="block text-xs text-[color:var(--ad-muted,#64748b)]">{it.size_label}</span>
                            </td>
                            <td className={`${cell} truncate`} title={it.owner_email ?? undefined}>
                              {it.owner_email ?? 'Khách vãng lai'}
                            </td>
                            <td className={`${cell} whitespace-nowrap font-medium`} title={it.order_code ?? undefined}>
                              {it.order_code ?? '–'}
                            </td>
                            <td className={`${cell} tabular-nums`} title={when(it.created_at)}>
                              {new Date(it.created_at).toLocaleDateString('vi-VN')}
                            </td>
                            <td className={cell}>
                              <Badge verdict={it.verdict} again={Boolean(it.edited_at)} />
                              {it.reason && <span className="mt-1 block truncate text-xs text-[color:var(--ad-muted,#64748b)]">{REASON[it.reason]}</span>}
                              {it.verdict === 'rejected' && <Retake item={it} />}
                            </td>
                            <td className={cell}>
                              <button
                                type="button"
                                aria-label={`${it.verdict ? 'Xem' : 'Kiểm duyệt'} ảnh ${it.id}`}
                                onClick={() => setOpened(it)}
                                className={`inline-flex h-7 items-center gap-1 rounded px-2.5 text-xs font-semibold text-white hover:brightness-95 ${it.verdict ? 'bg-[var(--ad-primary,#1d8fe1)]' : 'bg-amber-500'}`}
                              >
                                {it.verdict ? <Eye className="h-3.5 w-3.5" aria-hidden /> : <PencilRuler className="h-3.5 w-3.5" aria-hidden />}
                                {it.verdict ? 'Xem' : 'Duyệt'}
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
          )}
        </div>
      </section>
      {opened && (
        <Review
          key={opened.id}
          item={opened}
          onClose={() => setOpened(null)}
          onDone={() => {
            setOpened(null);
            reload();
          }}
        />
      )}
    </>
  );
}
