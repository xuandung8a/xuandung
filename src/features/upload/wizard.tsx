import type { Light } from './skinLight';
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type Dispatch, type ReactNode, type SetStateAction } from 'react';
import { SHIRTS, type ShirtId } from './outfits';
import { AI_OUTFIT } from './aiOutfit';
import { BG_OPTIONS, DOC_TYPES, type BgChoice, type DocType, type SizeOption } from './docTypes';
import { PRINT_DPI, customSize, sizeToPx } from '../print/sizes.ts';
import type { Stroke } from './brush';
import { saveSession, type Session } from './session';
import { bitmapToCanvas, type Auto, type CropState, type FaceInfo, type Metrics } from './imageTools';

export const STEP_LABELS = ['Loại ảnh', 'Thiết lập', 'Chụp / Tải ảnh', 'AI xác minh', 'Tạo ảnh', 'Xem trước', 'Xác nhận', 'Thanh toán'] as const;
export const LAST_STEP = STEP_LABELS.length;

export interface LoadedImage {
  url: string;
  name: string;
  source: 'upload' | 'camera';
  w: number;
  h: number;
}

export type CheckStatus = 'pending' | 'checking' | 'pass' | 'warn' | 'fail' | 'na';
export interface CheckItem {
  id: string;
  label: string;
  status: CheckStatus;
  detail?: string;
  hint?: string;
}

export type ProcStatus = 'pending' | 'running' | 'done' | 'skipped' | 'error';
export interface ProcItem {
  id: string;
  label: string;
  status: ProcStatus;
  detail?: string;
}

export type Outfit = 'original' | ShirtId;
export const OUTFIT_LABELS = Object.fromEntries([['original', 'Giữ áo của tôi'], [AI_OUTFIT, 'AI ghép áo'], ...SHIRTS.map((s) => [s.id, s.label])]) as Record<Outfit, string>;
/** Cập nhật nhãn khi danh mục có thêm hoặc bớt áo do admin tải lên. */
export function refreshOutfitLabels() {
  for (const k of Object.keys(OUTFIT_LABELS)) delete OUTFIT_LABELS[k];
  OUTFIT_LABELS.original = 'Giữ áo của tôi';
  OUTFIT_LABELS[AI_OUTFIT] = 'AI ghép áo';
  for (const o of SHIRTS) OUTFIT_LABELS[o.id] = o.label;
}

export type PlanId = 'free' | 'startup' | 'pro';
export const PLANS: Record<PlanId, { name: string; unit: string; note: string }> = {
  free: { name: 'Miễn phí', unit: 'lượt', note: `Đúng khổ đã chọn, ${PRINT_DPI} DPI` },
  startup: { name: 'Thay trang phục + kiểm duyệt', unit: 'ảnh', note: 'AI chuyên nghiệp' },
  pro: { name: 'Trọn gói', unit: 'combo', note: 'Nhiều khổ trong một đơn' },
};

export interface Requirements {
  country: string;
  purpose: string;
  notes: string;
}
export interface Delivery {
  method: 'digital' | 'print';
  name: string;
  phone: string;
  address: string;
}
export interface TrackStep {
  label: string;
  state: 'done' | 'current' | 'pending';
}

export interface Order {
  /** khóa đi kèm mã đơn do máy chủ cấp */
  key?: string;
  /** mã ảnh đã gửi lên máy chủ, để hỏi kết quả kiểm tra */
  photoId?: string;
  country: string;
  purpose: string;
  notes: string;
  review: boolean;
  address?: string;
  track: TrackStep[];
  code: string;
  createdAt: string;
  docName: string;
  sizeLabel: string;
  plan: PlanId;
  qty: number;
  delivery: 'digital' | 'print';
  /** chuyển khoản (mặc định) hoặc tiền mặt thu khi giao hàng */
  payment?: 'bank' | 'cod';
  total: number;
  /** đơn kiểm duyệt có tính tiền thay trang phục */
  aiOutfit?: boolean;
  /** đơn thay trang phục đã trả tiền, được trừ vào đơn Trọn gói */
  outfitCode?: string;
  outfitKey?: string;
  /** đơn chỉ thay trang phục đã trả tiền: ảnh nằm trên máy khách, không chờ nhân viên duyệt */
  outfitOnly?: boolean;
  /** trả tiền để AI thay áo kiểu này: nhận tiền xong quay lại chạy */
  tryStyle?: string;
  status: string;
}

/** Dữ liệu nặng (canvas) không nằm trong state để tránh render lại; đọc qua ref. */
export interface WorkData {
  original: HTMLCanvasElement | null;
  /** ảnh gốc đã phục hồi nhẹ, null nếu không cần; dùng cho cọ khôi phục */
  restored: HTMLCanvasElement | null;
  cutout: HTMLCanvasElement | null;
  /** bản đã mặc áo mẫu, null nếu không ghép được */
  dressed: Partial<Record<Outfit, HTMLCanvasElement>>;
  /** ảnh AI đang giữ đã trả tiền; chưa trả thì xem có chữ chìm và không lưu được */
  aiPaid?: boolean;
  /** đơn đã trả tiền cho ảnh thay trang phục đang xem */
  aiOrder?: { code: string; key: string };
  /** các nét cọ khách tự sửa trên nền đã tách */
  strokes: Stroke[];
  cutoutApplied: boolean;
  cutoutReason?: string;
  edgeColor: string;
  face: FaceInfo | null;
  faceSupported: boolean | null;
  metrics: Metrics | null;
  /** các lưu ý (cảnh báo vàng) của bước kiểm tra, nhắc lại ở bước xem trước */
  notes: string[];
  auto: Auto | null;
  enhance: Light | null;
  /** khung khuôn mặt trên ảnh gốc, để chỉnh sáng riêng vùng da */
  faceBox: { x: number; y: number; w: number; h: number } | null;
}

const emptyWork = (): WorkData => ({
  original: null,
  restored: null,
  cutout: null,
  dressed: {},
  strokes: [],
  cutoutApplied: false,
  edgeColor: '#ffffff',
  face: null,
  faceSupported: null,
  metrics: null,
  notes: [],
  auto: null,
  enhance: null,
  faceBox: null,
});

const STORE_KEY = 'pixaid-wizard';
interface Saved {
  docId?: string;
  sizeIdx?: number;
}
function loadSaved(): Saved {
  try {
    return JSON.parse(sessionStorage.getItem(STORE_KEY) ?? '{}') as Saved;
  } catch {
    return {};
  }
}

/** Phần trạng thái được giữ lại qua lần tải lại trang. */
export interface Kept {
  docId: string | null;
  sizeIdx: number;
  step: number;
  maxStep: number;
  consent: boolean;
  image: Omit<LoadedImage, 'url'>;
  checks: CheckItem[] | null;
  checksDone: boolean;
  proc: ProcItem[] | null;
  procDone: boolean;
  crop: CropState;
  bg: BgChoice;
  bgCustom: string;
  outfit: Outfit;
  plan: PlanId;
  custom: { wMm: number; hMm: number } | null;
  req: Requirements;
  qty: number;
  delivery: Delivery;
  review: boolean;
  order: Order | null;
}

interface Wizard {
  step: number;
  maxStep: number;
  go: (n: number) => void;
  next: () => void;
  back: () => void;
  jump: (n: number) => void;
  canNext: boolean;

  docId: string | null;
  doc: DocType | null;
  sizeIdx: number;
  size: SizeOption | null;
  outPx: { w: number; h: number } | null;
  setDoc: (id: string) => void;
  /** `keep`: giữ kết quả đã xử lý (tách nền, trang phục), chỉ đổi khổ; xem StepPreview */
  setSizeIdx: (i: number, keep?: boolean) => void;

  consent: boolean;
  setConsent: (v: boolean) => void;
  image: LoadedImage | null;
  setImageFromBlob: (blob: Blob, name: string, source: 'upload' | 'camera') => Promise<void>;
  clearImage: () => void;

  checks: CheckItem[] | null;
  setChecks: (c: CheckItem[] | null | ((p: CheckItem[] | null) => CheckItem[] | null)) => void;
  checksDone: boolean;
  setChecksDone: (v: boolean) => void;

  proc: ProcItem[] | null;
  setProc: (p: ProcItem[] | null | ((p: ProcItem[] | null) => ProcItem[] | null)) => void;
  procDone: boolean;
  setProcDone: (v: boolean) => void;
  procError: string | null;
  setProcError: (e: string | null) => void;
  resetProcess: () => void;

  crop: CropState;
  setCrop: (c: CropState) => void;
  bg: BgChoice;
  setBg: (b: BgChoice) => void;
  outfit: Outfit;
  setOutfit: (o: Outfit) => void;

  plan: PlanId;
  setPlan: (p: PlanId) => void;
  custom: { wMm: number; hMm: number } | null;
  setCustom: (c: { wMm: number; hMm: number } | null, keep?: boolean) => void;
  req: Requirements;
  setReq: (r: Requirements) => void;
  qty: number;
  setQty: (n: number) => void;
  delivery: Delivery;
  setDelivery: (d: Delivery) => void;
  review: boolean;
  setReview: (v: boolean) => void;
  order: Order | null;
  setOrder: Dispatch<SetStateAction<Order | null>>;

  work: { current: WorkData };
  version: number;
  bump: () => void;
  reset: () => void;
}

const Ctx = createContext<Wizard | null>(null);

export function useWizard(): Wizard {
  const v = useContext(Ctx);
  if (!v) throw new Error('useWizard phải nằm trong WizardProvider');
  return v;
}

const DEFAULT_CROP: CropState = { zoom: 1, ox: 0, oy: 0 };

export function WizardProvider({ children, initialDocId, session }: { children: ReactNode; initialDocId?: string; session?: Session<Kept> | null }) {
  const saved = useMemo(loadSaved, []);
  const [was] = useState(() => {
    if (session) BG_OPTIONS.custom.color = session.state.bgCustom;
    return session?.state;
  });
  const [step, setStep] = useState(was?.step ?? 1);
  const [maxStep, setMaxStep] = useState(was?.maxStep ?? 1);
  const [docId, setDocId] = useState<string | null>(was?.docId ?? initialDocId ?? saved.docId ?? null);
  const [sizeIdx, setSizeIdxState] = useState(was?.sizeIdx ?? saved.sizeIdx ?? 0);
  const [consent, setConsent] = useState(was?.consent ?? false);
  const [image, setImage] = useState<LoadedImage | null>(null);
  const [checks, setChecks] = useState<CheckItem[] | null>(was?.checksDone ? was.checks : null);
  const [checksDone, setChecksDone] = useState(was?.checksDone ?? false);
  const [proc, setProc] = useState<ProcItem[] | null>(was?.procDone ? was.proc : null);
  const [procDone, setProcDone] = useState(was?.procDone ?? false);
  const [procError, setProcError] = useState<string | null>(null);
  const [crop, setCrop] = useState<CropState>(was?.crop ?? DEFAULT_CROP);
  const [bg, setBg] = useState<BgChoice>(() => was?.bg ?? DOC_TYPES.find((d) => d.id === (initialDocId ?? saved.docId))?.bg ?? 'white');
  const [outfit, setOutfit] = useState<Outfit>(was?.outfit ?? 'original');
  // gói trả phí không được nhớ qua lần tải lại: chỉ giữ gói của đơn đã tạo để trang thanh toán vẫn đúng
  const [plan, setPlan] = useState<PlanId>(was?.order?.plan ?? 'free');
  const [custom, setCustomState] = useState<{ wMm: number; hMm: number } | null>(was?.custom ?? null);
  const [req, setReq] = useState<Requirements>(was?.req ?? { country: 'Việt Nam', purpose: 'Nộp hồ sơ', notes: '' });
  const [qty, setQty] = useState(was?.qty ?? 1);
  const [delivery, setDelivery] = useState<Delivery>(was?.delivery ?? { method: 'digital', name: '', phone: '', address: '' });
  const [review, setReview] = useState(was?.review ?? false);
  const [order, setOrder] = useState<Order | null>(was?.order ?? null);
  const [version, setVersion] = useState(0);
  const work = useRef<WorkData>(session?.work ?? emptyWork());
  const urlRef = useRef<string | null>(null);
  const photoRef = useRef<Blob | null>(session?.photo ?? null);

  const doc = useMemo(() => DOC_TYPES.find((d) => d.id === docId) ?? null, [docId]);
  const size = useMemo<SizeOption | null>(
    () => (custom ? customSize(custom.wMm, custom.hMm) : doc ? (doc.sizes[Math.min(sizeIdx, doc.sizes.length - 1)] ?? null) : null),
    [custom, doc, sizeIdx],
  );
  const outPx = size ? sizeToPx(size) : null;
  const bump = useCallback(() => setVersion((v) => v + 1), []);

  // cửa sổ Nâng cấp ở thanh trên gửi gói được chọn về đây
  useEffect(() => {
    const on = (e: Event) => {
      const p = (e as CustomEvent<PlanId>).detail;
      if (p === 'free' || p === 'startup' || p === 'pro') setPlan(p);
    };
    window.addEventListener('pixaid:set-plan', on);
    return () => window.removeEventListener('pixaid:set-plan', on);
  }, []);

  // lưu lựa chọn nhẹ để không mất khi tải lại trang
  useEffect(() => {
    try {
      sessionStorage.setItem(STORE_KEY, JSON.stringify({ docId: docId ?? undefined, sizeIdx } satisfies Saved));
    } catch {
      /* bỏ qua khi trình duyệt chặn lưu trữ */
    }
  }, [docId, sizeIdx]);

  const invalidateResults = useCallback(() => {
    setChecks(null);
    setChecksDone(false);
    setProc(null);
    setProcDone(false);
    setProcError(null);
    setCrop(DEFAULT_CROP);
    setOutfit('original');
    work.current = { ...emptyWork(), original: work.current.original };
    bump();
  }, [bump]);

  const resetProcess = useCallback(() => {
    setProc(null);
    setProcDone(false);
    setProcError(null);
    setCrop(DEFAULT_CROP);
    const w = work.current;
    work.current = { ...emptyWork(), original: w.original, face: w.face, faceSupported: w.faceSupported, metrics: w.metrics, notes: w.notes };
    bump();
  }, [bump]);

  const setDoc = useCallback(
    (id: string) => {
      setDocId((prev) => {
        if (prev !== id) {
          setSizeIdxState(0);
          setCustomState(null);
          const d = DOC_TYPES.find((x) => x.id === id);
          if (d) setBg(d.bg);
          setOutfit('original');
          // đổi loại giấy tờ thì kết quả xử lý cũ không còn đúng, tiêu chí kiểm tra cũng có thể khác
          setChecks(null);
          setChecksDone(false);
          setProc(null);
          setProcDone(false);
          setCrop(DEFAULT_CROP);
          const w = work.current;
          work.current = { ...emptyWork(), original: w.original, face: w.face, faceSupported: w.faceSupported, metrics: w.metrics, notes: w.notes };
        }
        return id;
      });
    },
    [],
  );

  const setCustom = useCallback((c: { wMm: number; hMm: number } | null, keep = false) => {
    setCustomState(c);
    setCrop(DEFAULT_CROP);
    if (keep) return;
    setProc(null);
    setProcDone(false);
    setCrop(DEFAULT_CROP);
    const w = work.current;
    work.current = { ...emptyWork(), original: w.original, face: w.face, faceSupported: w.faceSupported, metrics: w.metrics, notes: w.notes };
  }, []);

  const setSizeIdx = useCallback((i: number, keep = false) => {
    setCustomState(null);
    setSizeIdxState(i);
    setCrop(DEFAULT_CROP);
    if (keep) return;
    setProc(null);
    setProcDone(false);
    setCrop(DEFAULT_CROP);
    const w = work.current;
    work.current = { ...emptyWork(), original: w.original, face: w.face, faceSupported: w.faceSupported, metrics: w.metrics, notes: w.notes };
  }, []);

  const clearImage = useCallback(() => {
    if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    urlRef.current = null;
    photoRef.current = null;
    setImage(null);
    work.current = emptyWork();
    invalidateResults();
  }, [invalidateResults]);

  const setImageFromBlob = useCallback(
    async (blob: Blob, name: string, source: 'upload' | 'camera') => {
      const bmp = await createImageBitmap(blob);
      const original = bitmapToCanvas(bmp, 1600);
      const w = bmp.width;
      const h = bmp.height;
      bmp.close();
      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
      const url = URL.createObjectURL(blob);
      urlRef.current = url;
      photoRef.current = blob;
      work.current = { ...emptyWork(), original };
      setImage({ url, name, source, w, h });
      invalidateResults();
      work.current.original = original;
    },
    [invalidateResults],
  );

  const canNext = useMemo(() => {
    if (step === 1) return !!doc;
    if (step === 2) return !!size;
    if (step === 4) return checksDone && !(checks ?? []).some((c) => c.status === 'fail');
    if (step === 5) return procDone;
    if (step === 6) return procDone;
    return false;
  }, [step, doc, size, checksDone, checks, procDone]);

  const go = useCallback(
    (n: number) => {
      if (n >= 1 && n <= maxStep && n <= LAST_STEP) setStep(n);
    },
    [maxStep],
  );
  // Bước 2 (Thiết lập) và 3 (Chụp / Tải ảnh) đã gộp vào bước 1, nên bước 1 nối thẳng với bước 4.
  const next = useCallback(() => {
    if (!canNext) return;
    setStep((s) => {
      const n = Math.min(LAST_STEP, s === 1 ? 4 : s === 6 ? 8 : s + 1);
      setMaxStep((m) => Math.max(m, n));
      return n;
    });
  }, [canNext]);
  const jump = useCallback((n: number) => {
    setStep(n);
    setMaxStep((m) => Math.max(m, n));
  }, []);
  const back = useCallback(() => setStep((s) => (s === 4 || s === 6 ? 1 : s === 8 ? 6 : Math.max(1, s - 1))), []);

  const reset = useCallback(() => {
    if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    urlRef.current = null;
    photoRef.current = null;
    setImage(null);
    setStep(1);
    setMaxStep(1);
    setOrder(null);
    setConsent(false);
    setReq({ country: 'Việt Nam', purpose: 'Nộp hồ sơ', notes: '' });
    setCustomState(null);
    setQty(1);
    setDelivery({ method: 'digital', name: '', phone: '', address: '' });
    setReview(false);
    setBg(doc?.bg ?? 'white');
    work.current = emptyWork();
    invalidateResults();
  }, [doc, invalidateResults]);

  // đường dẫn ảnh gốc khôi phục được tạo và thu hồi cùng một chỗ
  useEffect(() => {
    if (session && photoRef.current) {
      urlRef.current = URL.createObjectURL(photoRef.current);
      setImage({ ...session.state.image, url: urlRef.current });
    }
    return () => {
      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    };
  }, [session]);

  // ghi lại phiên đang làm, gộp các thay đổi liên tiếp
  useEffect(() => {
    const t = window.setTimeout(() => {
      const photo = photoRef.current;
      if (!image || !photo) {
        void saveSession(null);
        return;
      }
      const w = work.current;
      const { url: _url, ...meta } = image;
      const state: Kept = { docId, sizeIdx, step, maxStep, consent, image: meta, checks, checksDone, proc, procDone, crop, bg, bgCustom: BG_OPTIONS.custom.color, outfit, plan, custom, req, qty, delivery, review, order };
      // đang xử lý dở thì chỉ giữ ảnh gốc và kết quả kiểm tra, tải lại sẽ xử lý tiếp
      void saveSession({ state, photo, work: procDone ? { ...w } : { ...emptyWork(), original: w.original, face: w.face, faceSupported: w.faceSupported, metrics: w.metrics, notes: w.notes } });
    }, 300);
    return () => window.clearTimeout(t);
  }, [image, docId, sizeIdx, step, maxStep, consent, checks, checksDone, proc, procDone, crop, bg, outfit, plan, custom, req, qty, delivery, review, order, version]);

  const value: Wizard = {
    step, maxStep, go, next, back, jump, canNext,
    docId, doc, sizeIdx, size, outPx, setDoc, setSizeIdx,
    consent, setConsent, image, setImageFromBlob, clearImage,
    checks, setChecks, checksDone, setChecksDone,
    proc, setProc, procDone, setProcDone, procError, setProcError, resetProcess,
    crop, setCrop, bg, setBg, outfit, setOutfit,
    plan, setPlan, custom, setCustom, req, setReq, qty, setQty, delivery, setDelivery, review, setReview, order, setOrder,
    work, version, bump, reset,
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
