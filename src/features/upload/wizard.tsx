import type { Light } from './skinLight';
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type Dispatch, type ReactNode, type SetStateAction } from 'react';
import { SHIRTS, type ShirtId } from './outfits';
import { DOC_TYPES, type BgChoice, type DocType, type SizeOption } from './docTypes';
import { PRINT_DPI, customSize, sizeToPx } from '../print/sizes.ts';
import type { Stroke } from './brush';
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
export const OUTFIT_LABELS = Object.fromEntries([['original', 'Giữ áo của tôi'], ...SHIRTS.map((s) => [s.id, s.label])]) as Record<Outfit, string>;

export type PlanId = 'free' | 'startup' | 'pro';
export const PLANS: Record<PlanId, { name: string; unit: string; note: string }> = {
  free: { name: 'Miễn phí', unit: 'lượt', note: `Đúng khổ đã chọn, ${PRINT_DPI} DPI` },
  startup: { name: 'Start up', unit: 'ảnh', note: 'AI chuyên nghiệp (sắp ra mắt)' },
  pro: { name: 'Pro', unit: 'combo', note: 'Nhiều khổ trong một đơn (sắp ra mắt)' },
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
  total: number;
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
  /** các nét cọ khách tự sửa trên nền đã tách */
  strokes: Stroke[];
  cutoutApplied: boolean;
  cutoutReason?: string;
  edgeColor: string;
  face: FaceInfo | null;
  faceSupported: boolean | null;
  metrics: Metrics | null;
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
  auto: null,
  enhance: null,
  faceBox: null,
});

const STORE_KEY = 'pixaid-wizard';
interface Saved {
  docId?: string;
  sizeIdx?: number;
  plan?: PlanId;
}
function loadSaved(): Saved {
  try {
    return JSON.parse(sessionStorage.getItem(STORE_KEY) ?? '{}') as Saved;
  } catch {
    return {};
  }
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
  setSizeIdx: (i: number) => void;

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
  setCustom: (c: { wMm: number; hMm: number } | null) => void;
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

export function WizardProvider({ children, initialDocId }: { children: ReactNode; initialDocId?: string }) {
  const saved = useMemo(loadSaved, []);
  const [step, setStep] = useState(1);
  const [maxStep, setMaxStep] = useState(1);
  const [docId, setDocId] = useState<string | null>(initialDocId ?? saved.docId ?? null);
  const [sizeIdx, setSizeIdxState] = useState(saved.sizeIdx ?? 0);
  const [consent, setConsent] = useState(false);
  const [image, setImage] = useState<LoadedImage | null>(null);
  const [checks, setChecks] = useState<CheckItem[] | null>(null);
  const [checksDone, setChecksDone] = useState(false);
  const [proc, setProc] = useState<ProcItem[] | null>(null);
  const [procDone, setProcDone] = useState(false);
  const [procError, setProcError] = useState<string | null>(null);
  const [crop, setCrop] = useState<CropState>(DEFAULT_CROP);
  const [bg, setBg] = useState<BgChoice>(() => DOC_TYPES.find((d) => d.id === (initialDocId ?? saved.docId))?.bg ?? 'white');
  const [outfit, setOutfit] = useState<Outfit>('original');
  const [plan, setPlan] = useState<PlanId>(saved.plan ?? 'free');
  const [custom, setCustomState] = useState<{ wMm: number; hMm: number } | null>(null);
  const [req, setReq] = useState<Requirements>({ country: 'Việt Nam', purpose: 'Nộp hồ sơ', notes: '' });
  const [qty, setQty] = useState(1);
  const [delivery, setDelivery] = useState<Delivery>({ method: 'digital', name: '', phone: '', address: '' });
  const [review, setReview] = useState(false);
  const [order, setOrder] = useState<Order | null>(null);
  const [version, setVersion] = useState(0);
  const work = useRef<WorkData>(emptyWork());
  const urlRef = useRef<string | null>(null);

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

  // lưu lựa chọn nhẹ để không mất khi tải lại trang (ảnh chỉ giữ trong bộ nhớ)
  useEffect(() => {
    try {
      sessionStorage.setItem(STORE_KEY, JSON.stringify({ docId: docId ?? undefined, sizeIdx, plan } satisfies Saved));
    } catch {
      /* bỏ qua khi trình duyệt chặn lưu trữ */
    }
  }, [docId, sizeIdx, plan]);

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
    work.current = { ...emptyWork(), original: w.original, face: w.face, faceSupported: w.faceSupported, metrics: w.metrics };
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
          work.current = { ...emptyWork(), original: w.original, face: w.face, faceSupported: w.faceSupported, metrics: w.metrics };
        }
        return id;
      });
    },
    [],
  );

  const setCustom = useCallback((c: { wMm: number; hMm: number } | null) => {
    setCustomState(c);
    setProc(null);
    setProcDone(false);
    setCrop(DEFAULT_CROP);
    const w = work.current;
    work.current = { ...emptyWork(), original: w.original, face: w.face, faceSupported: w.faceSupported, metrics: w.metrics };
  }, []);

  const setSizeIdx = useCallback((i: number) => {
    setCustomState(null);
    setSizeIdxState(i);
    setProc(null);
    setProcDone(false);
    setCrop(DEFAULT_CROP);
    const w = work.current;
    work.current = { ...emptyWork(), original: w.original, face: w.face, faceSupported: w.faceSupported, metrics: w.metrics };
  }, []);

  const clearImage = useCallback(() => {
    if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    urlRef.current = null;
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
      const n = Math.min(LAST_STEP, s === 1 ? 4 : s + 1);
      setMaxStep((m) => Math.max(m, n));
      return n;
    });
  }, [canNext]);
  const jump = useCallback((n: number) => {
    setStep(n);
    setMaxStep((m) => Math.max(m, n));
  }, []);
  const back = useCallback(() => setStep((s) => (s === 4 || s === 6 ? 1 : Math.max(1, s - 1))), []);

  const reset = useCallback(() => {
    if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    urlRef.current = null;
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

  useEffect(
    () => () => {
      if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    },
    [],
  );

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
