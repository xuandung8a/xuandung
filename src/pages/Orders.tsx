/**
 * Giỏ hàng: các đơn đã đặt trên trình duyệt này (lưu trong localStorage) và, khi đã đăng nhập, cả đơn gắn với tài khoản.
 * Trạng thái luôn hỏi máy chủ nên không bao giờ cũ; xóa dữ liệu trình duyệt thì danh sách trên máy mất, đơn của tài khoản vẫn còn.
 */
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BadgeCheck, Check, ChevronDown, ClipboardCheck, Mail, MapPin, Phone, Printer, Truck, Wallet, Clock, Download, FileImage, Loader2, PackageOpen, QrCode, User } from 'lucide-react';
import { api, backendReady, useAccount } from '../lib/backend';
import { BankTransfer } from '../features/upload/BankTransfer';
import { fmt, loadLocalOrders } from '../features/upload/orderUtils';
import { PLANS } from '../features/upload/wizard';

interface Row {
  code: string;
  docName: string;
  sizeLabel: string;
  plan: keyof typeof PLANS;
  qty: number;
  total: number;
  status: string;
  createdAt: string;
  photoId?: string;
  secondsLeft?: number;
  verdict?: 'pending' | 'approved' | 'rejected';
  payment?: 'bank' | 'cod';
  delivery?: 'digital' | 'print';
  address?: string | null;
  notes?: string | null;
  fulfillment?: 'printed' | 'shipping' | 'delivered' | null;
}

const when = (iso: string) => {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? '' : d.toLocaleString('vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit', year: 'numeric' });
};

type Tone = 'amber' | 'blue' | 'green' | 'red' | 'slate';
const TONE: Record<Tone, { chip: string; dot: string; bar: string }> = {
  amber: { chip: 'bg-amber-50 text-amber-800 ring-amber-200', dot: 'bg-amber-500', bar: 'bg-amber-400' },
  blue: { chip: 'bg-[#EEF3FF] text-[#1D4ED8] ring-[#C9D9FF]', dot: 'bg-[#1D4ED8]', bar: 'bg-[#1D4ED8]' },
  green: { chip: 'bg-emerald-50 text-emerald-800 ring-emerald-200', dot: 'bg-emerald-500', bar: 'bg-emerald-500' },
  red: { chip: 'bg-red-50 text-red-800 ring-red-200', dot: 'bg-red-500', bar: 'bg-red-500' },
  slate: { chip: 'bg-slate-100 text-slate-600 ring-slate-200', dot: 'bg-slate-400', bar: 'bg-slate-300' },
};

type Group = 'all' | 'pending' | 'working' | 'done';
const groupOf = (r: Row): Exclude<Group, 'all'> | 'other' => {
  if (r.status === 'pending') return 'pending';
  if (r.status === 'cancelled' || r.status === 'refunded' || r.verdict === 'rejected') return 'other';
  return r.verdict === 'approved' ? 'done' : 'working';
};
const GROUPS: { id: Group; label: string }[] = [
  { id: 'all', label: 'Tất cả' },
  { id: 'pending', label: 'Chờ thanh toán' },
  { id: 'working', label: 'Đang xử lý' },
  { id: 'done', label: 'Hoàn tất' },
];

function state(r: Row): { label: string; tone: Tone } {
  if (r.status === 'cancelled') return { label: 'Đã hủy', tone: 'slate' };
  if (r.status === 'refunded') return { label: 'Đã hoàn tiền', tone: 'slate' };
  if (r.status === 'pending') return r.payment === 'cod' ? { label: 'Thu tiền khi giao', tone: 'blue' } : { label: 'Chờ thanh toán', tone: 'amber' };
  if (r.verdict === 'approved') return { label: 'Ảnh đã đạt', tone: 'green' };
  if (r.verdict === 'rejected') return { label: 'Ảnh chưa đạt', tone: 'red' };
  return { label: 'Đang kiểm tra ảnh', tone: 'blue' };
}

function Countdown({ from }: { from: number }) {
  const [left, setLeft] = useState(from);
  useEffect(() => {
    const end = Date.now() + from * 1000;
    setLeft(from);
    const t = window.setInterval(() => setLeft(Math.max(0, Math.round((end - Date.now()) / 1000))), 1000);
    return () => window.clearInterval(t);
  }, [from]);
  return <span className="tabular-nums">{String(Math.floor(left / 60)).padStart(2, '0')}:{String(left % 60).padStart(2, '0')}</span>;
}

const noteOf = (n: string | null | undefined, re: RegExp) => n?.match(re)?.[1]?.trim() ?? '';

/** Thông tin giao hàng và tiến độ của đơn in, lấy từ dữ liệu đã lưu cùng đơn. */
function PrintDetail({ r }: { r: Row }) {
  const cod = r.payment === 'cod';
  const rows: [typeof User, string, string][] = [
    [User, 'Người nhận', noteOf(r.notes, /Người nhận:\s*([^|]+)/)],
    [Phone, 'Điện thoại', noteOf(r.notes, /SĐT(?:\/Zalo)?:\s*([^|]+)/)],
    [Mail, 'Email', noteOf(r.notes, /Email:\s*([^|]+)/)],
    [MapPin, 'Giao tới', r.address ?? ''],
    [Wallet, 'Thanh toán', cod ? 'Tiền mặt khi nhận hàng' : 'Chuyển khoản'],
  ];
  const f = r.fulfillment;
  const steps: [typeof Printer, string, boolean][] = [
    [ClipboardCheck, 'Xác nhận đơn', true],
    [BadgeCheck, 'Duyệt ảnh', r.verdict === 'approved'],
    [Printer, 'In ảnh', f === 'printed' || f === 'shipping' || f === 'delivered'],
    [Truck, f === 'shipping' ? 'Đang giao' : f === 'delivered' ? 'Đã giao' : 'Giao hàng', f === 'delivered'],
  ];
  const now = steps.findIndex(([, , d]) => !d);
  return (
    <div className="mx-3.5 mb-3.5 overflow-hidden rounded-[12px] border border-slate-200">
      <dl className="divide-y divide-slate-100 px-3.5">
        {rows.filter(([, , v]) => v).map(([Icon, label, v]) => (
          <div key={label} className="flex min-h-[38px] items-center justify-between gap-4 text-[13px]">
            <dt className="flex items-center gap-2 text-slate-500"><Icon className="h-4 w-4 text-slate-400" strokeWidth={1.7} aria-hidden />{label}</dt>
            <dd className="text-right font-medium text-slate-800">{v}</dd>
          </div>
        ))}
      </dl>
      <ol className="grid grid-cols-4 border-t border-slate-100 bg-[#FAFBFD] px-2 pb-3 pt-4">
        {steps.map(([Icon, label, done], i) => {
          const current = i === now;
          return (
            <li key={label} className="relative flex flex-col items-center text-center">
              {i < steps.length - 1 && (
                <span aria-hidden className={`absolute left-1/2 top-[17px] h-[2px] w-full ${done ? (steps[i + 1][2] ? 'bg-emerald-500' : 'bg-gradient-to-r from-emerald-500 to-[#BFD2FF]') : 'bg-slate-200'}`} />
              )}
              <span className={`relative z-10 flex h-9 w-9 items-center justify-center rounded-[11px] border ${done ? 'border-emerald-200 bg-emerald-50 text-emerald-600' : current ? 'border-[#1D4ED8] bg-white text-[#1D4ED8] shadow-[0_0_0_4px_rgba(29,78,216,0.10)]' : 'border-slate-200 bg-white text-slate-400'}`}>
                <Icon className="h-[18px] w-[18px]" strokeWidth={1.9} aria-hidden />
                {done && (
                  <span className="absolute -bottom-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#FAFBFD] bg-emerald-500 text-white">
                    <Check className="h-2.5 w-2.5" strokeWidth={4} aria-hidden />
                  </span>
                )}
              </span>
              <span className={`mt-2 text-[12px] leading-tight ${done ? 'font-semibold text-slate-800' : current ? 'font-semibold text-[#1D4ED8]' : 'text-slate-400'}`}>{label}</span>
              <span className={`mt-0.5 text-[10.5px] ${current ? 'text-[#1D4ED8]/80' : 'text-slate-400'}`}>{done ? 'Hoàn tất' : current ? 'Đang chờ' : 'Sắp tới'}</span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function OrderCard({ r, qr, onToggle }: { r: Row; qr: boolean; onToggle: () => void }) {
  const [info, setInfo] = useState(false);
  const printed = r.delivery === 'print' && r.status !== 'cancelled' && r.status !== 'refunded';
  const s = state(r);
  const t = TONE[s.tone];
  const cod = r.payment === 'cod';
  const waiting = r.status === 'pending' && !cod && (r.secondsLeft ?? 0) > 0;
  const approved = r.verdict === 'approved' && !!r.photoId;
  return (
    <li id={`order-${r.code}`} className="rounded-[18px] bg-white shadow-[0_10px_30px_-16px_rgba(15,23,42,0.28)]">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-3 p-3.5">
        <span className="flex h-[68px] w-[68px] shrink-0 items-center justify-center overflow-hidden rounded-[14px] bg-[#DCE8FF] text-[#1D4ED8]">
          {approved ? <img src={`/api/photos/${r.photoId}/delivery/file`} alt="" className="h-full w-full object-cover" /> : <FileImage className="h-7 w-7" strokeWidth={1.5} aria-hidden />}
        </span>
        <div className="min-w-0 flex-1 basis-[180px]">
          <p className="truncate text-[14.5px] font-semibold leading-tight text-slate-900">{r.docName}</p>
          <p className="mt-1 text-[12px] text-slate-400">{r.sizeLabel} · {PLANS[r.plan]?.name ?? r.plan} · {r.qty} {PLANS[r.plan]?.unit ?? ''}</p>
          <p className="mt-1 text-[12px] text-slate-400">
            <span className="font-semibold tracking-wide text-slate-600">{r.code}</span> · {when(r.createdAt)}
          </p>
        </div>
        <span className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-[11.5px] font-semibold ring-1 ring-inset ${t.chip}`}>
          <span aria-hidden className={`h-1.5 w-1.5 rounded-full ${t.dot}`} /> {s.label}
        </span>
        <p className="w-[104px] shrink-0 text-right text-[17px] font-bold tabular-nums text-slate-900">{fmt(r.total)}</p>
        <div className="flex w-[78px] shrink-0 justify-end gap-1.5">
          {printed && (
            <button type="button" onClick={() => setInfo((v) => !v)} aria-expanded={info} aria-label="Thông tin giao hàng" title="Thông tin giao hàng" className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-[#EEF3FF] text-[#1D4ED8] hover:bg-[#E2EBFF]">
              <Truck className="h-[18px] w-[18px]" aria-hidden />
            </button>
          )}
          {approved && (
            <a href={`/api/photos/${r.photoId}/delivery/file`} download={`pixaid-${r.code}.jpg`} aria-label="Tải ảnh" title="Tải ảnh" className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-[#EEF3FF] text-[#1D4ED8] transition-colors hover:bg-[#DCE8FF]">
              <Download className="h-[18px] w-[18px]" aria-hidden />
            </a>
          )}
          {waiting && (
            <button type="button" onClick={onToggle} aria-label={qr ? 'Ẩn mã QR' : 'Thanh toán bằng mã QR'} title={qr ? 'Ẩn mã QR' : 'Thanh toán bằng mã QR'} className="flex h-9 w-9 items-center justify-center rounded-[10px] bg-[#1D4ED8] text-white transition-colors hover:bg-[#1E40AF]">
              <QrCode className="h-[18px] w-[18px]" aria-hidden />
            </button>
          )}
        </div>
      </div>
      {(waiting || (r.status === 'pending' && !waiting) || r.verdict === 'rejected') && (
        <div className="mx-3.5 mb-3.5 rounded-[12px] bg-[#F4F6FA] px-3.5 py-2 text-[12.5px]">
          {waiting && (
            <span className="flex items-center gap-2 text-slate-600">
              <Clock className="h-3.5 w-3.5 text-amber-600" aria-hidden /> Đơn tự hủy sau <b className="text-slate-900"><Countdown from={r.secondsLeft ?? 0} /></b>
              <button type="button" onClick={onToggle} className="ml-auto font-semibold text-[#1D4ED8] hover:underline">{qr ? 'Ẩn mã QR' : 'Xem mã QR thanh toán'}</button>
            </span>
          )}
          {r.status === 'pending' && cod && <span className="text-slate-600">Thanh toán tiền mặt khi nhận hàng. Ảnh số hiện ở đây sau khi PixaID thu tiền.</span>}
          {r.status === 'pending' && !cod && !waiting && <span className="text-slate-600">Đơn đã quá hạn chờ thanh toán. Nếu bạn đã chuyển khoản, hãy liên hệ PixaID kèm mã đơn.</span>}
          {r.verdict === 'rejected' && <span className="text-red-800">Vui lòng liên hệ PixaID kèm mã đơn {r.code} để được hướng dẫn chụp lại.</span>}
        </div>
      )}
      {printed && info && <PrintDetail r={r} />}
      {waiting && qr && (
        <div className="px-3.5 pb-3.5">
          <BankTransfer code={r.code} total={r.total} secondsLeft={r.secondsLeft} />
        </div>
      )}
    </li>
  );
}

export function Orders() {
  const { user } = useAccount();
  const [rows, setRows] = useState<Row[] | null>(null);
  const [failed, setFailed] = useState(false);

  const load = useCallback(async () => {
    const local = loadLocalOrders();
    const byCode = new Map<string, Row>();
    for (const o of local) {
      byCode.set(o.code, { code: o.code, docName: o.docName, sizeLabel: o.sizeLabel, plan: o.plan, qty: o.qty, total: o.total, status: o.status === 'Đã thanh toán' ? 'paid' : 'pending', createdAt: o.createdAt, photoId: o.photoId, payment: o.payment, delivery: o.delivery, address: o.address, notes: o.notes });
    }
    if (!backendReady) {
      setRows([...byCode.values()]);
      return;
    }
    try {
      if (user) {
        for (const o of await api<Row[]>('/my-orders')) byCode.set(o.code, { ...byCode.get(o.code), ...o, photoId: o.photoId ?? byCode.get(o.code)?.photoId });
      }
      // trạng thái thật của từng đơn trên máy này
      await Promise.all(
        [...byCode.values()].map(async (r) => {
          try {
            const s = await api<{ status: string; total: number; payment?: 'bank' | 'cod'; fulfillment?: Row['fulfillment']; secondsLeft?: number }>(`/orders/${r.code}/status`);
            r.status = s.status;
            r.payment = s.payment ?? r.payment;
            r.fulfillment = s.fulfillment ?? r.fulfillment;
            r.total = s.total;
            r.secondsLeft = s.secondsLeft;
          } catch {
            /* đơn chưa tới được máy chủ: giữ nguyên bản trên máy */
          }
          if (r.photoId && (r.status === 'paid' || r.status === 'done')) {
            try {
              r.verdict = (await api<{ verdict: Row['verdict'] }>(`/photos/${r.photoId}/delivery`)).verdict;
            } catch {
              r.verdict = 'pending';
            }
          }
        }),
      );
      setFailed(false);
    } catch {
      setFailed(true);
    }
    setRows([...byCode.values()].sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt)));
  }, [user]);

  useEffect(() => {
    window.scrollTo(0, 0);
    void load();
    // đơn đang chờ thì hỏi lại để tự chuyển trạng thái
    const t = window.setInterval(() => void load(), 10000);
    return () => window.clearInterval(t);
  }, [load]);

  const [group, setGroup] = useState<Group>('all');
  const [openQr, setOpenQr] = useState<string | null>(null);
  const [sort, setSort] = useState<'new' | 'old' | 'price'>('new');
  const count = useMemo(() => rows?.length ?? 0, [rows]);
  const counts = useMemo(() => {
    const c: Record<Group, number> = { all: rows?.length ?? 0, pending: 0, working: 0, done: 0 };
    for (const r of rows ?? []) {
      const g = groupOf(r);
      if (g !== 'other') c[g] += 1;
    }
    return c;
  }, [rows]);
  const summary = useMemo(() => {
    const list = rows ?? [];
    const waitingRows = list.filter((r) => r.status === 'pending' && r.payment !== 'cod' && (r.secondsLeft ?? 0) > 0);
    return {
      waitingRows,
      waitingTotal: waitingRows.reduce((n, r) => n + r.total, 0),
      paidTotal: list.filter((r) => r.status === 'paid' || r.status === 'done').reduce((n, r) => n + r.total, 0),
    };
  }, [rows]);
  const payNow = () => {
    const first = summary.waitingRows[0];
    if (!first) return;
    setGroup('all');
    setOpenQr(first.code);
    window.setTimeout(() => document.getElementById(`order-${first.code}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 50);
  };
  const shown = useMemo(() => {
    const list = (rows ?? []).filter((r) => group === 'all' || groupOf(r) === group);
    const by = { new: (x: Row, y: Row) => +new Date(y.createdAt) - +new Date(x.createdAt), old: (x: Row, y: Row) => +new Date(x.createdAt) - +new Date(y.createdAt), price: (x: Row, y: Row) => y.total - x.total }[sort];
    return [...list].sort(by);
  }, [rows, group, sort]);

  return (
    <main className="min-h-screen bg-[#EEF1F6] px-4 pb-16 pt-[92px]">
      <div className="mx-auto max-w-[1120px] rounded-[28px] bg-white p-5 shadow-[0_24px_60px_-34px_rgba(15,23,42,0.35)] sm:p-8">
        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
          <section>
            <Link to="/upload" className="inline-flex h-9 items-center gap-2 rounded-[10px] border border-slate-200 bg-white px-3 text-[13px] font-medium text-slate-700 transition-colors hover:border-[#C9D9FF] hover:bg-[#F5F8FF] hover:text-[#1D4ED8]">
              <ArrowLeft className="h-4 w-4" aria-hidden /> Tạo thêm ảnh thẻ
            </Link>
            <div className="mt-6 flex flex-wrap items-start justify-between gap-4">
              <div className="min-w-0">
                <div className="flex items-center gap-3">
                  <h1 className="text-[26px] font-bold leading-none tracking-[-0.02em] text-slate-900">Đơn hàng của tôi</h1>
                  <span className="rounded-[8px] bg-[#EEF3FF] px-2 py-1 text-[12.5px] font-semibold tabular-nums text-[#1D4ED8]">{count} đơn</span>
                </div>
                <p className="mt-2.5 max-w-[460px] text-[13.5px] leading-relaxed text-slate-500">
                  {user ? 'Gồm đơn của tài khoản và các đơn đặt trên trình duyệt này.' : (
                    <>Các đơn đặt trên trình duyệt này. <Link to="/login" className="font-semibold text-[#1D4ED8] hover:underline">Đăng nhập</Link> để xem đơn ở mọi thiết bị.</>
                  )}
                </p>
              </div>
              <label className="relative inline-flex h-10 items-center gap-2 rounded-[10px] border border-slate-200 bg-white pl-3 pr-8 text-[12.5px] text-slate-500 transition-colors focus-within:border-[#1D4ED8] hover:border-slate-300">
                Sắp xếp
                <select value={sort} onChange={(e) => setSort(e.target.value as typeof sort)} className="h-full cursor-pointer appearance-none bg-transparent pr-1 text-[13px] font-semibold text-slate-900 outline-none">
                  <option value="new">Mới nhất</option>
                  <option value="old">Cũ nhất</option>
                  <option value="price">Giá cao nhất</option>
                </select>
                <ChevronDown className="pointer-events-none absolute right-2.5 h-4 w-4 text-slate-500" aria-hidden />
              </label>
            </div>
            <div aria-hidden className="mt-5 h-px bg-gradient-to-r from-slate-200 via-slate-100 to-transparent" />
            {failed && <p role="alert" className="mt-4 rounded-[12px] bg-amber-50 p-3 text-[13.5px] text-amber-800">Chưa lấy được trạng thái mới nhất từ PixaID. Danh sách có thể chưa cập nhật.</p>}

            {rows === null ? (
              <p className="mt-10 flex items-center justify-center gap-2 text-[14px] text-slate-500"><Loader2 className="h-4 w-4 animate-spin" aria-hidden /> Đang tải đơn hàng...</p>
            ) : count === 0 ? (
              <div className="mt-6 rounded-[20px] bg-[#F4F6FA] p-10 text-center">
                <PackageOpen className="mx-auto h-10 w-10 text-slate-400" strokeWidth={1.5} aria-hidden />
                <p className="mt-3 text-[16px] font-semibold text-slate-900">Chưa có đơn hàng nào</p>
                <p className="mt-1 text-[13.5px] text-slate-500">Đơn bạn đặt sẽ hiện ở đây, kể cả khi đã đóng trang.</p>
                <Link to="/upload" className="mt-5 inline-flex h-10 items-center rounded-[10px] bg-[#1D4ED8] px-5 text-[13.5px] font-semibold text-white hover:bg-[#1E40AF]">Tạo ảnh thẻ</Link>
              </div>
            ) : shown.length === 0 ? (
              <p className="mt-6 rounded-[16px] border border-dashed border-slate-300 p-8 text-center text-[13.5px] text-slate-500">Không có đơn nào trong mục này.</p>
            ) : (
              <ul className="mt-5 space-y-3.5">{shown.map((r) => <OrderCard key={r.code} r={r} qr={openQr === r.code} onToggle={() => setOpenQr(openQr === r.code ? null : r.code)} />)}</ul>
            )}
          </section>

          <aside className="rounded-[24px] bg-[#1D4ED8] p-5 text-white shadow-[0_24px_50px_-26px_rgba(29,78,216,0.8)] lg:sticky lg:top-[100px]">
            <div className="flex items-center justify-between">
              <h2 className="text-[17px] font-semibold">Tóm tắt đơn hàng</h2>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-[13px] font-semibold" aria-hidden>
                {user?.email ? user.email[0].toUpperCase() : <User className="h-4 w-4" />}
              </span>
            </div>
            <p className="mt-4 text-[11.5px] text-white/70">Lọc theo trạng thái</p>
            <div role="tablist" aria-label="Lọc đơn hàng" className="mt-2 grid grid-cols-2 gap-2">
              {GROUPS.map((g) => (
                <button
                  key={g.id}
                  type="button"
                  role="tab"
                  aria-selected={group === g.id}
                  onClick={() => setGroup(g.id)}
                  className={`rounded-[12px] border px-3 py-2.5 text-left transition-colors ${group === g.id ? 'border-white bg-white/20' : 'border-white/20 bg-white/5 hover:bg-white/10'}`}
                >
                  <span className="block text-[11.5px] text-white/75">{g.label}</span>
                  <span className="block text-[18px] font-bold tabular-nums">{counts[g.id]}</span>
                </button>
              ))}
            </div>
            <dl className="mt-5 space-y-2.5 border-t border-white/20 pt-4 text-[13.5px]">
              <div className="flex justify-between"><dt className="text-white/70">Đã thanh toán</dt><dd className="font-semibold tabular-nums">{fmt(summary.paidTotal)}</dd></div>
              <div className="flex justify-between"><dt className="text-white/70">Chờ thanh toán</dt><dd className="font-semibold tabular-nums">{fmt(summary.waitingTotal)}</dd></div>
              <div className="flex justify-between border-t border-white/20 pt-2.5"><dt className="font-semibold">Tổng giá trị</dt><dd className="font-bold tabular-nums">{fmt(summary.paidTotal + summary.waitingTotal)}</dd></div>
            </dl>
            <button
              type="button"
              onClick={payNow}
              disabled={summary.waitingRows.length === 0}
              className="mt-5 flex h-12 w-full items-center justify-between rounded-[14px] bg-white px-4 text-[14px] font-semibold text-[#1D4ED8] transition-colors hover:bg-[#EEF3FF] disabled:cursor-not-allowed disabled:bg-white/20 disabled:text-white/60"
            >
              <span className="tabular-nums">{fmt(summary.waitingTotal)}</span>
              <span className="flex items-center gap-1.5">{summary.waitingRows.length ? 'Thanh toán' : 'Không có đơn chờ'} {summary.waitingRows.length ? <ArrowRight className="h-4 w-4" aria-hidden /> : null}</span>
            </button>
          </aside>
        </div>
      </div>
    </main>
  );
}
