/** Trình sửa ảnh của nhân viên. Chỉnh trên ảnh đã dựng đúng khổ in; ảnh gốc của khách không bị ghi đè. */
import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, Brush, Crop, Eye, Focus, RotateCcw, Save, SunMedium, Undo2, Wand2, ZoomIn, ZoomOut } from 'lucide-react';
import { BrushEditor } from '../upload/BrushEditor';
import { editedCut, type Stroke } from '../upload/brush';
import { BG_OPTIONS } from '../upload/docTypes';
import { useCatalog } from '../upload/catalog';
import { bgCss, cropRect, fillBg, renderPhoto } from '../upload/imageTools';
import { adjustRgba, meanLuma, NO_ADJUST, type Adjust } from './adjust';
import { fileUrl, loadCanvas, saveEdit, type PhotoRow, type PhotoSettings } from './store';

const NO_LIGHT = { brightness: 1, contrast: 1 };
const base = 'inline-flex h-9 items-center justify-center gap-2 rounded px-3 text-[13px] font-semibold transition-colors disabled:pointer-events-none disabled:opacity-40';
const ghost = `${base} border border-slate-200 bg-white text-slate-700 hover:bg-slate-50`;
const blue = `${base} bg-[#1d8fe1] px-4 text-white hover:bg-[#1779c2]`;
// nút nổi trên vùng ảnh nền tối
const onDark = `${base} text-slate-200 hover:bg-white/10 aria-pressed:bg-[#1d8fe1] aria-pressed:text-white`;
const TABS = [
  ['tone', 'Ánh sáng', SunMedium],
  ['detail', 'Độ nét', Focus],
  ['frame', 'Khung & nền', Crop],
] as const;

function Slider({ label, value, min, max, step, neutral, onChange }: { label: string; value: number; min: number; max: number; step: number; neutral: number; onChange: (v: number) => void }) {
  // hiện mức lệch so với giá trị gốc, theo thang 100
  const shown = Math.round((value - neutral) * 100);
  return (
    <div>
      <div className="flex items-center gap-2">
        <span className="mr-auto text-[13px] font-medium text-slate-700">{label}</span>
        {shown !== 0 && (
          <button type="button" aria-label={`Đặt lại ${label}`} title="Đặt lại mục này" onClick={() => onChange(neutral)} className="text-slate-400 hover:text-[#1d8fe1]">
            <Undo2 className="h-3.5 w-3.5" aria-hidden />
          </button>
        )}
        <span className={`w-11 rounded border border-slate-200 py-0.5 text-center text-xs font-semibold tabular-nums ${shown ? 'text-[#1d8fe1]' : 'text-slate-500'}`}>{shown > 0 ? `+${shown}` : shown}</span>
      </div>
      <input
        type="range"
        aria-label={label}
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        onDoubleClick={() => onChange(neutral)}
        className="mt-1 w-full cursor-pointer accent-[#1d8fe1]"
      />
    </div>
  );
}

/** Dựng ảnh đúng khổ: chỉnh riêng phần người rồi mới đặt lên nền, để màu nền đúng tuyệt đối. */
function compose(source: HTMLCanvasElement, s: PhotoSettings, adjust: Adjust) {
  const person = renderPhoto({ source, outW: s.outW, outH: s.outH, auto: s.auto, crop: s.crop, bgColor: s.bgColor ? 'rgba(0,0,0,0)' : '#ffffff', enhance: s.enhance });
  const ctx = person.getContext('2d', { willReadFrequently: true });
  if (!ctx) return null;
  const pixels = ctx.getImageData(0, 0, s.outW, s.outH);
  adjustRgba(pixels.data, s.outW, s.outH, adjust);
  ctx.putImageData(pixels, 0, 0);
  if (s.bgColor) {
    ctx.globalCompositeOperation = 'destination-over';
    fillBg(ctx, s.bgColor, s.outW, s.outH);
    ctx.globalCompositeOperation = 'source-over';
  }
  return person;
}

export function PhotoEditor({ photo, onClose }: { photo: PhotoRow; onClose: () => void }) {
  const saved = photo.settings.edited ?? photo.settings;
  const [images, setImages] = useState<{ original: HTMLCanvasElement; cutout: HTMLCanvasElement | null } | null>(null);
  const [settings, setSettings] = useState<PhotoSettings>(saved);
  const [strokes, setStrokes] = useState<Stroke[]>([]);
  const [brushing, setBrushing] = useState(false);
  const [tab, setTab] = useState<(typeof TABS)[number][0]>('tone');
  const [comparing, setComparing] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const [note, setNote] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  // lưu xong là khóa, muốn sửa tiếp phải chờ bên kiểm duyệt trả về
  const [locked, setLocked] = useState(false);
  const view = useRef<HTMLDivElement>(null);
  // áp dụng màu nền admin đã thêm hoặc ẩn; xong thì dựng lại danh sách màu
  useCatalog();

  useEffect(() => {
    void (async () => {
      const [original, cutout] = await Promise.all([loadCanvas(fileUrl(photo.id, 'original')), loadCanvas(fileUrl(photo.id, 'cutout'))]);
      if (original) setImages({ original, cutout });
      else setNote('Không tải được ảnh gốc.');
    })().catch(() => setNote('Không tải được ảnh.'));
  }, [photo]);

  const cut = useMemo(() => (images?.cutout ? editedCut(images.cutout, images.original, strokes) : null), [images, strokes]);
  const source = images ? (settings.bgColor && cut ? cut : images.original) : null;
  const adjust = settings.adjust ?? NO_ADJUST;
  const light = settings.enhance ?? NO_LIGHT;
  const result = useMemo(() => (source ? compose(source, settings, settings.adjust ?? NO_ADJUST) : null), [source, settings]);
  // so sánh: cùng khung và nền, bỏ mọi chỉnh sáng, màu, nét
  const before = useMemo(() => (source && comparing ? compose(source, { ...settings, enhance: null }, NO_ADJUST) : null), [source, settings, comparing]);

  useEffect(() => {
    const shown = before ?? result;
    if (!shown || !view.current) return;
    shown.className = zoomed ? 'block max-w-none shadow-lg' : 'block max-h-[max(300px,calc(100vh-320px))] w-auto max-w-full shadow-2xl';
    shown.style.width = zoomed ? `${shown.width * 2}px` : '';
    view.current.replaceChildren(shown);
  }, [result, before, zoomed]);

  const patch = (p: Partial<PhotoSettings>) => {
    setSettings((s) => ({ ...s, ...p }));
    setNote(null);
  };
  const tune = (p: Partial<Adjust>) => patch({ adjust: { ...adjust, ...p } });

  /** Đưa độ sáng trung bình của người về mức dễ nhìn và làm nét vừa phải. */
  const auto = () => {
    if (!source) return;
    const probe = renderPhoto({ source, outW: settings.outW, outH: settings.outH, auto: settings.auto, crop: settings.crop, bgColor: settings.bgColor ? 'rgba(0,0,0,0)' : '#ffffff' });
    const data = probe.getContext('2d')?.getImageData(0, 0, probe.width, probe.height).data;
    const mean = data ? meanLuma(data) : null;
    if (!mean) return;
    patch({
      enhance: { brightness: Math.round(Math.min(1.2, Math.max(0.9, 138 / mean)) * 100) / 100, contrast: 1.05 },
      adjust: { ...adjust, shadows: mean < 115 ? 0.35 : 0.15, sharpness: 0.6, smooth: 0.15 },
    });
  };

  const save = async () => {
    if (!result) return;
    setBusy(true);
    setNote(null);
    try {
      await saveEdit(photo, settings, result);
      setLocked(true);
      setNote('Đã lưu bản sửa. Ảnh gốc vẫn được giữ.');
    } catch {
      setNote('Không lưu được. Hãy thử lại.');
    } finally {
      setBusy(false);
    }
  };

  const { crop, bgColor, outW, outH } = settings;
  const rect = images ? cropRect(settings.auto, outW / outH, crop, images.original.width, images.original.height) : null;
  // khung cắt ít điểm ảnh hơn khổ in thì ảnh bị phóng lên, nguyên nhân mờ mà làm nét không cứu hết được
  const stretched = rect ? outH / rect.h : 0;

  return (
    <div className="flex flex-col overflow-hidden border-t-[3px] border-[#1d8fe1] bg-white shadow-sm lg:h-[max(480px,calc(100vh-148px))]">
      <div className="flex flex-wrap items-center gap-3 border-b border-slate-200 px-4 py-2.5">
        <button type="button" aria-label="Quay lại" title="Quay lại" className={`${ghost} w-9 !px-0`} onClick={onClose}>
          <ArrowLeft className="h-4 w-4" aria-hidden />
        </button>
        <div className="mr-auto flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1">
          <p className="truncate text-[15px] font-bold text-slate-900">Đơn {photo.order_code}</p>
          {[photo.doc_name, photo.size_label, `${outW}×${outH} px`].map((tag) => (
            <span key={tag} className="rounded bg-slate-100 px-2 py-1 text-xs font-medium text-slate-600">
              {tag}
            </span>
          ))}
        </div>
        <button type="button" className={blue} disabled={!result || busy || locked} onClick={() => void save()}>
          <Save className="h-4 w-4" aria-hidden /> {busy ? 'Đang lưu...' : 'Lưu bản sửa'}
        </button>
      </div>
      {note && (
        <p role="status" className="border-b border-slate-200 bg-sky-50 px-4 py-2 text-sm text-sky-800">
          {note}
        </p>
      )}

      <div className="grid min-h-0 flex-1 lg:grid-cols-[minmax(0,1fr)_320px] lg:grid-rows-[minmax(0,1fr)]">
        <div className="flex min-h-0 min-w-0 flex-col bg-[#262a31]">
          <div className="flex min-h-[420px] flex-1 overflow-auto p-5 lg:min-h-0">
            <div ref={view} className="m-auto" />
            {!images && !note && <p className="m-auto text-sm text-slate-300">Đang tải ảnh...</p>}
          </div>
          <div className="flex flex-wrap justify-center gap-1 border-t border-white/10 p-2">
            <button type="button" className={`${onDark} select-none`} aria-pressed={comparing} disabled={!result} onClick={() => setComparing((v) => !v)}>
              <Eye className="h-4 w-4" aria-hidden /> {comparing ? 'Đang xem trước khi chỉnh' : 'So sánh trước khi chỉnh'}
            </button>
            <button type="button" className={onDark} aria-pressed={zoomed} disabled={!result} onClick={() => setZoomed((v) => !v)}>
              {zoomed ? <ZoomOut className="h-4 w-4" aria-hidden /> : <ZoomIn className="h-4 w-4" aria-hidden />} {zoomed ? 'Thu vừa khung' : 'Soi nét 200%'}
            </button>
          </div>
        </div>

        <div className="flex min-h-0 flex-col border-l border-slate-200">
          <div role="tablist" aria-label="Nhóm công cụ" className="grid grid-cols-3 border-b border-slate-200">
            {TABS.map(([id, label, Icon]) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={tab === id}
                onClick={() => setTab(id)}
                className={`-mb-px flex h-14 flex-col items-center justify-center gap-1 border-b-2 text-xs font-semibold ${tab === id ? 'border-[#1d8fe1] bg-sky-50 text-[#1d8fe1]' : 'border-transparent text-slate-500 hover:bg-slate-50 hover:text-slate-900'}`}
              >
                <Icon className="h-[18px] w-[18px]" aria-hidden />
                {label}
              </button>
            ))}
          </div>
          <div className="min-h-0 flex-1 space-y-4 overflow-y-auto p-4">
            {tab === 'tone' && (
              <>
                <Slider label="Độ sáng" value={light.brightness} min={0.7} max={1.4} step={0.01} neutral={1} onChange={(v) => patch({ enhance: { ...light, brightness: v } })} />
                <Slider label="Tương phản" value={light.contrast} min={0.7} max={1.4} step={0.01} neutral={1} onChange={(v) => patch({ enhance: { ...light, contrast: v } })} />
                <Slider label="Kéo sáng vùng tối" value={adjust.shadows} min={-1} max={1} step={0.01} neutral={0} onChange={(v) => tune({ shadows: v })} />
                <Slider label="Độ đậm màu" value={adjust.saturation} min={0} max={2} step={0.01} neutral={1} onChange={(v) => tune({ saturation: v })} />
                <Slider label="Nhiệt độ màu (lạnh – ấm)" value={adjust.warmth} min={-1} max={1} step={0.01} neutral={0} onChange={(v) => tune({ warmth: v })} />
              </>
            )}
            {tab === 'detail' && (
              <>
                <Slider label="Làm nét" value={adjust.sharpness} min={0} max={2} step={0.05} neutral={0} onChange={(v) => tune({ sharpness: v })} />
                <Slider label="Mịn da, giảm nhiễu" value={adjust.smooth} min={0} max={1} step={0.05} neutral={0} onChange={(v) => tune({ smooth: v })} />
                <p className="text-xs leading-relaxed text-slate-500">Bấm “Soi nét 200%” để kiểm tra. Làm nét quá tay sẽ có viền sáng quanh tóc và mắt.</p>
                {stretched > 1.15 && (
                  <p className="rounded-md bg-amber-50 p-3 text-xs leading-relaxed text-amber-900">
                    Ảnh gốc trong khung này bị phóng to {stretched.toFixed(1)} lần mới đủ khổ in. Làm nét chỉ giúp một phần; nên đề nghị khách gửi ảnh rõ hơn.
                  </p>
                )}
              </>
            )}
            {tab === 'frame' && (
              <>
                <Slider label="Phóng to" value={crop.zoom} min={1} max={2} step={0.01} neutral={1} onChange={(v) => patch({ crop: { ...crop, zoom: v } })} />
                <Slider label="Dịch ngang" value={crop.ox} min={-0.5} max={0.5} step={0.005} neutral={0} onChange={(v) => patch({ crop: { ...crop, ox: v } })} />
                <Slider label="Dịch dọc" value={crop.oy} min={-0.5} max={0.5} step={0.005} neutral={0} onChange={(v) => patch({ crop: { ...crop, oy: v } })} />
                {images?.cutout ? (
                  <>
                    <fieldset>
                      <legend className="text-sm font-medium text-slate-700">Màu nền</legend>
                      <div className="mt-2 grid grid-cols-2 gap-2">
                        {Object.entries(BG_OPTIONS).filter(([id, b]) => !b.hidden && id !== 'custom').map(([, b]) => b).map((b) => (
                          <button
                            key={b.color}
                            type="button"
                            aria-pressed={bgColor === b.color}
                            onClick={() => patch({ bgColor: b.color })}
                            className={`${ghost} !justify-start ${bgColor === b.color ? '!border-[#1d8fe1] !bg-sky-50' : ''}`}
                          >
                            <span aria-hidden className="h-4 w-4 shrink-0 rounded border border-slate-300" style={{ background: bgCss(b.color) }} />
                            <span className="truncate">{b.label}</span>
                          </button>
                        ))}
                      </div>
                    </fieldset>
                    <button type="button" className={`${ghost} w-full`} disabled={!cut || !bgColor} onClick={() => setBrushing(true)}>
                      <Brush className="h-4 w-4" aria-hidden /> Sửa viền bằng cọ
                    </button>
                    {strokes.length > 0 && <p className="text-xs text-amber-800">Nét cọ chỉ giữ trong ảnh đã lưu; mở lại sẽ bắt đầu từ viền ban đầu.</p>}
                  </>
                ) : (
                  <p className="text-xs text-slate-500">Ảnh này không có bản tách nền nên không đổi được màu nền.</p>
                )}
              </>
            )}
          </div>
          <div className="grid grid-cols-2 gap-2 border-t border-slate-200 bg-slate-50 p-3">
            <button type="button" className={ghost} disabled={!result} onClick={auto}>
              <Wand2 className="h-4 w-4" aria-hidden /> Tự động
            </button>
            <button
              type="button"
              className={ghost}
              disabled={!result}
              onClick={() => {
                // về đúng bản khách đã nhận, không kéo theo bản sửa cũ
                const { edited: _old, ...first } = photo.settings;
                patch({ ...first, adjust: NO_ADJUST });
                setStrokes([]);
              }}
            >
              <RotateCcw className="h-4 w-4" aria-hidden /> Đặt lại tất cả
            </button>
          </div>
        </div>
      </div>

      {brushing && cut && images?.cutout && bgColor && (
        <BrushEditor
          cut={images.cutout}
          original={images.original}
          view={cropRect(settings.auto, outW / outH, crop, images.original.width, images.original.height)}
          bgColor={bgColor}
          enhance={settings.enhance}
          initial={strokes}
          onCancel={() => setBrushing(false)}
          onDone={(s) => {
            setStrokes(s);
            setBrushing(false);
          }}
        />
      )}
    </div>
  );
}
