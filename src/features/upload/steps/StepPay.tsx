import { skinLit } from '../skinLight';
import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { ClipboardCheck, Loader2, MapPin, PackageCheck, Phone, User, Wallet, AlertCircle, ArrowLeft, ArrowRight, BadgeCheck, Check, ChevronDown, CreditCard, Download, FileImage, Globe, Info, Lock, Mail, MessageCircle, Package, Printer, Search, ShieldCheck, Truck, X, ChevronLeft } from 'lucide-react';
import { PLANS, useWizard, type Order, type TrackStep } from '../wizard';
import { cropRect } from '../imageTools';
import { BG_OPTIONS } from '../docTypes';
import { api, backendReady, track } from '../../../lib/backend';
import { BankTransfer } from '../BankTransfer';
import { clearCredit } from '../aiCredit';
import { qrRequested, requestQr, setPendingRun } from '../../../lib/planSource';
import { priceOf, useSettings } from '../../../lib/settings';
import { loadCanvas, sendAddress, sendContact, sendOrder, sendPhoto } from '../../staff/store';
import { downloadBlob, encodePrintFile, renderSheet, type FileFormat } from '../../print/export';
import { DEFAULT_SHEET, planSheet } from '../../print/layout.ts';
import { SheetPanel } from '../../print/SheetPanel';
import { MIN_PRINT_DPI, PRINT_DPI, effectiveDpi } from '../../print/sizes.ts';
import { cleanContact } from '../contact';
import { PhotoCheck } from '../PhotoCheck';
import { currentCut, fmt, newCode, renderCurrent, saveOrder } from '../orderUtils';

const INPUT = 'h-10 w-full rounded-[9px] border border-slate-200 bg-white px-3 text-[13.5px] font-normal text-slate-900 outline-none placeholder:text-slate-400 focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/15';

/** 34 tỉnh, thành phố trực thuộc trung ương (sau sắp xếp đơn vị hành chính năm 2025) */
const PROVINCES = ['Hà Nội', 'Hồ Chí Minh', 'Nghệ An', 'An Giang', 'Bắc Ninh', 'Cà Mau', 'Cao Bằng', 'Đà Nẵng', 'Đắk Lắk', 'Điện Biên', 'Đồng Nai', 'Đồng Tháp', 'Gia Lai', 'Hà Tĩnh', 'Hải Phòng', 'Huế', 'Hưng Yên', 'Khánh Hòa', 'Lai Châu', 'Lâm Đồng', 'Lạng Sơn', 'Lào Cai', 'Ninh Bình', 'Phú Thọ', 'Quảng Ngãi', 'Quảng Ninh', 'Quảng Trị', 'Sơn La', 'Tây Ninh', 'Thái Nguyên', 'Thanh Hóa', 'Tuyên Quang', 'Vĩnh Long', 'Cần Thơ'];

/** Tờ in 10 × 15 cm xếp sẵn các ảnh đã duyệt, hiện bên phải trang cuối của đơn in và giao */
function SheetCard({ order, plan, busy, error, onSheet, locked, preview }: { order: Order; plan: ReturnType<typeof planSheet> | null; busy: boolean; error: string | null; onSheet: () => void; locked: boolean; preview: HTMLCanvasElement | null }) {
  const [url, setUrl] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let alive = true;
    if (!plan) return;
    // đơn tiền mặt chưa thu tiền: máy chủ chưa trả ảnh gốc, chỉ xem trước bằng bản có chữ chìm
    if (locked) {
      if (preview) setUrl(renderSheet(preview, plan, true).toDataURL('image/jpeg', 0.85));
      else setFailed(true);
      return;
    }
    if (!order.photoId) return;
    void (async () => {
      try {
        const approved = await loadCanvas(`/api/photos/${order.photoId}/delivery/file`);
        if (!approved) throw new Error('missing');
        const c = renderSheet(approved, plan, true);
        if (alive) setUrl(c.toDataURL('image/jpeg', 0.85));
      } catch {
        if (alive) setFailed(true);
      }
    })();
    return () => {
      alive = false;
    };
  }, [order.photoId, plan, locked, preview]);
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-[16px] border border-[#E3E8F3] bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
      <div className="flex items-center gap-3 border-b border-[#EEF1F7] px-4 py-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-[#EEF3FF] text-[#1D4ED8]"><Printer className="h-[18px] w-[18px]" strokeWidth={1.7} aria-hidden /></span>
        <div className="min-w-0">
          <h2 className="text-[15px] font-semibold leading-tight text-slate-900">Tờ ảnh in 10 × 15 cm</h2>
          <p className="mt-0.5 text-[12px] leading-tight text-slate-500">Đã xếp sẵn, có đường cắt, chỉ cần in</p>
        </div>
      </div>
      <div className="flex flex-1 flex-col px-4 pt-3">
        <div className="flex min-h-[150px] flex-1 items-center justify-center rounded-[12px] bg-[#F1F4F9] bg-[radial-gradient(#D5DCE8_1px,transparent_1px)] p-2.5 [background-size:14px_14px]">
          {url ? (
            <img src={url} alt="Tờ in 10 × 15 cm" className="max-h-[235px] w-auto rounded-[2px] bg-white shadow-[0_10px_28px_-10px_rgba(15,23,42,0.4),0_0_0_1px_rgba(15,23,42,0.06)]" />
          ) : failed ? (
            <p className="text-[13px] text-slate-500">Chưa hiện được bản xem trước tờ in.</p>
          ) : (
            <Loader2 className="h-5 w-5 animate-spin text-slate-400" aria-hidden />
          )}
        </div>
        <dl className="mt-2.5 grid grid-cols-3 divide-x divide-slate-200 rounded-[10px] bg-[#F7F9FC] py-1.5 text-center">
          {(
            [
              ['Khổ giấy', '10 × 15 cm'],
              ['Số ảnh', plan?.slots.length ? `${plan.slots.length} ảnh` : '—'],
              ['Chất lượng', `${PRINT_DPI} DPI`],
            ] as const
          ).map(([k, v]) => (
            <div key={k} className="px-2">
              <dt className="text-[10.5px] leading-none text-slate-500">{k}</dt>
              <dd className="mt-1 text-[12.5px] font-semibold leading-none text-slate-800">{v}</dd>
            </div>
          ))}
        </dl>
      </div>
      {error && <p role="alert" className="px-4 pt-2 text-[12.5px] text-red-700">{error}</p>}
      <div className="flex gap-2.5 p-3">
        <button type="button" onClick={onSheet} disabled={busy || locked || !plan?.slots.length} className="inline-flex h-10 min-w-0 flex-1 items-center justify-center gap-2 rounded-[10px] bg-[#1D4ED8] px-4 text-[14px] font-semibold text-white transition-colors hover:bg-[#1E40AF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-60">
          <Download className="h-[18px] w-[18px]" aria-hidden /> {busy ? 'Đang tạo file...' : locked ? 'Tải sau khi giao xong' : 'Tải tờ in'}
        </button>
        {!locked && (
          <a href={`/api/photos/${order.photoId}/delivery/file`} download={`pixaid-${order.code}.jpg`} className="inline-flex h-10 shrink-0 items-center justify-center gap-2 rounded-[10px] border border-slate-200 bg-white px-4 text-[13.5px] font-semibold text-slate-700 transition-colors hover:border-[#C9D9FF] hover:bg-[#F5F8FF] hover:text-[#1D4ED8]">
          <Download className="h-4 w-4" aria-hidden /> Ảnh đơn
        </a>
        )}
      </div>
    </div>
  );
}

/** Ô chọn tỉnh gọn: danh sách tự vẽ, cao tối đa vài dòng và cuộn được (danh sách của trình duyệt quá to) */
function ProvincePicker({ value, onChange, invalid }: { value: string; onChange: (v: string) => void; invalid?: boolean }) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  // mở lên trên khi phía dưới không đủ chỗ (màn hình thấp), để danh sách không bị cắt
  const [up, setUp] = useState(false);
  useEffect(() => {
    if (!open) return;
    const r = box.current?.getBoundingClientRect();
    if (r) setUp(window.innerHeight - r.bottom < 220 && r.top > 220);
    const away = (e: MouseEvent) => !box.current?.contains(e.target as Node) && setOpen(false);
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', away);
    document.addEventListener('keydown', esc);
    return () => {
      document.removeEventListener('mousedown', away);
      document.removeEventListener('keydown', esc);
    };
  }, [open]);
  return (
    <div ref={box} className="relative mt-1">
      <button type="button" aria-haspopup="listbox" aria-expanded={open} onClick={() => setOpen(!open)} className={`${INPUT} !h-9 !text-[13px] flex items-center justify-between text-left ${value ? '' : 'text-slate-400'} ${invalid ? '!border-red-500' : ''}`}>
        <span className="truncate">{value || 'Chọn tỉnh / thành phố'}</span>
        <ChevronDown className={`h-4 w-4 shrink-0 text-slate-500 transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden />
      </button>
      {open && (
        <ul role="listbox" className={`absolute z-20 max-h-[196px] w-full overflow-y-auto rounded-[10px] border border-slate-200 bg-white py-1 text-[13px] shadow-[0_12px_28px_-12px_rgba(15,23,42,0.3)] ${up ? 'bottom-full mb-1' : 'mt-1'}`}>
          {PROVINCES.map((n) => (
            <li key={n} role="option" aria-selected={n === value}>
              <button type="button" onClick={() => { onChange(n); setOpen(false); }} className={`flex w-full items-center justify-between px-3 py-1.5 text-left font-normal hover:bg-[#EEF3FF] ${n === value ? 'bg-[#F5F8FF] font-semibold text-[#1D4ED8]' : 'text-slate-800'}`}>
                {n}
                {n === value && <Check className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function Timeline({ steps }: { steps: TrackStep[] }) {
  return (
    <ol className="mt-4 space-y-0" aria-label="Trạng thái đơn hàng">
      {steps.map((s, i) => (
        <li key={s.label} className="flex gap-3">
          <div className="flex flex-col items-center">
            <span
              className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[12px] font-bold ${
                s.state === 'done' ? 'bg-emerald-600 text-white' : s.state === 'current' ? 'bg-[#1D4ED8] text-white ring-4 ring-[#DBE6FF]' : 'bg-slate-100 text-slate-500'
              }`}
            >
              {s.state === 'done' ? <Check className="h-3.5 w-3.5" strokeWidth={3} aria-hidden /> : i + 1}
            </span>
            {i < steps.length - 1 && <span aria-hidden className={`w-0.5 flex-1 ${s.state === 'done' ? 'bg-emerald-300' : 'bg-slate-200'}`} style={{ minHeight: 22 }} />}
          </div>
          <p className={`pb-4 text-[14px] ${s.state === 'pending' ? 'text-slate-500' : 'font-semibold text-slate-900'}`}>
            {s.label}
            {s.state === 'current' && <span className="ml-2 text-[13px] font-medium text-[#1E40AF]">Đang ở bước này</span>}
          </p>
        </li>
      ))}
    </ol>
  );
}

// mỗi đơn thay trang phục chỉ gửi ảnh một lần, kể cả khi khách quay lại màn này
const outfitUploads = new Map<string, Promise<{ id: string }>>();

export function StepPay() {
  const W = useWizard();
  const settings = useSettings();
  const { doc, size, outPx, bg, crop, outfit, version, work, plan, review, req, checks, order, setOrder, reset, back } = W;
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // chỉ giao JPG: nhẹ, mọi cổng nộp hồ sơ đều nhận
  const format: FileFormat = 'jpg';
  // đang gõ trên điện thoại (bàn phím mở): ẩn thanh cố định ở đáy để không che ô đang nhập
  const [typing, setTyping] = useState(false);
  useEffect(() => {
    let t = 0;
    const isField = (e: EventTarget | null) => e instanceof HTMLElement && /^(INPUT|TEXTAREA|SELECT)$/.test(e.tagName);
    const on = (e: FocusEvent) => { if (isField(e.target)) { window.clearTimeout(t); setTyping(true); } };
    const off = () => { window.clearTimeout(t); t = window.setTimeout(() => setTyping(false), 120); };
    document.addEventListener('focusin', on);
    document.addEventListener('focusout', off);
    return () => { window.clearTimeout(t); document.removeEventListener('focusin', on); document.removeEventListener('focusout', off); };
  }, []);
  const [isMobile, setIsMobile] = useState(() => typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches);
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const on = () => setIsMobile(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  const [mode, setMode] = useState<'single' | 'sheet'>(() => (typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches ? 'sheet' : 'single')); // điện thoại: chỉ tải tờ in 10×15
  const [sheet, setSheet] = useState(DEFAULT_SHEET);
  // đồng ý cho lưu ảnh lên máy chủ: mặc định không
  const [keep, setKeep] = useState(false);
  const [contact, setContact] = useState('');
  const [sync, setSync] = useState<string | null>(null);
  const [headerSlot, setHeaderSlot] = useState<HTMLElement | null>(null);
  useEffect(() => setHeaderSlot(document.getElementById('header-action-slot')), []);
  const [later, setLater] = useState({ email: '', phone: '', notes: req.notes });
  const [addr, setAddr] = useState('');
  const [recv, setRecv] = useState('');
  // gói Pro: bấm Thanh toán thì hỏi địa chỉ giao hàng trước, rồi mới ghi nhận đơn
  const [shipStep, setShipStep] = useState(false);
  const [shipTried, setShipTried] = useState(false);
  // tiến độ in và giao do nhân viên cập nhật; khách hỏi lại máy chủ cho tới khi giao xong
  const [fulfil, setFulfil] = useState<string | null>(null);
  const trackCode = order?.delivery === 'print' && backendReady ? order.code : null;
  useEffect(() => {
    if (!trackCode || fulfil === 'delivered') return;
    let alive = true;
    const ask = async () => {
      try {
        const r = await api<{ fulfillment?: string | null }>(`/orders/${trackCode}/status`);
        if (alive) setFulfil(r.fulfillment ?? null);
      } catch {
        /* mất mạng thì giữ trạng thái cũ */
      }
    };
    void ask();
    const t = window.setInterval(() => void ask(), 10000);
    return () => {
      alive = false;
      window.clearInterval(t);
    };
  }, [trackCode, fulfil]);
  const [payMethod, setPayMethod] = useState<'bank' | 'cod'>('bank');
  const [ship, setShip] = useState({ email: '', name: '', phone: '', city: '', addr: '', note: '' });
  const setS = (k: keyof typeof ship) => (e: { target: { value: string } }) => setShip((v) => ({ ...v, [k]: e.target.value }));
  // người nhận lấy lại từ ghi chú đơn đã lưu, để tải lại trang vẫn còn đủ thông tin
  const noteOf = (re: RegExp) => order?.notes?.match(re)?.[1]?.trim() ?? '';
  const who = {
    name: ship.name || noteOf(/Người nhận:\s*([^|]+)/),
    phone: ship.phone || noteOf(/SĐT(?:\/Zalo)?:\s*([^|]+)/),
    email: ship.email || noteOf(/Email:\s*([^|]+)/),
  };
  const shipPhoneOk = !!cleanContact(ship.phone) && !(cleanContact(ship.phone) ?? '').includes('@');
  const shipEmailOk = /^[^\s@]+@gmail\.com$/i.test((cleanContact(ship.email) ?? '').trim());
  const bad = (k: 'email' | 'name' | 'phone' | 'city' | 'addr') => {
    const v = ship[k].trim();
    const wrong = k === 'email' ? !shipEmailOk : k === 'phone' ? !shipPhoneOk : k === 'name' ? v.length < 2 : k === 'city' ? v.length < 2 : v.length < 8;
    return wrong && (shipTried || v !== '');
  };
  const shipOk = shipEmailOk && ship.name.trim().length >= 2 && shipPhoneOk && ship.city.trim().length >= 2 && ship.addr.trim().length >= 8;
  const [laterState, setLaterState] = useState<'idle' | 'busy' | 'done' | 'error'>('idle');
  // đơn theo máy chủ: chỉ mời chuyển khoản khi máy chủ đã thật sự ghi nhận đơn
  const [server, setServer] = useState<{ code: string; status: string; total: number; secondsLeft?: number } | null>(null);

  // ảnh thẻ nhỏ (có chữ chìm) cho khung bên phải; vẽ lại mỗi khi khung được dựng mới
  const [thumb, setThumb] = useState<HTMLCanvasElement | null>(null);
  const [thumbTop, setThumbTop] = useState<HTMLCanvasElement | null>(null); // bản trên đầu trang (điện thoại)
  useEffect(() => {
    if (!outPx) return;
    const out = renderCurrent(work.current, outPx, 220, bg, crop, true, outfit);
    if (!out) return;
    for (const c of [thumb, thumbTop]) {
      if (!c) continue;
      c.width = out.width;
      c.height = out.height;
      c.getContext('2d')?.drawImage(out, 0, 0);
    }
  }, [bg, crop, outfit, version, outPx, work, thumb, thumbTop]);

  // xem ảnh thẻ lớn hơn (vẫn có chữ chìm)
  const [zoom, setZoom] = useState<string | null>(null);
  const zoomRef = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = zoomRef.current;
    if (zoom && d && !d.open) d.showModal();
  }, [zoom]);
  const openZoom = () => {
    const big = outPx ? renderCurrent(work.current, outPx, 560, bg, crop, true, outfit) : null;
    if (big) setZoom(big.toDataURL('image/jpeg', 0.92));
  };

  // gói trả phí: khách đã đồng ý lưu ảnh ngay từ lúc bắt đầu, nên không hỏi lại ở đây
  useEffect(() => {
    if (plan !== 'free') setKeep(true);
  }, [plan]);

  const waiting = order?.status === 'Chờ thanh toán' ? order : null;
  useEffect(() => {
    if (!waiting || !backendReady) return;
    let stop = false;
    const check = async () => {
      try {
        const now = await api<{ status: string; total: number; secondsLeft?: number }>(`/orders/${waiting.code}/status`);
        if (stop) return;
        setServer({ code: waiting.code, ...now });
        if (now.status === 'paid' || now.status === 'done') {
          setOrder({
            ...waiting,
            status: 'Đã thanh toán',
            track: waiting.track.map((t, i) => ({ ...t, state: i < 2 ? 'done' : i === 2 ? 'current' : 'pending' })),
          });
        }
      } catch {
        /* chưa gửi xong hoặc mất mạng: lần sau hỏi lại */
      }
    };
    const first = setTimeout(check, 1500);
    const again = setInterval(check, 8000);
    return () => {
      stop = true;
      clearTimeout(first);
      clearInterval(again);
    };
  }, [waiting, setOrder]);

  // ảnh thẻ đúng khổ, dùng chung cho tải ảnh đơn, xem trước tờ in và tờ in
  const outW = outPx?.w;
  const outH = outPx?.h;
  const photo = useMemo(() => {
    void version; // ảnh đang xử lý nằm trong ref, version đổi nghĩa là phải dựng lại
    return outW && outH ? renderCurrent(work.current, { w: outW, h: outH }, outW, bg, crop, false, outfit) : null;
  }, [work, outW, outH, bg, crop, outfit, version]);
  // bản có chữ chìm, chỉ để xem trước khi ảnh số chưa được mở
  const photoMark = useMemo(() => {
    void version;
    return outW && outH ? renderCurrent(work.current, { w: outW, h: outH }, outW, bg, crop, true, outfit) : null;
  }, [work, outW, outH, bg, crop, outfit, version]);
  const sheetPlan = useMemo(() => (size ? planSheet({ photo: size, gapMm: sheet.gapMm, marginMm: sheet.marginMm }) : null), [size, sheet.gapMm, sheet.marginMm]);
  // ảnh gốc phải đủ điểm ảnh trong khung cắt thì in ra mới nét
  const { auto, original } = work.current;
  const sourceDpi = auto && original && outPx && size ? effectiveDpi(cropRect(auto, outPx.w / outPx.h, crop, original.width, original.height).h, size.hMm) : null;

  const isFree = plan === 'free';
  // ảnh AI chưa trả tiền: gói miễn phí không tải được, chỉ xem bản có chữ chìm
  const aiLocked = isFree && outfit === 'ai-outfit' && !work.current.aiPaid;
  // đơn một ảnh, chỉ nhận file số
  const quantity = 1;
  // gói Pro gồm in ảnh và giao tận nơi: cộng tiền in và phí giao (máy chủ tính lại theo cùng bảng giá)
  const printed = plan === 'pro';
  const printFee = printed ? settings.printFee : 0;
  const shipFee = printed ? settings.shipFee : 0;
  // in lại từ ảnh của đơn đã trả tiền: không tính lại tiền gói, chỉ tiền in và giao
  const [reprint, setReprint] = useState<{ code: string; key: string; photoId: string } | null>(null);
  const planPrice = reprint ? 0 : priceOf(settings, plan) * quantity;
  // thêm kiểm duyệt cho ảnh thay trang phục chưa trả tiền thì tính cả tiền thay trang phục
  const outfitFee = plan === 'startup' && !reprint && outfit === 'ai-outfit' && !work.current.aiPaid ? settings.priceAi : 0;
  // đã trả tiền thay trang phục cho ảnh này thì gói Trọn gói chỉ thu phần còn lại; máy chủ quyết định số được trừ
  const [paidBefore, setPaidBefore] = useState<{ code: string; key: string; amount: number } | null>(null);
  useEffect(() => {
    const src = work.current.aiOrder;
    if (order) return;
    if (plan !== 'pro' || reprint || !src || !backendReady) return setPaidBefore(null);
    let live = true;
    void api<{ amount: number }>(`/orders/${src.code}/credit`, 'POST', { key: src.key })
      .then((r) => live && setPaidBefore(r.amount > 0 ? { ...src, amount: r.amount } : null))
      .catch(() => live && setPaidBefore(null));
    return () => {
      live = false;
    };
  }, [plan, order, reprint, work]);
  const paidOff = paidBefore && plan === 'pro' && !reprint ? paidBefore.amount : 0;
  const total = Math.max(0, planPrice + outfitFee + printFee + shipFee - paidOff);
  // đơn in cần PixaID có ảnh, nên khách phải đồng ý lưu ảnh mới đặt được
  const needPhoto = !isFree && backendReady && !keep;
  // đã cho lưu ảnh thì cần cách báo lại nếu ảnh phải chụp lại
  // liên hệ chỉ hỏi ở gói miễn phí; gói trả phí để bước sau
  const needContact = isFree && keep && !cleanContact(contact);

  const asSheet = isFree && mode === 'sheet';
  const noRoom = asSheet && !sheetPlan?.slots.length;

  const downloadFile = async () => {
    setError(null);
    if (aiLocked) {
      setError('Ảnh thay trang phục cần thanh toán trước khi lưu. Hãy quay lại bước xem trước và bấm Lưu ảnh.');
      return false;
    }
    setBusy(true);
    try {
      if (!outPx || !size || !photo) throw new Error('render');
      const out = asSheet && sheetPlan ? renderSheet(photo, sheetPlan, sheet.guides) : photo;
      const expected = asSheet && sheetPlan ? { width: sheetPlan.widthPx, height: sheetPlan.heightPx } : { width: outPx.w, height: outPx.h };
      // tệp được ghi DPI rồi đọc lại để chắc chắn đúng kích thước trước khi giao
      const blob = await encodePrintFile(out, format, expected);
      const name = `pixaid-${doc?.id ?? 'anh'}-${size.wMm}x${size.hMm}mm${asSheet ? '-to-in-10x15cm' : ''}.${format}`;
      downloadBlob(blob, name);
      // đếm riêng lượt tải của gói Free, đơn file số và đơn in
      track(isFree ? 'photo_saved' : 'saved_file');
    } catch {
      setError('Không tạo được file ảnh. Hãy quay lại bước xem trước và thử lại.');
      return false;
    } finally {
      setBusy(false);
    }
    return true;
  };

  const [printBusy, setPrintBusy] = useState(false);
  const [printError, setPrintError] = useState<string | null>(null);
  const [reprintBusy, setReprintBusy] = useState(false);
  /** In và giao: mở trang giao hàng của gói Pro, lấy chính ảnh đã duyệt làm ảnh in, không tính lại tiền gói. */
  const leavePay = () => {
    setOrder(null);
    W.setPlan('free');
    back();
  };
  const startPrint = () => {
    // ảnh thay trang phục chưa qua nhân viên: in và giao đi theo gói Trọn gói như thường
    if (order?.outfitOnly) {
      setKeep(true);
      W.setPlan('pro');
      setOrder(null);
      window.scrollTo({ top: 0 });
      return;
    }
    if (!order?.photoId || !order.key) return;
    setReprint({ code: order.code, key: order.key, photoId: order.photoId });
    setKeep(true);
    W.setPlan('pro');
    setOrder(null);
    setShipStep(false);
    setShipTried(false);
    window.scrollTo({ top: 0 });
  };
  /** Tờ in từ chính ảnh nhân viên đã duyệt (không phải bản máy khách), xếp lên giấy 10×15 cm. */
  const downloadSheet = async () => {
    if (!order || !(order.photoId || order.outfitOnly) || !sheetPlan || !size) return;
    setPrintError(null);
    setPrintBusy(true);
    try {
      const approved = order.outfitOnly ? photo : await loadCanvas(`/api/photos/${order.photoId}/delivery/file`);
      if (!approved) throw new Error('missing');
      const blob = await encodePrintFile(renderSheet(approved, sheetPlan, true), 'jpg', { width: sheetPlan.widthPx, height: sheetPlan.heightPx });
      downloadBlob(blob, `pixaid-${order.code}-to-in-10x15cm.jpg`);
      track('saved_print');
    } catch {
      setPrintError('Không tạo được tờ in. Hãy thử lại hoặc liên hệ PixaID kèm mã đơn.');
    } finally {
      setPrintBusy(false);
    }
  };

  const base = async (): Promise<Omit<Order, 'track' | 'status'>> => ({
    ...(await newCode()),
    createdAt: new Date().toISOString(),
    docName: doc?.name ?? '',
    sizeLabel: size?.label ?? '',
    country: req.country,
    purpose: req.purpose,
    notes: printed ? [req.notes.trim(), payMethod === 'cod' ? 'THANH TOÁN TIỀN MẶT KHI GIAO HÀNG' : '', `Người nhận: ${ship.name.trim()}`, `SĐT/Zalo: ${ship.phone.trim()}`, `Email: ${ship.email.trim()}`, ship.note.trim() ? `Ghi chú: ${ship.note.trim()}` : ''].filter(Boolean).join(' | ') : req.notes.trim(),
    plan,
    qty: quantity,
    delivery: printed ? 'print' : 'digital',
    ...(printed ? { payment: payMethod } : {}),
    ...(printed ? { address: `${ship.addr.trim()}, ${ship.city.trim()}` } : {}),
    total,
    ...(outfitFee ? { aiOutfit: true } : {}),
    ...(paidOff && paidBefore ? { outfitCode: paidBefore.code, outfitKey: paidBefore.key } : {}),
    review: !isFree && review,
  });

  const litCut = (cut: HTMLCanvasElement | null, base: HTMLCanvasElement | null, light: Parameters<typeof skinLit>[2]) =>
    bg === 'original' || !cut || !base ? null : skinLit(cut, base, light);

  /** Gửi đơn trả phí, và ảnh nếu khách đồng ý. Lỗi mạng không chặn việc tải ảnh. */
  const send = async (o: Order) => {
    if (!backendReady || (o.plan === 'free' && !keep)) return;
    setSync('Đang gửi tới PixaID...');
    try {
      if (reprint) {
        // in lại: ảnh đã duyệt của đơn gốc là ảnh in của đơn mới
        await sendOrder({ ...o, reprintOf: reprint.code, reprintKey: reprint.key } as Order);
        const approved = await loadCanvas(`/api/photos/${reprint.photoId}/delivery/file`);
        if (!approved) throw new Error('no photo');
        const { id } = await sendPhoto({
          orderCode: o.code,
          orderKey: o.key,
          contact: cleanContact(ship.email) ?? '',
          docName: o.docName,
          sizeLabel: o.sizeLabel,
          settings: { outW: approved.width, outH: approved.height, auto: { cx: approved.width / 2, cy: approved.height / 2, h: approved.height }, crop: { zoom: 1, ox: 0, oy: 0 }, bgColor: null, enhance: null },
          original: approved,
          cutout: null,
          result: approved,
        });
        if (o.key) await sendContact(o.code, o.key, { email: ship.email, phone: '', notes: o.notes ?? '' });
        saveOrder({ ...o, photoId: id });
        setOrder((now) => (now && now.code === o.code ? { ...now, photoId: id } : now));
        setSync('Đã gửi đơn hàng tới PixaID.');
        return;
      }
      if (o.plan !== 'free') await sendOrder(o);
      const { auto, original, restored, enhance, dressed, cutout } = work.current;
      if (keep && auto && original && outPx && photo) {
        const { id } = await sendPhoto({
          orderCode: o.code,
          orderKey: o.key,
          contact: cleanContact(contact) ?? '',
          docName: o.docName,
          sizeLabel: o.sizeLabel,
          settings: { outW: outPx.w, outH: outPx.h, auto, crop, bgColor: bg === 'original' ? null : BG_OPTIONS[bg].color, enhance: null },
          // ánh sáng đã áp riêng vào vùng da, nhân viên nhận đúng ảnh khách đã xem
          original: skinLit(restored ?? original, restored ?? original, enhance),
          cutout: litCut(currentCut(work.current, outfit), dressed[outfit] ?? cutout, enhance),
          result: photo,
        });
        // số điện thoại đã nằm trong ghi chú đơn; để trống ở đây để máy chủ không ghi thêm lần nữa
        if (printed && o.key) await sendContact(o.code, o.key, { email: ship.email, phone: '', notes: o.notes ?? '' });
        if (o.plan !== 'free') {
          const withPhoto = { ...o, photoId: id };
          saveOrder(withPhoto);
          setOrder((now) => (now && now.code === o.code ? { ...now, photoId: id } : now));
        }
      }
      setSync(keep ? `Đã gửi. PixaID lưu ảnh của bạn tối đa ${settings.retentionDays} ngày; muốn xóa sớm hãy báo mã đơn cho chúng tôi.` : 'Đã gửi đơn hàng tới PixaID.');
    } catch {
      setSync('Chưa gửi được tới PixaID. Hãy liên hệ chúng tôi kèm mã đơn hàng.');
    }
  };

  // email bắt buộc; Zalo có thể bỏ trống, nhưng nếu nhập thì phải là số điện thoại hợp lệ
  const phoneBad = later.phone.trim() !== '' && (!cleanContact(later.phone) || (cleanContact(later.phone) ?? '').includes('@'));
  const needAddr = order?.delivery === 'print' && !order.address;
  const shipped = order?.delivery === 'print' && !!order.address;
  const laterOk = /^[^\s@]+@gmail\.com$/i.test((cleanContact(later.email) ?? '').trim()) && !phoneBad && (!needAddr || (addr.trim().length >= 8 && recv.trim().length >= 2 && later.phone.trim() !== ''));
  const uploadOutfit = async (o: Order) => {
    const { auto, original, restored, enhance, dressed, cutout } = work.current;
    if (!auto || !original || !outPx || !photo) throw new Error('no photo');
    let sent = outfitUploads.get(o.code);
    if (!sent) {
      sent = sendPhoto({
      orderCode: o.code,
      orderKey: o.key,
      contact: cleanContact(later.email) ?? '',
      docName: o.docName,
      sizeLabel: o.sizeLabel,
      settings: { outW: outPx.w, outH: outPx.h, auto, crop, bgColor: bg === 'original' ? null : BG_OPTIONS[bg].color, enhance: null },
      original: skinLit(restored ?? original, restored ?? original, enhance),
      cutout: litCut(currentCut(work.current, outfit), dressed[outfit] ?? cutout, enhance),
      result: photo,
      });
      outfitUploads.set(o.code, sent);
      sent.catch(() => outfitUploads.delete(o.code));
    }
    const { id } = await sent;
    saveOrder({ ...o, photoId: id });
    setOrder((now) => (now && now.code === o.code ? { ...now, photoId: id } : now));
  };
  // đã nhận tiền thay trang phục: gửi ảnh cho PixaID ngay để có trong Thư viện ảnh
  useEffect(() => {
    if (!backendReady || !order?.outfitOnly || order.tryStyle || order.photoId || order.status === 'Chờ thanh toán' || !photo) return;
    void uploadOutfit(order).catch(() => {
      /* chưa gửi được: bấm Lưu thông tin sẽ gửi lại */
    });
  }, [order, photo]);
  const saveLater = async () => {
    if (!order?.key || !laterOk) return;
    setLaterState('busy');
    try {
      if (order.outfitOnly && !order.photoId) await uploadOutfit(order);
      await sendContact(order.code, order.key, needAddr ? { ...later, notes: [later.notes.trim(), `Người nhận: ${recv.trim()}`].filter(Boolean).join(' | ') } : later);
      if (needAddr) await sendAddress(order.code, order.key, addr.trim());
      setLaterState('done');
    } catch {
      setLaterState('error');
    }
  };

  const freeDownload = async () => {
    if (!(await downloadFile())) return;
    const o: Order = {
      ...(await base()),
      status: 'Đã tải ảnh miễn phí',
      track: [
        { label: 'Đã tiếp nhận yêu cầu', state: 'done' },
        { label: 'Đã tạo ảnh thẻ', state: 'done' },
        { label: 'Đã tải ảnh về thiết bị', state: 'done' },
      ],
    };
    saveOrder(o);
    setOrder(o);
    void send(o);
  };

  /** Gói Pro: bấm lần đầu mở trang giao hàng; ở trang đó nếu thiếu ô bắt buộc thì báo lỗi từng ô, đủ rồi mới ghi nhận đơn */
  const payClick = async () => {
    if (printed && !shipStep) {
      setShipStep(true);
      return;
    }
    if (shipStep && !shipOk) {
      setShipTried(true);
      window.setTimeout(() => document.querySelector<HTMLElement>('[data-ship-bad="1"]')?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 30);
      return;
    }
    if (!busy) await placeOrder();
  };

  const placeOrder = async () => {
    setBusy(true);
    const track: TrackStep[] = [
      { label: 'Đã ghi nhận đơn hàng', state: 'done' },
      { label: 'Thanh toán', state: 'current' },
      ...(backendReady ? [{ label: 'Nhân viên kiểm tra ảnh', state: 'pending' as const }] : []),
      { label: 'Tải file ảnh HD', state: 'pending' },
    ];
    const o: Order = { ...(await base()), status: 'Chờ thanh toán', track };
    setBusy(false);
    saveOrder(o);
    setOrder(o);
    void send(o);
  };

  // vào từ ô tích kiểm duyệt: tạo đơn luôn khi ảnh đã sẵn sàng
  useEffect(() => {
    if (!qrRequested() || plan !== 'startup' || !keep || !photo || !outPx || order) return;
    requestQr(false);
    void placeOrder();
  });

  // tải lại trang thì ảnh thay trang phục không còn trên máy: bỏ màn này, tránh đưa ra ảnh cũ
  useEffect(() => {
    if (order?.outfitOnly && !(order.tryStyle ? work.current.original : work.current.dressed?.['ai-outfit'])) {
      setOrder(null);
      W.setPlan('free');
    }
  }, [order, work]);
  // đã nhận tiền thay trang phục: mở khóa ảnh và lưu về máy một lần
  useEffect(() => {
    if (!order?.outfitOnly || !order.key || order.status === 'Chờ thanh toán') return;
    if (order.tryStyle) {
      setPendingRun({ style: order.tryStyle, credit: { code: order.code, key: order.key } });
      setOrder(null);
      W.setPlan('free');
      back();
      return;
    }
    if (work.current.aiPaid || !photo) return;
    work.current.aiPaid = true;
    work.current.aiOrder = { code: order.code, key: order.key };
    clearCredit();
    W.bump();
    void downloadFile();
  });

  /* ---------- lựa chọn tệp tải về ---------- */
  const downloadOptions = (
    <>
      {isFree && (
        <fieldset className="mt-6 max-md:mt-2">
          <legend className={`text-[15px] font-semibold text-slate-900 ${sheetPlan?.slots.length ? 'max-md:sr-only' : ''}`}>Kiểu tải</legend>
          <div className={`mt-3 grid gap-2 sm:grid-cols-2 ${sheetPlan?.slots.length ? 'max-md:hidden' : ''}`}>
            {(
              [
                ['single', 'Ảnh đơn', outPx ? `Một ảnh ${size?.label}, ${outPx.w}×${outPx.h} px, ${PRINT_DPI} DPI.` : ''],
                ['sheet', 'Tờ in 10×15 cm', 'Nhiều ảnh trên một tờ để in rồi cắt.'],
              ] as const
            ).map(([id, name, note]) => (
              <label key={id} className={`flex cursor-pointer items-start gap-3 rounded-lg border bg-white p-3 text-[14px] ${id === 'single' && sheetPlan?.slots.length ? 'max-md:hidden' : ''} ${mode === id ? 'border-[#1D4ED8]' : 'border-slate-200'}`}>
                <input type="radio" name="mode" className="mt-1 accent-[#1D4ED8]" checked={mode === id} onChange={() => setMode(id)} />
                <span>
                  <span className="block font-semibold text-slate-900">{name}</span>
                  <span className="block text-[13px] leading-snug text-slate-600">{note}</span>
                </span>
              </label>
            ))}
          </div>
          {asSheet && size && sheetPlan && (
            <div className="md:hidden">
              <SheetPanel photo={aiLocked ? photoMark : photo} size={size} plan={sheetPlan} value={sheet} onChange={setSheet} />
            </div>
          )}
          {sourceDpi !== null && sourceDpi < MIN_PRINT_DPI && (
            <p className="mt-3 flex items-start gap-2 rounded-lg bg-amber-50 p-3 text-[13px] leading-snug text-amber-900">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden /> Ảnh gốc chỉ đủ khoảng {Math.round(sourceDpi)} DPI cho khổ này nên in ra có thể hơi mờ. Hãy dùng ảnh nét hơn hoặc chọn khổ nhỏ hơn.
            </p>
          )}
        </fieldset>
      )}
    </>
  );
  const errorBox = error && (
    <p role="alert" className="mt-4 flex items-start gap-2 text-[14px] text-red-700">
      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden /> {error}
    </p>
  );

  /* ---------- sau khi đặt ---------- */
  if (order) {
    // đơn thu tiền mặt không chờ chuyển khoản: đi thẳng tới bước nhân viên duyệt ảnh
    const paid = order.status !== 'Chờ thanh toán' || order.payment === 'cod';
    const headerAction = paid ? (
        <button
          type="button"
          onClick={() => void downloadFile()}
          disabled={busy || noRoom}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-[10px] border border-slate-300 bg-white px-4 text-[14.5px] font-semibold text-slate-800 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] disabled:opacity-60"
        >
          <Download className="h-4 w-4" aria-hidden /> {asSheet ? 'Tải tờ in' : 'Tải ảnh'}
        </button>
      ) : (
        <button type="button" disabled className="inline-flex h-11 cursor-not-allowed items-center justify-center gap-2 rounded-[10px] border border-slate-200 bg-slate-50 px-4 text-[14.5px] font-semibold text-slate-400">
          <Lock className="h-4 w-4" aria-hidden /> Tải file HD sau khi thanh toán
        </button>
      );
    return (
      <section aria-labelledby="step-title" className={`mx-auto ${paid ? 'max-w-[1000px] pb-10' : order.outfitOnly ? 'max-w-[900px] pb-8 pt-1' : 'flex min-h-[calc(100vh-84px)] max-w-[900px] flex-col justify-center pb-8'}`}>
        <h1 id="step-title" className="sr-only">
          {order.plan === 'free' ? 'Ảnh của bạn đã được tải về.' : order.payment === 'cod' ? 'Đã ghi nhận đơn thu tiền mặt của bạn.' : paid ? 'Đã nhận thanh toán của bạn.' : 'Đã ghi nhận đơn hàng của bạn.'}
        </h1>

        {sync?.startsWith('Chưa gửi') && (
          <p role="status" className="mt-4 text-center text-[13.5px] text-slate-600">
            {sync}
          </p>
        )}

        {paid && !(backendReady && order.plan !== 'free') && (
          <div className="mb-4 mt-2 flex justify-center md:hidden">{headerAction}</div>
        )}
        {paid && !(backendReady && order.plan !== 'free') && headerSlot && createPortal(headerAction, headerSlot)}
        <div className={`mt-2 ${!paid && order.outfitOnly ? 'relative max-md:mt-0 md:px-14' : ''}`}>
        {!paid && order.outfitOnly && (
          <button
            type="button"
            onClick={leavePay}
            aria-label="Quay lại"
            title="Quay lại"
            className="absolute left-2.5 top-[13px] z-10 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-slate-200 bg-white text-slate-700 shadow-sm transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] md:left-0 md:top-[180px] md:h-11 md:w-11"
          >
            <ChevronLeft className="h-5 w-5" strokeWidth={2.2} aria-hidden />
          </button>
        )}
        {!paid &&
          (server?.code === order.code && server.status === 'pending' ? (
            <BankTransfer code={order.code} total={server.total} planName={order.outfitOnly ? 'Thay trang phục' : PLANS[order.plan].name}
              secondsLeft={server.secondsLeft}
              extra={
                order.outfitOnly && !order.tryStyle ? (
                  // hàng cuối của khung thông tin: tích vào thì tạo lại đơn có kiểm duyệt, mã QR đổi theo số tiền mới
                  <label className="flex flex-1 cursor-pointer items-center gap-3 px-4 py-3 text-[13px] transition-colors hover:bg-[#F5F8FF]">
                    <input
                      type="checkbox"
                      onChange={(e) => {
                        if (!e.target.checked) return;
                        requestQr();
                        setOrder(null);
                      }}
                      className="h-4 w-4 shrink-0 cursor-pointer accent-[#1646E8]"
                    />
                    <span className="flex-1 font-semibold text-slate-900">Muốn nhân viên kiểm duyệt</span>
                    <span className="font-semibold tabular-nums text-[#1D4ED8]">+{fmt(settings.priceStartup)}</span>
                  </label>
                ) : undefined
              }
            />
          ) : (
            <p className={`mt-2 rounded-xl bg-amber-50 p-4 text-[14px] leading-relaxed text-amber-900 ${order.outfitOnly ? 'max-md:pt-14' : ''}`}>
              {server?.code === order.code
                ? 'Đơn này đã bị hủy hoặc hoàn tiền. Vui lòng không chuyển khoản và liên hệ PixaID nếu cần hỗ trợ.'
                : 'Đang chờ máy chủ ghi nhận đơn. Nếu chờ lâu, hãy liên hệ PixaID theo số hotline ở cuối trang và chưa chuyển khoản.'}
            </p>
          ))}

        {!paid && order.outfitOnly && (
          <p className="mt-3 text-center text-[12px] text-slate-500">Khi thanh toán, bạn đồng ý cho PixaID lưu ảnh tối đa {settings.retentionDays} ngày.</p>
        )}
        </div>

        {paid && backendReady && order.plan !== 'free' ? (
          <PhotoCheck
            local={order.outfitOnly ? photo : null}
            order={order}
            format={format}
            options={downloadOptions}
            sheetCard={shipped ? <SheetCard order={order} plan={sheetPlan} locked={order.payment === 'cod' && order.status === 'Chờ thanh toán'} preview={photoMark} busy={printBusy} error={printError} onSheet={() => void downloadSheet()} /> : undefined}
            last={
          <>
          {shipped ? (
          <div className="flex flex-col overflow-hidden rounded-[16px] border border-[#E3E8F3] bg-white shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
            <div style={isMobile ? { background: 'linear-gradient(100deg,#DCE7FF 0%,#EEF3FF 60%,#FFFFFF 100%)', borderBottomColor: '#DCE6FF' } : undefined} className="flex items-center justify-between gap-3 border-b border-emerald-100 bg-emerald-50/60 px-4 py-3">
              <div className="flex min-w-0 items-center gap-3">
                <span style={isMobile ? { borderColor: '#C7D6FB', color: '#1646E8', boxShadow: '0 1px 2px rgba(22,70,232,0.14)' } : undefined} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[11px] border border-emerald-200 bg-white text-emerald-600 shadow-[0_1px_2px_rgba(16,185,129,0.12)]">
                  <PackageCheck className="h-5 w-5" strokeWidth={1.8} aria-hidden />
                </span>
                <div className="min-w-0">
                  <h2 className="text-[15px] font-semibold leading-tight text-slate-900">Đã xác nhận đơn hàng</h2>
                  <p style={isMobile ? { color: '#1646E8' } : undefined} className="mt-1 flex items-center gap-1.5 text-[12px] leading-tight text-emerald-800">
                    <BadgeCheck className="h-3.5 w-3.5 shrink-0" strokeWidth={2} aria-hidden /> Ảnh đã được nhân viên duyệt
                  </p>
                </div>
              </div>
              <div className="shrink-0 text-right">
                <p className="text-[10.5px] font-medium uppercase leading-none tracking-[0.08em] text-slate-500">Mã đơn</p>
                <p className="mt-1 text-[14px] font-bold leading-none tracking-wide text-slate-900">{order.code}</p>
              </div>
            </div>

            <dl className="flex flex-1 flex-col px-4">
              {(
                [
                  [User, 'Người nhận', who.name],
                  [Phone, 'Điện thoại', who.phone],
                  [Mail, 'Email', who.email],
                  [MapPin, 'Giao tới', order?.address ?? ''],
                  [Wallet, 'Thanh toán', order?.payment === 'cod' ? 'Tiền mặt khi nhận hàng' : 'Chuyển khoản'],
                ] as [typeof User, string, string][]
              )
                .filter(([, , v]) => v)
                .map(([Icon, label, v]) => (
                  <div key={label} className="flex min-h-[34px] flex-1 items-center justify-between gap-4 border-b border-[#EEF1F7]">
                    <dt className="flex shrink-0 items-center gap-2 text-[12.5px] text-slate-500">
                      <Icon className="h-4 w-4 text-slate-400" strokeWidth={1.7} aria-hidden /> {label}
                    </dt>
                    <dd className="min-w-0 text-right text-[13px] font-medium leading-snug text-slate-800">{v}</dd>
                  </div>
                ))}
              <div className="flex min-h-[40px] items-center justify-between gap-4">
                <dt className="text-[13px] font-semibold text-slate-900">Tổng thanh toán</dt>
                <dd className="text-[19px] font-bold tabular-nums text-[#1D4ED8]">{fmt(order?.total ?? 0)}</dd>
              </div>
            </dl>

            <div className="border-t border-[#EEF1F7] bg-[#FAFBFD] px-4 py-3">
              <ol className="grid grid-cols-4">
                {(() => {
                  const steps: [typeof Check, string, boolean][] = [
                    [ClipboardCheck, 'Xác nhận đơn', true],
                    [BadgeCheck, 'Duyệt ảnh', true],
                    [Printer, 'In ảnh', ['printed', 'shipping', 'delivered'].includes(fulfil ?? '')],
                    [Truck, fulfil === 'shipping' ? 'Đang giao' : fulfil === 'delivered' ? 'Đã giao' : 'Giao hàng', fulfil === 'delivered'],
                  ];
                  const now = steps.findIndex(([, , d]) => !d);
                  return steps.map(([Icon, label, done], i) => {
                    const current = i === now;
                    return (
                      <li key={label} className="relative flex flex-col items-center text-center">
                        {i > 0 && (
                          <span aria-hidden className="absolute right-1/2 top-[15px] h-[3px] w-full overflow-hidden rounded-full bg-slate-200">
                            <span className={`block h-full w-full ${done ? 'bg-emerald-500 max-md:bg-[#1646E8]' : current ? 'bg-gradient-to-r from-emerald-500 max-md:from-[#1646E8] to-[#BFD2FF]' : ''}`} />
                          </span>
                        )}
                        <span className="relative z-10 flex h-8 w-8 items-center justify-center">
                          {current && <span aria-hidden className="absolute inset-0 rounded-[10px] bg-[#1D4ED8]/25 motion-safe:animate-ping" />}
                          <span className={`relative flex h-8 w-8 items-center justify-center rounded-[10px] ${done ? 'border border-emerald-200 bg-emerald-50 text-emerald-600 max-md:border-[#C7D6FB] max-md:bg-[#EEF3FF] max-md:text-[#1646E8]' : current ? 'border-2 border-[#1D4ED8] bg-white text-[#1D4ED8]' : 'border border-slate-200 bg-white text-slate-400'}`}>
                            <Icon className="h-4 w-4" strokeWidth={1.9} aria-hidden />
                            {done && <span className="absolute -bottom-1 -right-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-emerald-500 max-md:bg-[#1646E8] text-white ring-2 ring-[#FAFBFD]"><Check className="h-2.5 w-2.5" strokeWidth={3.5} aria-hidden /></span>}
                          </span>
                        </span>
                        <span className={`mt-2 text-[12px] leading-tight ${done ? 'font-semibold text-slate-900' : current ? 'font-semibold text-[#1D4ED8]' : 'text-slate-500'}`}>{label}</span>
                        {!done && <span className={`mt-0.5 text-[10.5px] leading-tight ${current ? 'font-medium text-[#1D4ED8]/80' : 'text-slate-400'}`}>{current ? (fulfil === 'shipping' ? 'Đang trên đường' : 'Tiếp theo') : 'Sắp tới'}</span>}
                      </li>
                    );
                  });
                })()}
              </ol>
              <p className="mt-2.5 flex items-start gap-1.5 text-[11px] leading-snug text-slate-500">
                <Info className="mt-px h-3 w-3 shrink-0 text-[#1D4ED8]" aria-hidden />
                <span>PixaID sẽ gọi số điện thoại của bạn trước khi giao. Ảnh tự xóa sau <b className="font-semibold text-[#1D4ED8]">{settings.retentionDays} ngày</b>.</span>
              </p>
            </div>
          </div>
          ) : (
          <div className="rounded-[16px] border border-[#E3E8F3] bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
            <div className="flex items-start gap-3.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-[#EEF3FF] text-[#1D4ED8]">
                <Mail className="h-4 w-4" strokeWidth={1.7} aria-hidden />
              </span>
              <div>
                <h2 className="text-[15px] font-semibold leading-tight text-slate-900">{needAddr ? 'Thông tin nhận ảnh' : 'Nhận ảnh qua email'}</h2>
                <p className="mt-0.5 text-[12px] text-slate-500">{needAddr ? 'Ảnh số gửi qua email, ảnh in giao tận nơi sau khi nhân viên duyệt.' : 'Chúng tôi sẽ gửi ảnh vào email của bạn ngay sau khi xác nhận.'}</p>
              </div>
            </div>
            {laterState === 'done' ? (
              <p className="mt-3 flex items-center gap-2 text-[13.5px] text-emerald-700">
                <Check className="h-5 w-5 shrink-0" strokeWidth={2.5} aria-hidden /> {needAddr ? `Đã lưu. Ảnh số gửi tới ${cleanContact(later.email)}, ảnh in giao tới ${addr.trim()}.` : `Đã lưu. Ảnh đạt sẽ được gửi tới ${cleanContact(later.email)}.`}
              </p>
            ) : (
              <>
                {needAddr && (
                  <label className="mt-3 block text-[12.5px] font-semibold text-slate-900">
                    <span>Tên người nhận <span className="text-red-600">*</span></span>
                    <input autoComplete="name" maxLength={80} value={recv} onChange={(e) => setRecv(e.target.value)} placeholder="Họ và tên" className={`mt-1.5 ${INPUT}`} />
                  </label>
                )}
                <label className={`${needAddr ? 'mt-2.5' : 'mt-3'} block text-[12.5px] font-semibold text-slate-900`}>
                  <span>Email nhận ảnh <span className="text-red-600">*</span></span>
                  <input type="email" autoComplete="email" maxLength={120} value={later.email} onChange={(e) => { setLater({ ...later, email: e.target.value }); setLaterState('idle'); }} placeholder="ban@gmail.com" className={`mt-1.5 ${INPUT}`} />
                </label>
                <label className="mt-2.5 block text-[12.5px] font-semibold text-slate-900">
                  <span>{needAddr ? 'Số điện thoại / Zalo' : 'Zalo'} {needAddr ? <span className="text-red-600">*</span> : <span className="font-normal text-slate-500">(tùy chọn)</span>}</span>
                  <input type="tel" autoComplete="tel" maxLength={20} value={later.phone} onChange={(e) => { setLater({ ...later, phone: e.target.value }); setLaterState('idle'); }} placeholder={needAddr ? 'Số để shipper liên hệ' : 'Nhập số Zalo'} className={`mt-1.5 ${INPUT}`} />
                </label>
                {needAddr && (
                  <label className="mt-2.5 block text-[12.5px] font-semibold text-slate-900">
                    <span>Địa chỉ nhận ảnh in <span className="text-red-600">*</span></span>
                    <input autoComplete="street-address" maxLength={300} value={addr} onChange={(e) => setAddr(e.target.value)} placeholder="Số nhà, đường, quận/huyện, tỉnh/thành" className={`${INPUT} mt-1`} />
                  </label>
                )}
                {phoneBad && <p className="mt-2 text-[13px] text-red-700">Số Zalo chưa đúng (9–11 số).</p>}
                {laterState === 'error' && <p className="mt-2 text-[13px] text-red-700">Chưa lưu được. Hãy thử lại.</p>}
                <button
                  type="button"
                  onClick={() => void saveLater()}
                  disabled={!laterOk || laterState === 'busy' || !(order.photoId || order.outfitOnly)}
                  className="mt-3 inline-flex h-10 w-full items-center justify-center gap-2 rounded-[10px] bg-[#1D4ED8] px-5 text-[14px] font-semibold text-white transition-colors hover:bg-[#1E40AF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] disabled:cursor-not-allowed disabled:bg-[#E4E9F4] disabled:text-[#5B6B8C] disabled:hover:bg-[#E4E9F4]"
                >
                  {laterState === 'busy' ? 'Đang lưu...' : <>Lưu thông tin</>}
                </button>
                <p className="mt-3 flex items-center gap-2 rounded-[8px] bg-[#F1F5FB] px-3 py-2 text-[12px] leading-snug text-slate-600">
                  <Info className="h-4 w-4 shrink-0 text-[#1D4ED8]" aria-hidden />
                  <span>Ảnh sẽ tự động xóa sau <b className="font-semibold text-[#1D4ED8]">{settings.retentionDays} ngày</b>. Muốn xóa ngay, hãy liên hệ hỗ trợ kèm mã đơn.{needAddr ? ' Tiền in và phí giao đã tính trong đơn.' : ''}</span>
                </p>
              </>
            )}
          </div>
          )}
          {order.plan !== 'pro' && (
          <div className="rounded-[16px] border border-[#E3E8F3] bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.04)] max-md:border-0 max-md:bg-transparent max-md:p-0 max-md:shadow-none">
            <div className="flex items-start gap-3.5 max-md:hidden">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-[#EEF3FF] text-[#1D4ED8]">
                <Printer className="h-5 w-5" strokeWidth={1.7} aria-hidden />
              </span>
              <div className="min-w-0 flex-1">
                <h2 className="text-[15px] font-semibold leading-tight text-slate-900">In ảnh thẻ</h2>
                <p className="mt-0.5 text-[12px] text-slate-500">
                  {sheetPlan?.slots.length ? `Tạo file in sẵn trên giấy 10 × 15 cm, bố trí ${sheetPlan.slots.length} ảnh kèm đường cắt.` : 'Khổ ảnh này chưa xếp được lên giấy 10 × 15 cm.'}
                </p>
              </div>
            </div>
            {printError && <p role="alert" className="mt-3 text-[12.5px] text-red-700">{printError}</p>}
            <div aria-hidden className="h-[60px] md:hidden" />
            <div
              className="mt-3 grid gap-2.5 sm:grid-cols-2 max-md:grid-cols-2 max-md:gap-2 max-md:fixed max-md:inset-x-0 max-md:bottom-0 max-md:z-40 max-md:mt-0 max-md:border-t max-md:px-3 max-md:pt-2 max-md:backdrop-blur"
              style={isMobile ? { background: 'rgba(255,255,255,0.95)', paddingBottom: 'max(8px, env(safe-area-inset-bottom))', boxShadow: '0 -8px 24px -12px rgba(15,23,42,0.18)' } : undefined}
            >
              <button
                type="button"
                onClick={() => void downloadSheet()}
                disabled={printBusy || !sheetPlan?.slots.length || !(order.photoId || order.outfitOnly)}
                className="flex flex-col rounded-[10px] border border-slate-200 bg-white p-2.5 text-left max-md:p-1.5 transition-colors hover:border-[#1D4ED8] hover:bg-[#F5F8FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-50"
              >
                <div className="flex items-center gap-2.5">
                  <span className="min-w-0 flex-1">
                    <span className="block text-[12.5px] max-md:text-[11.5px] font-semibold leading-tight text-slate-900 max-md:whitespace-nowrap"><span className="max-md:hidden">Tải file in 10 × 15 cm</span><span className="md:hidden">Tải file 10 × 15 cm</span></span>
                    <span className="mt-0.5 block text-[11.5px] text-slate-500 max-md:hidden">JPG chất lượng cao</span>
                  </span>
                  <span className="flex h-9 w-9 max-md:h-6 max-md:w-6 shrink-0 items-center justify-center rounded-[8px] bg-[#EEF3FF] text-[#1D4ED8]"><Download className="h-5 w-5 max-md:h-3.5 max-md:w-3.5" strokeWidth={1.7} aria-hidden /></span>
                </div>
              </button>
              <button
                type="button"
                onClick={startPrint}
                disabled={!order.outfitOnly && (!order.photoId || !order.key)}
                className="flex flex-col rounded-[10px] border border-slate-200 bg-[#F4F6FA] p-2.5 text-left max-md:p-1.5 transition-colors hover:border-[#C9D9FF] hover:bg-[#EEF3FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] disabled:cursor-wait disabled:opacity-60"
              >
                <div className="flex items-center gap-2.5">
                  <span className="min-w-0 flex-1">
                    <span className="block text-[12.5px] max-md:text-[11.5px] font-semibold leading-tight text-slate-900">In và giao tận nhà</span>
                    <span className="mt-0.5 block text-[11.5px] text-slate-500 max-md:hidden">Nhận ảnh in tận tay, nhanh chóng</span>
                  </span>
                  <span className="flex h-9 w-9 max-md:h-6 max-md:w-6 shrink-0 items-center justify-center rounded-[8px] bg-white text-[#1D4ED8] shadow-sm"><Package className="h-5 w-5 max-md:h-3.5 max-md:w-3.5" strokeWidth={1.7} aria-hidden /></span>
                </div>
              </button>
            </div>
          </div>
          )}
          </>
            }
          />
        ) : (
          paid && (
            <>
              <h2 className="mt-4 text-[16px] font-semibold text-slate-900">Tải thêm</h2>
              {downloadOptions}
              {errorBox}
            </>
          )
        )}
      </section>
    );
  }

  /* ---------- trước khi đặt ---------- */
  const checkList = (checks ?? []).filter((c) => c.id !== 'overall');
  const passed = checkList.filter((c) => c.status === 'pass').length;
  const photoStyle = outPx ? { aspectRatio: `${outPx.w} / ${outPx.h}` } : undefined;
  const rows: [string, string][] = [
    ['Loại ảnh', `${doc?.name} · ${size?.label}`],
    ['Quốc gia và mục đích', `${req.country} · ${req.purpose}`],
    ['Gói dịch vụ', plan === 'pro' ? `${PLANS[plan].name} · ${quantity} ${PLANS[plan].unit} (ảnh kỹ thuật số)` : `${PLANS[plan].name} · ${quantity} ${PLANS[plan].unit}`],
    ...(!isFree && review ? ([['Kiểm duyệt', 'Có chuyên viên kiểm duyệt']] as [string, string][]) : []),
    ...(plan === 'pro' ? ([['In và giao ảnh', 'In ảnh và giao tận nơi']] as [string, string][]) : []),
  ];
  return (
    <section aria-labelledby="step-title" className="mx-auto w-full max-w-[1000px]">
      <h1 id="step-title" className="sr-only">
        Thanh toán và nhận ảnh
      </h1>

      <div className="grid overflow-hidden rounded-[16px] border border-slate-200 bg-white shadow-[0_18px_40px_-30px_rgba(15,23,42,0.35)] lg:grid-cols-[1fr_360px]">
        {!isFree && !shipStep && (
          <div className="flex min-h-[88px] items-center justify-between gap-3 bg-[linear-gradient(100deg,#D6E4FF_0%,#EAF1FF_55%,#FFFFFF_100%)] px-5 py-4 md:hidden">
            <div className="min-w-0">
              <p className="text-[16px] font-semibold leading-snug text-slate-950">{doc?.name}</p>
              <p className="mt-0.5 text-[13.5px] text-slate-500">Khổ: {size?.label}</p>
            </div>
            <div className="relative shrink-0 rounded-[10px] bg-white p-1.5 shadow-[0_6px_14px_-8px_rgba(15,23,42,0.3)]">
              <canvas ref={setThumbTop} style={photoStyle} className="block h-auto w-[54px] rounded-[5px]" role="img" aria-label="Ảnh thẻ đã chọn" />
              <button
                type="button"
                onClick={openZoom}
                aria-label="Xem ảnh lớn"
                className="absolute -bottom-1.5 -left-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-[#1D4ED8] text-white"
              >
                <Search className="h-3 w-3" strokeWidth={3} aria-hidden />
              </button>
            </div>
          </div>
        )}
        <div className="p-5 sm:p-7">
          {shipStep ? (
            <form onSubmit={(e) => { e.preventDefault(); void payClick(); }} className="font-['Montserrat',sans-serif]">
              <h2 className="text-[17px] font-semibold text-slate-900">Địa chỉ giao hàng của bạn</h2>
              <div className="mt-3.5 grid gap-x-3 gap-y-2.5 sm:grid-cols-2">
                {(
                  [
                    ['name', 'Họ và tên', 'Nguyễn Văn A', 'text', 'name'],
                    ['phone', 'Số điện thoại', 'Số để shipper liên hệ', 'tel', 'tel'],
                    ['email', 'Email', 'ban@gmail.com', 'email', 'email'],
                  ] as const
                ).map(([k, label, ph, type, ac]) => (
                  <label key={k} className="block text-[12.5px] font-medium text-slate-700">
                    {label} <span className="text-red-600">*</span>
                    <input type={type} autoComplete={ac} maxLength={k === 'phone' ? 20 : 120} value={ship[k]} onChange={setS(k)} placeholder={ph} aria-invalid={bad(k)} data-ship-bad={bad(k) ? '1' : undefined} className={`${INPUT} mt-1 !h-9 !text-[13px] ${bad(k) ? '!border-red-500' : ''}`} />
                  </label>
                ))}
                <div className="block text-[12.5px] font-medium text-slate-700">
                  Tỉnh / Thành phố <span className="text-red-600">*</span>
                  <div data-ship-bad={bad('city') ? '1' : undefined}><ProvincePicker value={ship.city} invalid={bad('city')} onChange={(v) => setShip((x) => ({ ...x, city: v }))} /></div>
                </div>
                <label className="block text-[12.5px] font-medium text-slate-700 sm:col-span-2">
                  Địa chỉ <span className="text-red-600">*</span>
                  <input autoComplete="street-address" maxLength={200} value={ship.addr} onChange={setS('addr')} placeholder="Số nhà, đường, phường/xã, quận/huyện" aria-invalid={bad('addr')} data-ship-bad={bad('addr') ? '1' : undefined} className={`${INPUT} mt-1 !h-9 !text-[13px] ${bad('addr') ? '!border-red-500' : ''}`} />
                </label>
                <label className="block text-[12.5px] font-medium text-slate-700 sm:col-span-2">
                  Ghi chú <span className="font-normal text-slate-500">(tùy chọn)</span>
                  <input maxLength={150} value={ship.note} onChange={setS('note')} placeholder="Ví dụ: giao giờ hành chính" className={`${INPUT} mt-1 !h-9 !text-[13px]`} />
                </label>
                <fieldset className="sm:col-span-2">
                  <legend className="text-[12.5px] font-medium text-slate-700">Hình thức thanh toán</legend>
                  <div className="mt-1 grid gap-2.5 sm:grid-cols-2">
                    {(
                      [
                        ['bank', 'Chuyển khoản', 'Quét mã QR, nhân viên xác nhận'],
                        ['cod', 'Tiền mặt', 'Trả khi nhận hàng'],
                      ] as const
                    ).map(([id, name, sub]) => (
                      <label key={id} className={`flex cursor-pointer items-center gap-2.5 rounded-[10px] border px-3 py-2 transition-colors ${payMethod === id ? 'border-[#1D4ED8] bg-[#F5F8FF]' : 'border-slate-200 bg-white hover:border-slate-300'}`}>
                        <input type="radio" name="pay-method" className="h-4 w-4 accent-[#1D4ED8]" checked={payMethod === id} onChange={() => setPayMethod(id)} />
                        <span className="min-w-0">
                          <span className="block text-[13px] font-semibold leading-tight text-slate-900">{name}</span>
                          <span className="block text-[11.5px] font-normal leading-tight text-slate-500">{sub}</span>
                        </span>
                      </label>
                    ))}
                  </div>
                </fieldset>
              </div>
              {false && checkList.length > 0 && (
                <p className="mt-4 flex items-center gap-3 rounded-[12px] border border-[#E8E8E8] bg-[#FAFBFD] px-4 py-3 text-[13px] leading-snug text-slate-800">
                  <ShieldCheck className="h-7 w-7 shrink-0 text-emerald-600" strokeWidth={1.5} aria-hidden />
                  Ảnh đạt {passed}/{checkList.length} mục kiểm tra tự động về khuôn mặt, ánh sáng và độ nét.
                </p>
              )}
            </form>
          ) : (
          <>
          <fieldset className={isFree ? 'max-md:hidden' : undefined}>
            <legend className="text-[19px] font-semibold text-slate-900">Chọn cách nhận ảnh</legend>
            <div className="mt-4 rounded-[14px] border border-slate-900 p-5 shadow-[0_0_0_0.5px_#0f172a] sm:p-6">
              <div className="flex items-center gap-3.5 max-md:gap-2.5">
                <span aria-hidden className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-[1.5px] border-slate-900">
                  <span className="h-3 w-3 rounded-full bg-slate-900" />
                </span>
                <h2 className="flex-1 whitespace-nowrap text-[19px] max-md:text-[16px] font-semibold text-slate-900">Ảnh kỹ thuật số</h2>
                <span className="whitespace-nowrap text-[17px] max-md:text-[14px] font-semibold text-slate-900">{isFree ? 'Miễn phí' : (<><span className="max-md:hidden">Gồm trong gói</span><span className="md:hidden">{fmt(total)}</span></>)}</span>
              </div>
              <ul className="mt-4 space-y-3.5 text-[15px]">
                {rows.map(([k, v]) => {
                  const Icon = k === 'Loại ảnh' ? FileImage : k === 'Quốc gia và mục đích' ? Globe : k === 'Kiểm duyệt' ? BadgeCheck : k === 'In và giao ảnh' ? Printer : Package;
                  return (
                    <li key={k} className="flex items-center gap-3.5 text-slate-600">
                      <Icon className="h-6 w-6 shrink-0 text-slate-700" strokeWidth={1.6} aria-hidden />
                      <span>{v}</span>
                    </li>
                  );
                })}
              </ul>
              {outPx && (
                <div className="mt-5 rounded-[12px] bg-[#F6F6F6] px-4 py-3.5 text-[14.5px] text-slate-800 max-md:px-3 max-md:text-[12.5px]">
                  <div className="flex flex-wrap items-center gap-y-2 max-md:flex-nowrap">
                    <span className="mr-4 max-md:hidden">{isFree ? 'Tải về máy:' : (<><span className="max-md:hidden">Nhận ảnh qua:</span><span className="md:hidden">Nhận qua:</span></>)}</span>
                    {(isFree
                      ? [[Download, 'Tệp JPG']]
                      : [
                          [Mail, 'Email'],
                          [MessageCircle, 'Zalo'],
                          [Download, 'Tải trực tiếp'],
                        ]
                    ).map(([Icon, label], i) => {
                      const I = Icon as typeof Mail;
                      return (
                        <span key={label as string} className={`inline-flex items-center gap-2 font-semibold text-[#1D4ED8] ${i > 0 ? 'ml-4 border-l border-slate-300 pl-4 max-md:ml-2.5 max-md:pl-2.5' : ''} max-md:gap-1 max-md:whitespace-nowrap`}>
                          <I className="h-[18px] w-[18px] max-md:h-4 max-md:w-4" strokeWidth={2} aria-hidden />
                          {label as string}
                        </span>
                      );
                    })}
                  </div>
                  {!isFree && <p className="mt-2 text-[14px] max-md:text-[12.5px] leading-snug text-slate-800">Nhân viên sẽ kiểm tra, chỉnh sửa ảnh đạt tiêu chuẩn và làm đẹp tự nhiên cho bạn.</p>}
                </div>
              )}
            </div>
          </fieldset>

          {downloadOptions}

          {false && backendReady && isFree && (
            <div className="mt-6 rounded-xl border border-slate-200 bg-white p-4 text-[13.5px] leading-relaxed text-slate-700">
              {(
                <label className="flex cursor-pointer items-start gap-3">
                  <input type="checkbox" checked={keep} onChange={(e) => setKeep(e.target.checked)} className="mt-1 h-4 w-4 shrink-0 accent-[#1D4ED8]" />
                  <span>
                    Tôi muốn PixaID lưu ảnh của tôi tối đa {settings.retentionDays} ngày để nhân viên xem lại và chỉnh sửa. Không bắt buộc.{' '}
                    <Link to="/bao-ve-du-lieu" target="_blank" className="font-semibold underline">
                      Dữ liệu khuôn mặt
                    </Link>
                  </span>
                </label>
              )}
              {keep && (
                <label className="mt-3 block">
                  <span className="block font-semibold text-slate-900">Số điện thoại hoặc email</span>
                  <span className="block text-slate-600">Để PixaID báo nếu ảnh cần chụp lại. Được xóa cùng ảnh.</span>
                  <input
                    value={contact}
                    onChange={(e) => setContact(e.target.value)}
                    maxLength={120}
                    autoComplete="email"
                    aria-invalid={Boolean(contact) && needContact}
                    placeholder="0912 345 678 hoặc ban@example.com"
                    className="mt-1.5 h-11 w-full rounded-[10px] border border-slate-300 bg-white px-3 text-[14px] outline-none focus:border-[#1D4ED8]"
                  />
                  {contact && needContact && <span className="mt-1 block text-red-700">Số điện thoại hoặc email chưa đúng.</span>}
                </label>
              )}
            </div>
          )}

          {errorBox}
          </>
          )}
        </div>

        <aside aria-label="Đơn hàng" className="space-y-3 border-t border-slate-200 bg-[#F8F8F8] p-4 font-['Montserrat',sans-serif] lg:border-l lg:border-t-0">
          {shipStep && (
            <div className="px-1 pb-1">
              <div className="flex items-center gap-2.5 text-[14px] text-slate-600">
                <button type="button" onClick={() => setShipStep(false)} aria-label="Quay lại" className="flex h-7 w-7 items-center justify-center rounded-full text-slate-600 hover:bg-slate-200"><ArrowLeft className="h-4 w-4" aria-hidden /></button>
                Bước 1/2 : <b className="font-semibold text-slate-900">Địa chỉ giao hàng</b>
              </div>
              <div aria-hidden className="mt-2.5 h-1 rounded-full bg-slate-200"><div className="h-full w-1/2 rounded-full bg-[#1D4ED8]" /></div>
            </div>
          )}
          <div className={`overflow-hidden rounded-[14px] border border-[#E8E8E8] bg-white ${isFree ? "hidden" : ""}`}>
            <div className={`flex min-h-[104px] items-center justify-between gap-3 bg-[linear-gradient(100deg,#D6E4FF_0%,#EAF1FF_55%,#FFFFFF_100%)] px-5 py-4 ${shipStep ? '' : 'max-md:hidden'}`}>
              <div className="min-w-0">
                <p className="text-[16px] font-semibold leading-snug text-slate-950">{doc?.name}</p>
                <p className="mt-0.5 text-[13.5px] text-slate-500">Khổ: {size?.label}</p>
              </div>
              <div className="relative shrink-0 rounded-[10px] bg-white p-1.5 shadow-[0_6px_14px_-8px_rgba(15,23,42,0.3)]">
                <canvas ref={setThumb} style={photoStyle} className="block h-auto w-[54px] rounded-[5px]" role="img" aria-label="Ảnh thẻ đã chọn" />
                <button
                  type="button"
                  onClick={openZoom}
                  aria-label="Xem ảnh lớn"
                  className="absolute -bottom-1.5 -left-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-[#1D4ED8] text-white transition-colors hover:bg-[#1E40AF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                >
                  <Search className="h-3 w-3" strokeWidth={3} aria-hidden />
                </button>
              </div>
            </div>
            <dl className="px-5 py-4">
              {outfitFee > 0 && (
                <div className="mb-2.5 flex items-center justify-between gap-3 text-[14px]">
                  <dt className="text-slate-500">Thay trang phục</dt>
                  <dd className="font-medium tabular-nums text-slate-600">{fmt(outfitFee)}</dd>
                </div>
              )}
              <div className="flex items-center justify-between gap-3 text-[14px]">
                <dt className="text-slate-500">Gói {PLANS[plan].name}</dt>
                <dd className="font-medium tabular-nums text-slate-600">{fmt(planPrice)}</dd>
              </div>
              {printed && (
                <>
                  <div className="mt-2.5 flex items-center justify-between gap-3 text-[14px]">
                    <dt className="text-slate-500">Tiền in ấn</dt>
                    <dd className="font-medium tabular-nums text-slate-600">{fmt(printFee)}</dd>
                  </div>
                  <div className="mt-2.5 flex items-center justify-between gap-3 text-[14px]">
                    <dt className="text-slate-500">Phí giao hàng</dt>
                    <dd className="font-medium tabular-nums text-slate-600">{fmt(shipFee)}</dd>
                  </div>
                </>
              )}
              {paidOff > 0 && (
                <div className="mt-2.5 flex items-center justify-between gap-3 text-[14px]">
                  <dt className="text-emerald-700">Đã trả gói thay trang phục</dt>
                  <dd className="font-medium tabular-nums text-emerald-700">−{fmt(paidOff)}</dd>
                </div>
              )}
              <div className="mt-4 flex items-baseline justify-between gap-3 border-t border-[#EEEEEE] pt-4">
                <dt className="text-[17px] font-semibold text-slate-950">{paidOff > 0 ? 'Còn phải trả' : 'Tổng cộng'}</dt>
                <dd className="text-[21px] font-bold tabular-nums text-[#1D4ED8]">{fmt(total)}</dd>
              </div>
            </dl>
          </div>
          {isFree && asSheet && size && sheetPlan && !shipStep && (
            <div className="max-md:hidden">
              <SheetPanel photo={aiLocked ? photoMark : photo} size={size} plan={sheetPlan} value={sheet} onChange={setSheet} />
            </div>
          )}
          {false && checkList.length > 0 && !shipStep && (
            <p className="flex items-center gap-3.5 rounded-[14px] border border-[#E8E8E8] bg-white px-4 py-3.5 text-[13.5px] leading-snug text-slate-800">
              <ShieldCheck className="h-8 w-8 shrink-0 text-emerald-600" strokeWidth={1.5} aria-hidden />
              Ảnh đạt {passed}/{checkList.length} mục kiểm tra tự động về khuôn mặt, ánh sáng và độ nét.
            </p>
          )}
          <div className="pt-2">
            {isFree ? (
              <div
                className="max-md:fixed max-md:inset-x-0 max-md:bottom-0 max-md:z-40 max-md:border-t max-md:px-4 max-md:pt-3 max-md:backdrop-blur"
                style={isMobile ? { display: typing ? 'none' : undefined, background: 'rgba(255,255,255,0.95)', paddingBottom: 'max(12px, env(safe-area-inset-bottom))', boxShadow: '0 -8px 24px -12px rgba(15,23,42,0.18)' } : undefined}
              >
              <button
                type="button"
                onClick={() => void freeDownload()}
                style={isMobile ? { marginTop: 0, height: 48, borderRadius: 24, fontWeight: 700, background: 'linear-gradient(180deg,#4A78FF 0%,#1646E8 55%,#1038C4 100%)', boxShadow: '0 8px 20px -8px rgba(22,70,232,0.7), inset 0 1px 0 rgba(255,255,255,0.28)' } : undefined}
                disabled={busy || noRoom || needContact}
                className="group relative mt-1 inline-flex h-[52px] w-full items-center justify-center gap-2 overflow-hidden rounded-[12px] bg-[#1D4ED8] text-[16px] font-semibold text-white shadow-[0_10px_22px_-10px_rgba(29,78,216,0.7)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1E40AF] hover:shadow-[0_14px_26px_-10px_rgba(29,78,216,0.8)] active:translate-y-0 active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none"
              >
                <span aria-hidden className="btn-shine pointer-events-none absolute inset-y-0 w-1/4 bg-white/25 group-disabled:hidden" />
                <Download className="relative h-[18px] w-[18px]" aria-hidden /> <span className="relative">{busy ? 'Đang tạo ảnh...' : asSheet ? 'Tải tờ in miễn phí' : 'Tải ảnh miễn phí'}</span>
              </button>
              </div>
            ) : (
              <div
                className="max-md:fixed max-md:inset-x-0 max-md:bottom-0 max-md:z-40 max-md:border-t max-md:px-4 max-md:pt-3 max-md:backdrop-blur"
                style={isMobile ? { display: typing ? 'none' : undefined, background: 'rgba(255,255,255,0.95)', paddingBottom: 'max(12px, env(safe-area-inset-bottom))', boxShadow: '0 -8px 24px -12px rgba(15,23,42,0.18)' } : undefined}
              >
              <button
                type="button"
                onClick={() => void payClick()}
                style={isMobile ? { marginTop: 0, height: 48, borderRadius: 24, fontWeight: 700, background: 'linear-gradient(180deg,#4A78FF 0%,#1646E8 55%,#1038C4 100%)', boxShadow: '0 8px 20px -8px rgba(22,70,232,0.7), inset 0 1px 0 rgba(255,255,255,0.28)' } : undefined}
                disabled={needPhoto || needContact || busy}
                title={needPhoto ? 'Hãy đồng ý cho PixaID lưu ảnh để nhân viên kiểm tra' : undefined}
                className="group relative mt-1 inline-flex h-[52px] w-full items-center justify-center gap-2 overflow-hidden rounded-[12px] bg-[#1D4ED8] text-[16px] font-semibold text-white shadow-[0_10px_22px_-10px_rgba(29,78,216,0.7)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1E40AF] hover:shadow-[0_14px_26px_-10px_rgba(29,78,216,0.8)] active:translate-y-0 active:scale-[0.985] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] disabled:translate-y-0 disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none"
              >
                <span aria-hidden className="btn-shine pointer-events-none absolute inset-y-0 w-1/4 bg-white/25 group-disabled:hidden" />
                {printed && !shipStep ? (
                  <span className="relative flex items-center justify-center gap-2.5">
                    <Truck className="h-[21px] w-[21px]" strokeWidth={1.9} aria-hidden />
                    <span>Giao hàng</span>
                  </span>
                ) : (
                  <span className="relative flex items-center justify-center gap-2.5">
                    <CreditCard className="h-[21px] w-[21px]" strokeWidth={1.9} aria-hidden />
                    <span>{busy ? 'Đang xử lý...' : 'Thanh toán'}</span>
                  </span>
                )}
              </button>
              </div>
            )}
            <button type="button" onClick={() => (shipStep ? setShipStep(false) : back())} className="group/back mt-2 inline-flex h-10 w-full items-center justify-center gap-1.5 rounded-[10px] text-[14px] font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]">
              <ArrowLeft className="h-4 w-4 transition-transform group-hover/back:-translate-x-0.5" aria-hidden /> Quay lại
            </button>
          </div>
          <div aria-hidden className="h-[60px] md:hidden" />
        </aside>
      </div>
      {zoom && (
        <dialog ref={zoomRef} onClose={() => setZoom(null)} onClick={(e) => e.target === zoomRef.current && setZoom(null)} aria-label="Ảnh thẻ lớn" className="m-auto max-h-[92vh] overflow-hidden rounded-[16px] border-0 bg-white p-3 shadow-2xl backdrop:bg-slate-900/60">
          <button type="button" onClick={() => setZoom(null)} aria-label="Đóng" className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-slate-700 shadow hover:text-slate-900">
            <X className="h-5 w-5" aria-hidden />
          </button>
          <img src={zoom} alt="Ảnh thẻ đã chọn" className="block max-h-[calc(92vh-24px)] w-auto rounded-[10px]" />
        </dialog>
      )}
    </section>
  );
}
