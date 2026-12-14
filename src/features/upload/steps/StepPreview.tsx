import { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronRight, Columns2, Download, Crop, Eye, FlipHorizontal2, MoveHorizontal, MoveVertical, RotateCw, ZoomIn, Info, PaintBucket, Lock, RefreshCw, Redo2, RotateCcw, Ruler, Shirt, Smile, Sun, Undo2, UserCheck, X } from 'lucide-react';
import { BG_OPTIONS, HIDDEN_OUTFITS, type BgChoice } from '../docTypes';
import { OUTFIT_LABELS, PLANS, useWizard, type Outfit } from '../wizard';
import { fmt } from '../orderUtils';
import { priceOf, useSettings } from '../../../lib/settings';
import { SHIRTS, useShirtThumbs } from '../outfits';
import { Check } from 'lucide-react';
import { ColorPopover } from './ColorPopover';
import { STARTUP_FEATURES } from '../../../components/layout/startupFeatures';
import { LightPanel } from './LightPanel';
import { SizePicker } from './SizePicker';
import { DialRuler } from './DialRuler';
import { BeautyPanel } from './BeautyPanel';
import { ensureSkinMask, hasSkinMask, skinLit } from '../skinLight';
import { bgCss, cropRect, renderPhoto } from '../imageTools';
import { PRINT_DPI } from '../../print/sizes';
import { editedCut } from '../brush';
import { previewWidth } from '../quality';

const BTN =
  'inline-flex h-10 items-center justify-center gap-2 rounded border border-slate-300 bg-white px-4 text-[14px] font-medium text-slate-800 transition-[background-color,transform] duration-150 hover:bg-slate-50 active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]';

const TAB =
  'group relative mx-1.5 flex w-[calc(100%-12px)] shrink-0 flex-col items-center gap-1 whitespace-nowrap px-0 py-1 text-[10px] font-medium leading-none tracking-tight transition-colors duration-150 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#2563EB]';
/** Các khổ ảnh để chọn, tính bằng mm (rộng, cao). */
const SIZE_CHOICES: [number, number][] = [
  [30, 40], [40, 60], [20, 30], [35, 45], [45, 35], [50, 50], [50.8, 50.8], [50, 70], [15, 20],
  [33, 48], [50, 60], [35, 50], [36, 47], [40, 40], [31, 39], [38, 46],
];
const cmText = (mm: number) => String(mm / 10);

/**
 * Khung vuông quanh đầu vai cho ô xem trước màu nền: giữ đỉnh tóc gần mép trên, chọn cạnh lớn nhất
 * mà ở đáy khung người vẫn phủ kín bề ngang (hai vai chạm mép). Không cỡ nào phủ kín thì lấy cỡ phủ nhiều nhất.
 */
function shoulderSquare(person: HTMLCanvasElement, auto: { cx: number; cy: number; h: number }) {
  const ctx = person.getContext('2d');
  const top = auto.cy - auto.h / 2 + 0.05 * auto.h;
  let best = { side: 0.85 * auto.h, cover: -1 };
  for (let k = 0.95; k >= 0.72; k -= 0.01) {
    const side = k * auto.h;
    const y = Math.min(person.height - 1, Math.round(top + side * 0.97));
    const x = Math.max(0, Math.round(auto.cx - side / 2));
    const w = Math.min(person.width - x, Math.round(side));
    if (!ctx || w <= 0 || y < 0) continue;
    const row = ctx.getImageData(x, y, w, 1).data;
    let left = -1;
    let right = -1;
    for (let i = 0; i < w; i++) {
      if (row[i * 4 + 3] < 128) continue;
      if (left < 0) left = i;
      right = i;
    }
    // đo phần hụt ở bên hụt nhiều hơn, tính theo khung đặt giữa khuôn mặt
    const gap = left < 0 ? side : Math.max(x + left - (auto.cx - side / 2), auto.cx + side / 2 - (x + right + 1), 0);
    const cover = 1 - gap / side;
    if (cover > best.cover + 0.002) best = { side, cover };
    if (cover >= 0.99) break;
  }
  return { cx: auto.cx, cy: top + best.side / 2, h: best.side };
}
// thu phóng tính từ 100%, hai mục dịch tính từ giữa; 0 = chưa chỉnh
const CROP_ITEMS = [
  ['zoom', 'Thu phóng', ZoomIn],
  ['ox', 'Dịch ngang', MoveHorizontal],
  ['oy', 'Dịch dọc', MoveVertical],
  ['angle', 'Xoay thẳng', RotateCw],
  ['flip', 'Lật ngang', FlipHorizontal2],
] as const;

/** Icon trong ô bo vuông; chỉ mục đang chọn có nền xanh nhạt, chữ nhỏ bên dưới. */
const TONE = { idle: 'text-slate-500 group-hover:bg-slate-100 group-hover:text-slate-900', on: 'bg-blue-50 text-[#2563EB]', text: 'text-[#2563EB] font-semibold' };
const TONES: Record<string, typeof TONE> = { outfit: TONE, size: TONE, expert: TONE, bg: TONE, info: TONE, adjust: TONE, beauty: TONE, light: TONE };

const TILE = 'flex h-11 w-[52px] [@media(max-height:820px)]:h-10 [@media(max-height:820px)]:w-12 items-center justify-center rounded-[10px] transition-colors duration-150 [&_svg]:h-5 [&_svg]:w-5 [&_svg]:stroke-[1.7]';

type ToolBtnProps = {
  label: string;
  wide?: boolean;
  pressed?: boolean;
  children: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'aria-label'>;

/** Nút công cụ có chú thích hiện khi rê chuột hoặc focus bàn phím. */
function ToolBtn({ label, wide, pressed, children, className = '', ...rest }: ToolBtnProps) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={pressed}
      {...rest}
      className={`group/tip relative inline-flex h-8 items-center justify-center gap-1.5 rounded-[8px] text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#2563EB] disabled:pointer-events-none disabled:opacity-35 ${wide ? 'px-2.5' : 'w-8'} ${pressed ? 'bg-blue-50 text-[#2563EB]' : ''} ${className}`}
    >
      {children}
      <span role="tooltip" className="pointer-events-none absolute bottom-full left-1/2 z-20 mb-2 w-max max-w-[220px] -translate-x-1/2 rounded-[6px] bg-slate-900 px-2 py-1 text-center text-[12px] font-medium leading-snug text-white opacity-0 shadow-lg transition-opacity duration-150 group-hover/tip:opacity-100 group-focus-visible/tip:opacity-100">
        {label}
      </span>
    </button>
  );
}

export function StepPreview() {
  const { custom, setCustom, plan, setPlan, review, setReview, req, setReq, work, crop, setCrop, sizeIdx, setSizeIdx, go, bump, bg, setBg, setOutfit, outfit, version, outPx, doc, size, image, next, canNext } = useWizard();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  // giữ nút so sánh để xem ảnh gốc
  const [peek, setPeek] = useState(false);
  const [picking, setPicking] = useState(false);
  const frameRef = useRef<HTMLDivElement>(null);
  // bề rộng khung xem trước trên màn hình (điểm CSS), để vẽ đúng số điểm sẽ hiện
  const [frameW, setFrameW] = useState(0);
  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    const watch = new ResizeObserver(([entry]) => setFrameW(entry.contentRect.width));
    watch.observe(el);
    return () => watch.disconnect();
  }, []);

  useEffect(() => {
    const cv = canvasRef.current;
    const w = work.current;
    if (!cv || !w.original || !w.auto || !outPx) return;
    const cut = w.dressed[outfit] ?? w.cutout;
    const useCut = bg !== 'original' && !peek && cut;
    const source = useCut ? editedCut(cut, w.restored ?? w.original, w.strokes) : (w.restored ?? w.original);
    const aspect = outPx.w / outPx.h;
    const width = previewWidth(frameW, window.devicePixelRatio || 1, cropRect(w.auto, aspect, crop, source.width, source.height).w);
    const out = renderPhoto({
      source: peek ? source : skinLit(source, useCut ? cut : (w.restored ?? w.original), w.enhance),
      outW: width,
      outH: Math.round(width / aspect),
      auto: w.auto,
      crop,
      bgColor: bg === 'original' || peek ? w.edgeColor : BG_OPTIONS[bg].color,
      watermark: false,
    });
    cv.width = out.width;
    cv.height = out.height;
    cv.getContext('2d')?.drawImage(out, 0, 0);
  }, [crop, bg, outfit, version, outPx, work, frameW, peek]);

  // vùng da mặt, cổ của ảnh đang xem: tính một lần cho mỗi áo, xong thì vẽ lại
  useEffect(() => {
    const w = work.current;
    const base = (bg !== 'original' ? (w.dressed[outfit] ?? w.cutout) : null) ?? w.restored ?? w.original;
    if (!base || !w.faceBox || hasSkinMask(base)) return;
    ensureSkinMask(base, w.faceBox).then(bump, () => {}); // mô hình lỗi thì giữ ảnh chưa chỉnh
  }, [bg, outfit, work, bump]);

  // mục tùy chỉnh đang xem
  const [open, setOpen] = useState<'bg' | 'outfit' | 'size' | 'adjust' | 'beauty' | 'light' | 'expert' | 'info'>('outfit');
  const wk = work.current;
  const settings = useSettings();
  const isFree = plan === 'free';
  const nextRef = useRef(next);
  nextRef.current = next;
  // đã chọn trong bảng Nâng cấp (kể cả gói miễn phí): sang bước kế tiếp, các lần sau không hỏi lại
  useEffect(() => {
    const go = () => {
      window.setTimeout(() => nextRef.current(), 0);
    };
    window.addEventListener('pixaid:export-continue', go);
    return () => window.removeEventListener('pixaid:export-continue', go);
  }, []);
  // mỗi lần bấm Xuất ảnh đều mở bảng chọn gói; chọn xong mới sang bước kế tiếp
  const exportPhoto = () => {
    window.dispatchEvent(new CustomEvent('pixaid:open-upgrade', { detail: { export: true } }));
  };
  const paidPrice = priceOf(settings, 'startup');
  const dressedFor = (o: Outfit) => wk.dressed[o] ?? null;
  const canDress = Object.keys(wk.dressed).length > 0;
  const thumbs = useShirtThumbs();
  const strictDoc = doc?.id === 'visa' || doc?.id === 'passport';
  const canSwap = wk.cutoutApplied;
  const bgChoices: { id: BgChoice; label: string; color: string | null }[] = [
    ...Object.entries(BG_OPTIONS)
      .filter(([id, v]) => id !== 'custom' && (!v.hidden || id === doc?.bg))
      .map(([id, v]) => ({ id, label: v.label, color: v.color })),
    { id: 'original', label: 'Giữ nền gốc', color: null },
  ];
  // người đã tách nền, cắt vuông sát đầu vai để hai vai chạm mép ô xem trước màu nền
  const person = wk.dressed[outfit] ?? wk.cutout;
  const personUrl = useMemo(() => {
    if (!person || !wk.auto) return '';
    const near = shoulderSquare(person, wk.auto);
    return renderPhoto({ source: person, outW: 260, outH: 260, auto: near, crop: { zoom: 1, ox: 0, oy: 0 }, bgColor: 'rgba(0,0,0,0)', watermark: false }).toDataURL();
  }, [person, wk.auto]);
  // áo mẫu cần nền đã tách, nên hai lựa chọn này đi cùng nhau
  const pickBg = (b: BgChoice) => {
    setBg(b);
    if (b === 'original') setOutfit('original');
  };
  const pickCustom = (hex: string) => {
    BG_OPTIONS.custom.color = hex.toUpperCase();
    setBg('custom');
    bump();
  };
  const childLabel = (group: string, o: Outfit) => (group === 'Trẻ em' ? OUTFIT_LABELS[o].replace(/ nam$/, ' bé trai').replace(/ nữ$/, ' bé gái') : OUTFIT_LABELS[o]);
  // xử lý lại ảnh từ đầu với cùng khổ, bỏ các chỉnh sửa tay
  const regenerate = () => {
    if (Array.isArray(wk.strokes) && wk.strokes.length > 0 && !window.confirm('Tạo lại ảnh sẽ bỏ các nét sửa nền bằng cọ. Tiếp tục?')) return;
    if (custom) setCustom({ ...custom });
    else setSizeIdx(sizeIdx);
    go(5);
  };
  // lịch sử chỉnh sửa để hoàn tác và làm lại
  type Snap = { crop: typeof crop; bg: string; outfit: Outfit; custom: string; strokes: typeof wk.strokes };
  const snapNow = (): Snap => ({ crop: { ...crop }, bg, outfit, custom: BG_OPTIONS.custom.color, strokes: [...wk.strokes] });
  const snapKey = (x: Snap) => JSON.stringify([x.crop, x.bg, x.outfit, x.custom, x.strokes.length]);
  const hist = useRef<{ past: Snap[]; future: Snap[]; base: Snap | null }>({ past: [], future: [], base: null });
  const [histTick, setHistTick] = useState(0);
  const flush = () => {
    const h = hist.current;
    const now = snapNow();
    if (!h.base) h.base = now;
    else if (snapKey(h.base) !== snapKey(now)) {
      h.past.push(h.base);
      h.future = [];
      h.base = now;
      setHistTick((n) => n + 1);
    }
  };
  const flushRef = useRef(flush);
  flushRef.current = flush;
  const currentKey = snapKey(snapNow());
  useEffect(() => {
    const t = window.setTimeout(() => flushRef.current(), 400);
    return () => window.clearTimeout(t);
  }, [currentKey]);
  const applySnap = (x: Snap) => {
    hist.current.base = x;
    BG_OPTIONS.custom.color = x.custom;
    setCrop(x.crop);
    setBg(x.bg);
    setOutfit(x.outfit);
    work.current.strokes = [...x.strokes];
    bump();
    setHistTick((n) => n + 1);
  };
  const undo = () => {
    flush();
    const h = hist.current;
    const prev = h.past.pop();
    if (!prev || !h.base) return;
    h.future.push(h.base);
    applySnap(prev);
  };
  const redo = () => {
    flush();
    const h = hist.current;
    const nxt = h.future.pop();
    if (!nxt || !h.base) return;
    h.past.push(h.base);
    applySnap(nxt);
  };
  void histTick;
  const [otherOpen, setOtherOpen] = useState(() => !!custom && !SIZE_CHOICES.some(([w, h]) => w === custom.wMm && h === custom.hMm));
  const [otherW, setOtherW] = useState('');
  const [otherH, setOtherH] = useState('');
  const [otherErr, setOtherErr] = useState('');
  const pickSize = (w: number, h: number, other = false) => {
    if (size && size.wMm === w && size.hMm === h && !other) return;
    setOtherOpen(other);
    const k = doc ? doc.sizes.findIndex((x) => x.wMm === w && x.hMm === h) : -1;
    if (k >= 0 && !other) setSizeIdx(k);
    else setCustom({ wMm: w, hMm: h });
    go(5);
  };
  const [moreOutfits, setMoreOutfits] = useState<Record<string, boolean>>({});
  const pickOutfit = (o: Outfit) => {
    setOutfit(o);
    if (o !== 'original' && bg === 'original' && doc) setBg(doc.bg);
  };

  // xem ảnh phóng to ở độ phân giải xuất ra
  const zoomRef = useRef<HTMLDialogElement>(null);
  const [zoomUrl, setZoomUrl] = useState('');
  const openZoom = () => {
    const w = work.current;
    if (!w.original || !w.auto || !outPx) return;
    const cut = w.dressed[outfit] ?? w.cutout;
    const useCut = bg !== 'original' && cut;
    const source = useCut ? editedCut(cut, w.restored ?? w.original, w.strokes) : (w.restored ?? w.original);
    const out = renderPhoto({
      source: skinLit(source, useCut ? cut : (w.restored ?? w.original), w.enhance),
      outW: outPx.w,
      outH: outPx.h,
      auto: w.auto,
      crop,
      bgColor: bg === 'original' ? w.edgeColor : BG_OPTIONS[bg].color,
      watermark: false,
    });
    setZoomUrl(out.toDataURL('image/jpeg', 0.92));
    zoomRef.current?.showModal();
  };

  return (
    <section aria-labelledby="step-title">
      <h1 id="step-title" className="sr-only">
        Ảnh thẻ của bạn đã sẵn sàng!
      </h1>

      <div className="grid items-start gap-6 md:grid-cols-[minmax(0,500px)_1fr] lg:gap-0">
        <div className="order-2 w-full md:order-1">
          <div className="flex h-[max(460px,calc(100vh-72px))] overflow-hidden bg-white">
            <div role="tablist" aria-orientation="vertical" className="flex w-[80px] shrink-0 flex-col items-stretch justify-between gap-1 overflow-y-auto [scrollbar-width:none] border-r border-slate-200 bg-white pb-3 pt-0.5">
              <button
                type="button"
                role="tab"
                aria-selected={open === 'outfit'}
                onClick={() => setOpen('outfit')}
                className={TAB + (open === 'outfit' ? ' ' + TONES.outfit.text : ' text-slate-500')}
              >
                <span className={TILE + ' ' + (open === 'outfit' ? TONES.outfit.on : TONES.outfit.idle)}>
                  <Shirt className="h-6 w-6" aria-hidden />
                </span>
                Trang phục
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={open === 'size'}
                onClick={() => setOpen('size')}
                className={TAB + (open === 'size' ? ' ' + TONES.size.text : ' text-slate-500')}
              >
                <span className={TILE + ' ' + (open === 'size' ? TONES.size.on : TONES.size.idle)}>
                  <Ruler className="h-6 w-6" aria-hidden />
                </span>
                Kích thước
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={open === 'expert'}
                onClick={() => setOpen('expert')}
                className={TAB + (open === 'expert' ? ' ' + TONES.expert.text : ' text-slate-500')}
              >
                <span className={TILE + ' relative ' + (open === 'expert' ? TONES.expert.on : TONES.expert.idle)}>
                  <UserCheck className="h-6 w-6" aria-hidden />
                  <span className="absolute -right-1 -top-0.5 rounded-[4px] bg-[#2563EB] px-1 py-px text-[9px] font-bold leading-none text-white ring-2 ring-white">
                    {Math.round(paidPrice / 1000)}k
                  </span>
                </span>
                Chuyên viên
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={open === 'bg'}
                onClick={() => setOpen('bg')}
                className={TAB + (open === 'bg' ? ' ' + TONES.bg.text : ' text-slate-500')}
              >
                <span className={TILE + ' ' + (open === 'bg' ? TONES.bg.on : TONES.bg.idle)}>
                  <PaintBucket className="h-6 w-6" aria-hidden />
                </span>
                Phông nền
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={open === 'light'}
                onClick={() => setOpen('light')}
                className={TAB + (open === 'light' ? ' ' + TONES.light.text : ' text-slate-500')}
              >
                <span className={TILE + ' ' + (open === 'light' ? TONES.light.on : TONES.light.idle)}>
                  <Sun className="h-6 w-6" aria-hidden />
                </span>
                Độ sáng
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={open === 'adjust'}
                onClick={() => setOpen('adjust')}
                className={TAB + (open === 'adjust' ? ' ' + TONES.adjust.text : ' text-slate-500')}
              >
                <span className={TILE + ' ' + (open === 'adjust' ? TONES.adjust.on : TONES.adjust.idle)}>
                  <Crop className="h-6 w-6" aria-hidden />
                </span>
                Căn chỉnh
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={open === 'beauty'}
                onClick={() => setOpen('beauty')}
                className={TAB + (open === 'beauty' ? ' ' + TONES.beauty.text : ' text-slate-500')}
              >
                <span className={TILE + ' ' + (open === 'beauty' ? TONES.beauty.on : TONES.beauty.idle)}>
                  <Smile className="h-6 w-6" aria-hidden />
                </span>
                Làm đẹp
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={open === 'info'}
                onClick={() => setOpen('info')}
                className={TAB + (open === 'info' ? ' ' + TONES.info.text : ' text-slate-500')}
              >
                <span className={TILE + ' ' + (open === 'info' ? TONES.info.on : TONES.info.idle)}>
                  <Info className="h-6 w-6" aria-hidden />
                </span>
                Thông tin
              </button>
            </div>
            <div role="tabpanel" className={`relative min-w-0 flex-1 overflow-y-auto p-4 ${open === 'bg' || open === 'size' ? 'no-scrollbar' : 'thin-scroll'}`}>
              {open === 'bg' && (
                <div>
                  <h3 className="mb-4 border-l-4 border-[#2563EB] pl-2 text-[15px] font-semibold leading-tight text-slate-900">Phông nền</h3>
                  <p className="mb-2 text-[12px] font-medium text-slate-500">Màu sắc</p>
                  {/* 3 ô vuông một hàng, trải hết bề ngang */}
                  <div className="grid grid-cols-3 gap-2">
                    {/* ô đầu: bảng màu để chọn màu tùy ý */}
                    <div className="relative">
                    <button
                      type="button"
                      title="Chọn màu tùy ý"
                      disabled={!canSwap}
                      aria-expanded={picking}
                      onClick={() => setPicking((v) => !v)}
                      className={`group block w-full text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${canSwap ? 'cursor-pointer' : 'cursor-not-allowed opacity-40'}`}
                    >
                      <span aria-hidden className={`grid aspect-square grid-cols-4 overflow-hidden rounded-[4px] border transition-transform duration-150 group-hover:-translate-y-0.5 ${bg === 'custom' ? 'border-[#2563EB] ring-2 ring-[#2563EB]' : 'border-slate-400'}`}>
                        {['#ffffff', '#f44336', '#e91e63', '#9c27b0', '#673ab7', '#3f51b5', '#2196f3', '#03a9f4', '#00bcd4', '#009688', '#4caf50', '#8bc34a', '#cddc39', '#ffeb3b', '#ffc107', '#ff9800'].map((c) => (
                          <span key={c} style={{ background: c }} />
                        ))}
                      </span>
                      <span className={`mt-1.5 block text-[12px] leading-tight ${bg === 'custom' ? 'font-semibold text-[#2563EB]' : 'font-medium text-slate-700'}`}>Màu tùy chọn</span>
                    </button>
                    {picking && <ColorPopover value={BG_OPTIONS.custom.color} onChange={pickCustom} onClose={() => setPicking(false)} />}
                    </div>
                    {[...bgChoices].sort((x, y) => Number(y.id === 'original') - Number(x.id === 'original')).map((b) => {
                      const disabled = b.id !== 'original' && !canSwap;
                      const on = bg === b.id;
                      const src = b.color && personUrl ? personUrl : image?.url;
                      return (
                        <label
                          key={b.id}
                          className={`group relative block text-center has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-[#2563EB] ${disabled ? 'cursor-not-allowed opacity-40' : 'cursor-pointer'}`}
                        >
                          <input type="radio" name="bg" className="sr-only" disabled={disabled} checked={on} onChange={() => pickBg(b.id)} />
                          <span
                            aria-hidden
                            className={`relative block aspect-square overflow-hidden rounded-[4px] border transition-transform duration-150 group-hover:-translate-y-0.5 ${on ? 'border-[#2563EB] ring-2 ring-[#2563EB]' : 'border-slate-400'}`}
                            style={b.color ? { background: bgCss(b.color) } : undefined}
                          >
                            {src && <img src={src} alt="" className={'absolute inset-0 h-full w-full ' + (b.color && personUrl ? 'object-cover object-top' : 'object-cover object-[50%_25%]')} />}
                          </span>
                          <span className={`mt-1.5 block text-[12px] leading-tight ${on ? 'font-semibold text-[#2563EB]' : 'font-medium text-slate-700'}`}>{b.label}</span>
                        </label>
                      );
                    })}
                  </div>
                  {!canSwap && wk.cutoutReason && (
                    <p className="mt-4 flex items-start gap-2 text-[13px] leading-snug text-slate-600">
                      <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden /> {wk.cutoutReason}
                    </p>
                  )}
                </div>
              )}
              {open === 'outfit' && (
                <>
                  {([
                    ['Phổ biến', SHIRTS.map((x) => x.id as Outfit)],
                    ['Nam', SHIRTS.filter((x) => x.kind === 'male').map((x) => x.id as Outfit)],
                    ['Nữ', SHIRTS.filter((x) => x.kind === 'female').map((x) => x.id as Outfit)],
                    ['Trẻ em', ['shirt-male', 'shirt-female', 'shirt-male-blue', 'shirt-female-blue', 'shirt-male-cream', 'shirt-female-cream'] as Outfit[]],
                  ] as [string, Outfit[]][]).map(([title, ids], gi) => {
                    const list: Outfit[] = gi === 0 ? ['original', ...ids] : ids;
                    const all = list.filter((o) => !HIDDEN_OUTFITS.has(o));
                    if (!all.length) return null;
                    const open6 = !!moreOutfits[title];
                    const shown = open6 ? all : all.slice(0, 6);
                    return (
                      <section key={title} className={gi ? 'mt-5' : ''}>
                        <h3 className="mb-2 border-l-4 border-[#2563EB] pl-2 text-[15px] font-semibold leading-tight text-slate-900">{title}</h3>
                        <div className="grid grid-cols-3 gap-2.5">
                          {shown.map((o) => {
                            const disabled = o !== 'original' && !dressedFor(o);
                            const on = outfit === o;
                            const thumb = o === 'original' ? image?.url : thumbs[o];
                            return (
                              <label
                                key={o}
                                title={childLabel(title, o)}
                                className={`block transition-transform duration-150 has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-[#2563EB] ${disabled ? 'cursor-not-allowed opacity-40' : 'cursor-pointer hover:-translate-y-0.5'}`}
                              >
                                <input type="radio" name={`outfit-${gi}`} /* mỗi nhóm một tên, cùng áo thì cùng được chọn */ className="sr-only" disabled={disabled} checked={on} onChange={() => pickOutfit(o)} />
                                <span className={`relative block aspect-[1/1] w-full overflow-hidden rounded-[12px] border-2 bg-slate-100 transition-colors ${on ? 'border-[#2563EB]' : 'border-slate-200/80 hover:border-slate-300'}`}>
                                  {thumb && <img src={thumb} alt={childLabel(title, o)} className="h-full w-full object-cover object-top" />}
                                  {on && <span aria-hidden className="absolute right-1.5 top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#2563EB] text-white shadow"><Check className="h-3 w-3" strokeWidth={3} /></span>}
                                </span>
                                <span className="sr-only">{childLabel(title, o)}</span>
                              </label>
                            );
                          })}
                        </div>
                        {all.length > 6 && (
                          <button type="button" onClick={() => setMoreOutfits((m) => ({ ...m, [title]: !open6 }))} className="mt-3 flex h-11 w-full items-center justify-center rounded-[12px] border-2 border-slate-200/80 bg-white text-[16px] font-semibold text-[#2563EB] transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]">
                            {open6 ? 'Thu gọn' : 'Xem thêm'}
                          </button>
                        )}
                      </section>
                    );
                  })}
                  {!canDress && <p className="mt-4 text-[13px] leading-snug text-slate-600">Chưa ghép được áo cho ảnh này. Cần ảnh chân dung rõ mặt và AI tách nền chạy thành công.</p>}
                  {strictDoc && <p className="mt-4 text-[13px] leading-snug text-amber-800">Nhiều nơi không chấp nhận ảnh visa, hộ chiếu đã thay trang phục. Nên giữ áo của bạn.</p>}
                </>
              )}
              {open === 'size' && (
                <div className="flex h-full flex-col">
                  {doc && doc.id !== 'visa' && doc.id !== 'passport' ? (
                    <>
                      <SizePicker choices={SIZE_CHOICES} selected={size} otherOpen={otherOpen} onPick={(w, h) => pickSize(w, h)} onOther={() => setOtherOpen(true)} />
                      {otherOpen && (
                        <form
                          className="mt-4 rounded-[10px] border border-[#e3dfcf] p-3"
                          onSubmit={(e) => {
                            e.preventDefault();
                            const w = Math.round(Number(otherW.replace(',', '.')) * 10 * 10) / 10;
                            const h = Math.round(Number(otherH.replace(',', '.')) * 10 * 10) / 10;
                            if (!(w >= 10 && w <= 300 && h >= 10 && h <= 300)) {
                              setOtherErr('Mỗi cạnh phải từ 1 đến 30 cm.');
                              return;
                            }
                            setOtherErr('');
                            pickSize(w, h, true);
                          }}
                        >
                          <div className="flex items-end gap-2">
                            <label className="min-w-0 flex-1 text-[13px] text-slate-600">
                              Rộng (cm)
                              <input inputMode="decimal" value={otherW} onChange={(e) => setOtherW(e.target.value)} className="mt-1 h-10 w-full rounded border border-slate-300 px-2 text-[15px] text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]" />
                            </label>
                            <span className="pb-2 text-slate-500" aria-hidden>×</span>
                            <label className="min-w-0 flex-1 text-[13px] text-slate-600">
                              Cao (cm)
                              <input inputMode="decimal" value={otherH} onChange={(e) => setOtherH(e.target.value)} className="mt-1 h-10 w-full rounded border border-slate-300 px-2 text-[15px] text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]" />
                            </label>
                          </div>
                          {otherErr && <p role="alert" className="mt-2 text-[13px] text-red-700">{otherErr}</p>}
                          <button type="submit" className={BTN + ' mt-3 w-full'}>Áp dụng</button>
                        </form>
                      )}
                    </>
                  ) : (
                    <>
                      <h3 className="mb-3 text-[16px] font-semibold text-slate-900">Chọn kích thước cần lấy</h3>
                    <p className="text-[14px] leading-relaxed text-slate-600">Loại ảnh này chỉ có một khổ: {size?.label}.</p>
                    </>
                  )}
                  {doc && doc.id !== 'visa' && doc.id !== 'passport' && <p className="mt-2 text-[12px] text-slate-500">Đổi khổ thì ảnh được xử lý lại từ đầu.</p>}
                </div>
              )}
              {open === 'adjust' && (
                <>
                  <h3 className="mb-4 border-l-4 border-[#2563EB] pl-2 text-[15px] font-semibold leading-tight text-slate-900">Căn chỉnh</h3>
                  <p className="-mt-2 mb-3 text-[12px] leading-snug text-slate-500">Đặt khuôn mặt vào giữa khung và giữ đầu thẳng.</p>
                  <DialRuler
                    items={CROP_ITEMS}
                    values={{ zoom: Math.round((crop.zoom - 1) * 100), ox: Math.round(crop.ox * 100), oy: Math.round(crop.oy * 100), angle: crop.angle ?? 0, flip: crop.flip ? 1 : 0 }}
                    toggles={['flip']}
                    min={(key) => ({ zoom: 0, ox: -30, oy: -30, angle: -15, flip: 0 })[key]}
                    max={(key) => ({ zoom: 150, ox: 30, oy: 30, angle: 15, flip: 1 })[key]}
                    format={(v, key) => (key === 'flip' ? (v ? 'Bật' : 'Tắt') : key === 'zoom' ? `${v + 100}%` : (v > 0 ? `+${v}` : String(v)) + (key === 'angle' ? '°' : ''))}
                    onChange={(key, v) => setCrop({ ...crop, [key]: key === 'flip' ? v === 1 : key === 'angle' ? v : key === 'zoom' ? 1 + v / 100 : v / 100 })}
                  />
                </>
              )}
              {open === 'beauty' && (
                <>
                  <h3 className="mb-4 border-l-4 border-[#2563EB] pl-2 text-[15px] font-semibold leading-tight text-slate-900">Làm đẹp</h3>
                  <p className="-mt-2 mb-3 text-[12px] leading-snug text-slate-500">Làm đẹp da mặt và cổ. Ảnh hộ chiếu, visa chỉ nên chỉnh nhẹ.</p>
                  {wk.faceBox ? (
                    <BeautyPanel
                      value={wk.enhance}
                      onChange={(next) => {
                        work.current.enhance = next;
                        bump();
                      }}
                    />
                  ) : (
                    <p className="text-[13px] leading-snug text-slate-600">Không nhận diện được khuôn mặt nên chưa làm đẹp được ảnh này.</p>
                  )}
                </>
              )}
              {open === 'light' && (
                <>
                  <h3 className="mb-4 border-l-4 border-[#2563EB] pl-2 text-[15px] font-semibold leading-tight text-slate-900">Độ sáng</h3>
                  <p className="-mt-2 mb-3 text-[12px] leading-snug text-slate-500">Chỉnh sáng và màu da mặt, cổ. Nền và áo giữ nguyên.</p>
                  <LightPanel
                    value={wk.enhance}
                    onChange={(next) => {
                      work.current.enhance = next;
                      bump();
                    }}
                  />
                </>
              )}
              {open === 'expert' && (
                <>
                  <h3 className="text-[16px] font-semibold text-slate-900">Chuyên viên kiểm duyệt ảnh</h3>
                  {!isFree && (
                    <p className="mt-2 text-[14px] leading-relaxed text-slate-600">Chuyên viên PixaID kiểm tra, làm đẹp và căn chuẩn ảnh trước khi giao. Bạn có thể ghi kèm yêu cầu riêng.</p>
                  )}
                  {isFree ? (
                    <>
                      <div className="mt-3 overflow-hidden rounded-[10px] border border-slate-200 shadow-[0_10px_24px_-18px_rgba(15,23,42,0.45)]">
                        <div className="bg-gradient-to-br from-[#E2F8FF] via-[#ECE8FF] to-[#FBEBF6] px-4 py-3.5">
                          <div>
                            <p className="flex items-center gap-2 text-[13px] font-semibold text-slate-700">
                              <img src="/logo.png" alt="" className="h-5 w-5 rounded-full object-cover" />
                              Gói {PLANS.startup.name}
                            </p>
                            <p className="mt-1.5 text-slate-900">
                              <span className="text-[28px] font-bold leading-none tabular-nums">{fmt(paidPrice)}</span>
                              <span className="ml-1.5 text-[13px] text-slate-500">/ {PLANS.startup.unit}</span>
                            </p>
                          </div>
                        </div>
                        <div className="p-4">
                          {/* cùng danh sách với bảng Nâng cấp */}
                          <ul className="space-y-3">
                            {STARTUP_FEATURES.map(({ t }) => (
                              <li key={t} className="flex items-start gap-2 text-[13px] leading-snug text-slate-800">
                                <Check aria-hidden strokeWidth={2.5} className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#2563EB]" />
                                {t.replace(' (sắp ra mắt)', '').replace('{days}', String(settings.retentionDays))}
                              </li>
                            ))}
                          </ul>
                          <button type="button" onClick={() => setPlan('startup')} className="group relative mt-4 flex h-11 w-full items-center justify-center gap-2 overflow-hidden rounded-[8px] bg-gradient-to-b from-[#3B76F0] to-[#1D55D6] text-[14px] font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_1px_2px_rgba(15,23,42,0.2)] transition-[transform,box-shadow] duration-200 ease-out hover:-translate-y-px hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_8px_18px_-6px_rgba(37,99,235,0.6)] active:translate-y-0 active:shadow-[inset_0_2px_4px_rgba(15,23,42,0.25)] motion-reduce:transform-none motion-reduce:transition-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]">
                            {/* vệt sáng lướt qua khi rê chuột */}
                            <span aria-hidden className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/30 to-transparent transition-[left] duration-700 ease-out group-hover:left-[120%] motion-reduce:hidden" />
                            Chọn gói {PLANS.startup.name}
                            <ChevronRight aria-hidden className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none" />
                          </button>
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="mt-5 space-y-4">
                      <label className="flex cursor-pointer items-center justify-between gap-4 rounded-[8px] border border-slate-200 px-4 py-3 text-[15px] font-medium text-slate-800">
                        Nhờ chuyên viên kiểm duyệt
                        <input type="checkbox" role="switch" checked={review} onChange={(e) => setReview(e.target.checked)} className="h-5 w-5 accent-[#2563EB]" />
                      </label>
                      <label className="block text-[14px] font-medium text-slate-800">
                        Yêu cầu riêng
                        <textarea
                          value={req.notes}
                          onChange={(e) => setReq({ ...req, notes: e.target.value.slice(0, 500) })}
                          rows={3}
                          placeholder="Ví dụ: nộp hồ sơ visa Mỹ, cần nền trắng"
                          className="mt-1.5 w-full resize-none rounded-[8px] border border-slate-300 px-3 py-2 text-[14px] outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
                        />
                      </label>
                      <p className="text-[13px] text-slate-500">Đang chọn gói {PLANS[plan].name}. Dịch vụ kiểm duyệt đang sắp ra mắt.</p>
                      <button type="button" onClick={() => setPlan('free')} className="text-[13px] font-medium text-slate-600 underline-offset-4 hover:underline">
                        Quay về gói Miễn phí
                      </button>
                    </div>
                  )}
                </>
              )}
              {open === 'info' && (
                <>
                  <h3 className="mb-4 border-l-4 border-[#2563EB] pl-2 text-[15px] font-semibold leading-tight text-slate-900">Thông tin ảnh</h3>
                  <div className="rounded-[12px] bg-[linear-gradient(135deg,#0ea5e9_0%,#1d5cf0_55%,#1e36b8_100%)] px-3 py-2.5 text-white">
                    <p className="text-[12px] font-medium text-white/85">{doc?.name}</p>
                    <div className="mt-1 flex flex-wrap items-center justify-between gap-2">
                      <p className="text-[20px] font-bold leading-none tracking-tight tabular-nums">{size?.label}</p>
                    {outPx && (
                      <div className="flex flex-wrap gap-1.5 text-[11px] font-semibold tabular-nums">
                        <span className="rounded-[5px] bg-white px-1.5 py-0.5 text-[#1d4ed8]">{outPx.w} × {outPx.h} px</span>
                        <span className="rounded-[5px] bg-[#ffd84d] px-1.5 py-0.5 text-slate-900">{PRINT_DPI} DPI</span>
                      </div>
                    )}
                    </div>
                  </div>
                  <div className="mt-2.5 space-y-2">
                    {([
                      {
                        name: 'Kích thước',
                        value: size?.label,
                        to: doc && doc.id !== 'visa' && doc.id !== 'passport' ? ('size' as const) : undefined,
                        card: 'bg-amber-50 enabled:hover:bg-amber-100',
                        tile: 'bg-[linear-gradient(135deg,#fbbf24,#f97316)]',
                        label: 'text-amber-800',
                        // hình chữ nhật đúng tỉ lệ khổ ảnh
                        visual: <span className="h-5 rounded-[2px] bg-white" style={outPx ? { aspectRatio: outPx.w + ' / ' + outPx.h } : undefined} />,
                      },
                      {
                        name: 'Nền ảnh',
                        value: bg === 'original' ? 'Giữ nền gốc' : BG_OPTIONS[bg].label,
                        to: 'bg' as const,
                        card: 'bg-emerald-50 enabled:hover:bg-emerald-100',
                        tile: 'bg-[linear-gradient(135deg,#34d399,#0d9488)]',
                        label: 'text-emerald-800',
                        visual:
                          bg === 'original' ? (
                            image && <img src={image.url} alt="" className="h-5 w-5 rounded-full border-2 border-white object-cover" />
                          ) : (
                            <span className="h-5 w-5 rounded-full border-2 border-white" style={{ background: bgCss(BG_OPTIONS[bg].color) }} />
                          ),
                      },
                      {
                        name: 'Trang phục',
                        value: OUTFIT_LABELS[outfit],
                        to: 'outfit' as const,
                        card: 'bg-rose-50 enabled:hover:bg-rose-100',
                        tile: 'bg-[linear-gradient(135deg,#fb7185,#e11d48)]',
                        label: 'text-rose-800',
                        visual: <img src={outfit === 'original' ? image?.url : thumbs[outfit]} alt="" className="h-7 w-7 rounded-[6px] border border-white bg-white object-cover object-top" />,
                      },
                    ]).map((row) => (
                      <button
                        key={row.name}
                        type="button"
                        disabled={!row.to}
                        onClick={() => row.to && setOpen(row.to)}
                        className={'flex w-full items-center gap-2.5 rounded-[10px] p-2 text-left transition-[transform,background-color] duration-150 enabled:cursor-pointer enabled:hover:-translate-y-0.5 enabled:active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ' + row.card}
                      >
                        <span aria-hidden className={'flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] ' + row.tile}>{row.visual}</span>
                        <span className="min-w-0 flex-1">
                          <span className={'block text-[11px] font-semibold leading-tight ' + row.label}>{row.name}</span>
                          <span className="block text-[13px] font-bold leading-snug text-slate-900">{row.value}</span>
                        </span>
                        {row.to && <ChevronRight className={'h-4 w-4 shrink-0 ' + row.label} aria-hidden />}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
        <div className="flex w-full flex-col items-stretch order-1 md:order-2 md:h-[max(460px,calc(100vh-72px))]">
          <div className="relative flex w-full flex-1 flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-slate-100 to-slate-50 px-3 pb-4 pt-4">
            <button
              type="button"
              onClick={exportPhoto}
              disabled={!canNext}
              className="fixed left-1/2 top-3.5 z-[60] hidden h-11 -translate-x-1/2 items-center justify-center gap-2 whitespace-nowrap rounded-[12px] bg-gradient-to-b from-[#2f61f4] to-[#1646E8] px-6 text-[15px] font-semibold tracking-tight text-white shadow-[0_8px_20px_-8px_rgb(22_70_232/0.7),inset_0_1px_0_rgba(255,255,255,0.22)] ring-1 ring-[#1237bd] transition-[background-color,transform] hover:from-[#2756e0] hover:to-[#1139C2] active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1646E8] disabled:cursor-not-allowed disabled:bg-none disabled:bg-slate-200 disabled:text-slate-500 disabled:shadow-none disabled:ring-slate-200 sm:inline-flex"
            >
              <Download className="h-[18px] w-[18px]" aria-hidden /> Xuất ảnh
            </button>
            <div className="w-full max-w-[480px]" style={outPx ? { maxWidth: `min(480px, max(220px, calc((100vh - 272px) * ${outPx.w / outPx.h} + 112px)))` } : undefined}>
              {size && (
                <div className="mb-2 flex items-center gap-2 px-14" aria-hidden>
                  <span className="h-px flex-1 bg-slate-400" />
                  <span className="whitespace-nowrap rounded-[3px] bg-slate-900 px-1.5 py-0.5 text-[12px] font-semibold text-white">{size.wMm / 10} cm</span>
                  <span className="h-px flex-1 bg-slate-400" />
                </div>
              )}
              <div className="flex items-stretch gap-2">
                {size && (
                  <div className="flex w-12 flex-col items-center gap-2" aria-hidden>
                    <span className="w-px flex-1 bg-slate-400" />
                    <span className="whitespace-nowrap rounded-[3px] bg-slate-900 px-1.5 py-0.5 text-[12px] font-semibold text-white">{size.hMm / 10} cm</span>
                    <span className="w-px flex-1 bg-slate-400" />
                  </div>
                )}
                <div ref={frameRef} className="relative w-full overflow-hidden rounded border border-slate-200 bg-slate-100 shadow-[0_18px_40px_-24px_rgb(15_23_42/0.5)]">
                  <canvas ref={canvasRef} className="block h-auto w-full" style={outPx ? { aspectRatio: outPx.w + " / " + outPx.h } : undefined} aria-label="Ảnh thẻ xem trước có chữ PixaID mờ" role="img" />
                </div>
                <div className="w-12" aria-hidden />
              </div>
              <div className="mt-5 flex items-center gap-2">
                <div className="w-12 shrink-0" aria-hidden />
                <div className="min-w-0 flex-1 flex justify-center">
                <div role="toolbar" aria-label="Chỉnh sửa nhanh" className="flex w-[calc(100%+80px)] min-w-[420px] shrink-0 items-center gap-1 rounded-[14px] bg-white px-3 py-1.5 shadow-[0_10px_30px_-10px_rgb(15_23_42/0.25)]">
                  <ToolBtn label="Hoàn tác" onClick={undo} disabled={hist.current.past.length === 0}><Undo2 className="h-[18px] w-[18px]" aria-hidden /></ToolBtn>
                  <ToolBtn label="Làm lại" onClick={redo} disabled={hist.current.future.length === 0}><Redo2 className="h-[18px] w-[18px]" aria-hidden /></ToolBtn>
                  <span className="mx-1 h-5 w-px bg-slate-200" aria-hidden />
                  <ToolBtn label="Đặt lại căn chỉnh" onClick={() => setCrop({ zoom: 1, ox: 0, oy: 0 })}><RotateCcw className="h-[18px] w-[18px]" aria-hidden /></ToolBtn>
                  <ToolBtn label="Tạo lại ảnh từ đầu" onClick={regenerate}><RefreshCw className="h-[18px] w-[18px]" aria-hidden /></ToolBtn>
                  <span className="mx-1 h-5 w-px bg-slate-200" aria-hidden />
                  <ToolBtn
                    label="Giữ chuột để xem ảnh gốc, thả ra để về ảnh đã chỉnh"
                    pressed={peek}
                    onPointerDown={() => setPeek(true)}
                    onPointerUp={() => setPeek(false)}
                    onPointerLeave={() => setPeek(false)}
                    onPointerCancel={() => setPeek(false)}
                    onKeyDown={(e) => (e.key === ' ' || e.key === 'Enter') && setPeek(true)}
                    onKeyUp={() => setPeek(false)}
                    onBlur={() => setPeek(false)}
                  >
                    <Columns2 className="h-[18px] w-[18px]" aria-hidden />
                  </ToolBtn>
                  <ToolBtn label="Xem ảnh lớn" onClick={openZoom}><Eye className="h-[18px] w-[18px]" aria-hidden /></ToolBtn>
                  <input
                    type="range"
                    min={1}
                    max={2.5}
                    step={0.01}
                    value={crop.zoom}
                    onChange={(e) => setCrop({ ...crop, zoom: Number(e.target.value) })}
                    aria-label="Thu phóng"
                    className="mx-3 h-1.5 min-w-[60px] flex-1 cursor-pointer accent-[#2563EB]"
                  />
                  <span className="inline-flex h-8 w-[52px] shrink-0 items-center justify-center rounded-[8px] border border-slate-200 text-[13px] font-medium tabular-nums text-slate-900">{Math.round(crop.zoom * 100)}%</span>
                </div>
                </div>
                <div className="w-12 shrink-0" aria-hidden />
              </div>
            </div>
          </div>
        </div>
      </div>
      <dialog
        ref={zoomRef}
        onClick={(e) => e.target === zoomRef.current && zoomRef.current?.close()}
        className="m-auto max-h-[94vh] max-w-[94vw] overflow-visible bg-transparent p-0 backdrop:bg-slate-900/70 backdrop:backdrop-blur-sm"
      >
        {zoomUrl && <img src={zoomUrl} alt="Ảnh thẻ phóng to" className="block max-h-[92vh] max-w-[92vw] rounded shadow-2xl" />}
        <button
          type="button"
          onClick={() => zoomRef.current?.close()}
          aria-label="Đóng"
          className="absolute -right-3 -top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white text-slate-900 shadow-lg transition-transform duration-150 hover:scale-105 active:scale-95"
        >
          <X className="h-5 w-5" aria-hidden />
        </button>
      </dialog>
    </section>
  );
}
