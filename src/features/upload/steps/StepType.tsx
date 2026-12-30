import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, ImageIcon } from 'lucide-react';
import { BG_OPTIONS, DOC_TYPES } from '../docTypes';
import { PRINT_DPI, sizeToPx } from '../../print/sizes.ts';
import { useWizard } from '../wizard';
import { PhotoInput } from '../PhotoInput';
import { CountryField, CountryNote } from './StepSetup';

const INK = '#0F1B26';
const MUTED = '#5B6B7F';
const DEEP = '#2563EB';
const PANEL = '#EAF1FD';
const LINE = '#DFE7F2';

const SELECT_CLS =
  'h-[40px] w-full cursor-pointer appearance-none rounded-[10px] border border-[#E4E7EC] shadow-[0_1px_2px_rgba(16,24,40,0.05)] bg-white font-[inherit] px-3.5 pr-10 text-[13.5px] text-[#0F1B26] outline-none transition-colors hover:border-[#CBD2DC] data-[empty=true]:text-[#5B6B7F] focus-visible:border-[#2563EB] focus-visible:ring-2 focus-visible:ring-[#2563EB]/20';

/** Ô chọn: máy tính dùng thẻ chọn gốc; điện thoại dùng danh sách gọn của riêng mình (danh sách gốc trên điện thoại quá to). */
function Pick({ value, onChange, options, placeholder }: { value: string; onChange: (v: string) => void; options: { value: string; label: string }[]; placeholder?: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);
  const current = options.find((o) => o.value === value);
  return (
    <span ref={ref} className="relative block">
      <select value={value} data-empty={!value} onChange={(e) => onChange(e.target.value)} className={`${SELECT_CLS} max-md:hidden`}>
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        data-empty={!value}
        onClick={() => setOpen((v) => !v)}
        className={`${SELECT_CLS} hidden text-left max-md:block`}
      >
        <span className="block truncate">{current?.label ?? placeholder ?? ''}</span>
      </button>
      <ChevronDown className={`pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 transition-transform ${open ? 'max-md:rotate-180' : ''}`} style={{ color: MUTED }} aria-hidden />
      {open && (
        <ul role="listbox" className="absolute inset-x-0 top-full z-30 md:hidden" style={{ background: '#fff', border: '1px solid #767676' }}>
          {placeholder && (
            <li role="option" aria-selected={!value} onClick={() => { onChange(''); setOpen(false); }} style={{ padding: '5px 16px', fontSize: 14, lineHeight: '20px', background: !value ? '#1A66D6' : undefined, color: !value ? '#fff' : INK }}>
              {placeholder}
            </li>
          )}
          {options.map((o) => (
            <li
              key={o.value}
              role="option"
              aria-selected={o.value === value}
              onClick={() => { onChange(o.value); setOpen(false); }}
              style={{ padding: '5px 16px', fontSize: 14, lineHeight: '20px', background: o.value === value ? '#1A66D6' : undefined, color: o.value === value ? '#fff' : INK }}
            >
              {o.label}
            </li>
          ))}
        </ul>
      )}
    </span>
  );
}

function Tick() {
  return (
    <span className="inline-flex h-[18px] w-[18px] items-center justify-center rounded-full bg-[#DBE7FB] text-[#2563EB]">
      <Check className="h-3 w-3" strokeWidth={3} aria-hidden />
    </span>
  );
}

export function StepType() {
  const { docId, doc, setDoc, sizeIdx, setSizeIdx, size: wizSize } = useWizard();
  const size = wizSize ?? doc?.sizes[sizeIdx] ?? doc?.sizes[0];

  return (
    <section aria-labelledby="step-title" className="pt-0 font-[Inter,sans-serif]" style={{ color: INK }}>
      {/* điện thoại: tiêu đề nằm ngoài khung */}
      <p aria-hidden className="mb-3 text-[17px] font-semibold leading-tight tracking-tight md:hidden">
        Chọn loại ảnh bạn cần
      </p>
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        {/* Trái: biểu mẫu */}
        <div className="rounded-2xl border bg-white p-5" style={{ borderColor: LINE }}>
          <h1 id="step-title" className="text-[17px] font-semibold leading-tight tracking-tight max-md:hidden">
            Chọn loại ảnh bạn cần
          </h1>

          <label className="mt-5 block max-md:mt-0">
            <span className="mb-1.5 block text-[13px] font-medium">Chọn loại ảnh</span>
            <Pick value={docId ?? ''} onChange={setDoc} placeholder="Chọn loại ảnh thẻ" options={DOC_TYPES.map((d) => ({ value: d.id, label: d.name }))} />
          </label>

          {doc && (doc.id === 'visa' || doc.id === 'passport') && (
            <div className="mt-4">
              <CountryField docId={doc.id} />
            </div>
          )}

          {!doc && (
            <div className="mt-4 flex items-center gap-4 rounded-xl p-4" style={{ background: PANEL }}>
              <span className="flex h-[76px] w-[108px] shrink-0 items-center justify-center rounded-lg bg-white/70" style={{ color: MUTED }}>
                <ImageIcon className="h-7 w-7" strokeWidth={1.5} aria-hidden />
              </span>
              <p className="text-[13px] leading-relaxed" style={{ color: MUTED }}>
                Chọn loại ảnh ở trên để xem kích thước, độ phân giải và nền ảnh theo đúng tiêu chuẩn.
              </p>
            </div>
          )}

          {doc && size && (
            <>
              <div className="mt-4 flex items-center gap-4 rounded-xl border px-4 py-3" style={{ background: '#EEF3FD', borderColor: '#E1EAF9' }}>
                <img src={doc.sample} alt="" className="h-auto w-auto max-h-[64px] max-w-[96px] shrink-0 rounded-[2px] object-contain" />
                <div className="min-w-0">
                  <p className="text-[14px] font-semibold leading-tight tracking-tight">{doc.name}</p>
                  {doc.desc && <p className="mt-1 text-[11px] leading-[1.45]" style={{ color: MUTED }}>{doc.desc}</p>}
                </div>
              </div>

              {doc.sizes.length > 1 && doc.id !== 'visa' && (
                <label className="mt-4 block">
                  <span className="mb-1.5 block text-[13px] font-medium">Kích thước ảnh</span>
                  <Pick value={String(Math.min(sizeIdx, doc.sizes.length - 1))} onChange={(v) => setSizeIdx(Number(v))} options={doc.sizes.map((x, i) => ({ value: String(i), label: x.label }))} />
                </label>
              )}

              <div className="mt-4">
                {doc.id === 'visa' || doc.id === 'passport' ? (
                  <CountryNote docId={doc.id} />
                ) : (
                  <CountryNote docId={doc.id} text={`Khổ ${size.label}, nền ${BG_OPTIONS[doc.bg].label.toLowerCase()}. Hãy đối chiếu kích thước và nền ảnh với yêu cầu của cơ quan tiếp nhận hồ sơ.`} />
                )}
              </div>
            </>
          )}

          <PhotoInput />
        </div>

        {/* Phải: thông số */}
        {!doc && (
          <aside aria-label="Hướng dẫn chọn loại ảnh" className="rounded-2xl border bg-white p-5" style={{ borderColor: LINE }}>
            <h2 className="text-[20px] font-semibold tracking-tight">Chọn loại ảnh như thế nào?</h2>
            <ol className="mt-5 space-y-4">
              {[
                ['Chọn loại ảnh thẻ', 'Mỗi loại giấy tờ có kích thước và nền ảnh riêng. PixaID tự áp dụng đúng tiêu chuẩn sau khi bạn chọn.'],
                ['Xem thông số ngay bên cạnh', 'Kích thước, độ phân giải và khung ảnh mẫu hiện ra để bạn đối chiếu trước khi tiếp tục.'],
                ['Cần kích thước khác?', 'Chọn mục "Kích thước ảnh" trong danh sách để lấy các cỡ phổ biến như 2×3, 3.5×4.5, 5×5 cm.'],
              ].map(([t, d], i) => (
                <li key={t} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[14px] font-semibold" style={{ background: PANEL, color: DEEP }}>{i + 1}</span>
                  <span>
                    <span className="block text-[15px] font-semibold">{t}</span>
                    <span className="mt-0.5 block text-[14px] leading-snug" style={{ color: MUTED }}>{d}</span>
                  </span>
                </li>
              ))}
            </ol>
          </aside>
        )}

        {doc && size && (
          <aside aria-label="Thông số ảnh" className="rounded-2xl border bg-white p-5" style={{ borderColor: LINE }}>
            <h2 className="text-[20px] font-semibold tracking-tight">Thông số {doc.name.toLowerCase()}</h2>

            <div className="mt-5 grid grid-cols-2 gap-4 rounded-xl border px-4 py-5" style={{ background: "#EEF3FD", borderColor: "#E1EAF9" }}>
              <figure className="flex min-w-0 flex-col items-center">
                <figcaption className="inline-block rounded-md border border-[#D6E4F5] bg-[#EEF5FD] px-3 py-1 text-[14px] font-medium text-[#0B1B2B]">Mẫu giấy tờ</figcaption>
                <div className="mt-4 flex h-[150px] w-full items-center justify-center px-4">
                  <img src={doc.sample} alt={`Mẫu ${doc.name}`} className="max-h-full max-w-full rounded-[2px] object-contain" />
                </div>
              </figure>
              <figure className="flex min-w-0 flex-col items-center">
                <figcaption className="inline-block rounded-md border border-[#D6E4F5] bg-[#EEF5FD] px-3 py-1 text-[14px] font-medium text-[#0B1B2B]">Khung ảnh</figcaption>
                <div className="mt-4 flex h-[150px] w-full items-center justify-center px-4">
                  <div className="relative h-[124px]" style={{ aspectRatio: `${size.wMm} / ${size.hMm}`, maxWidth: '100%' }}>
                    <span className="absolute -top-6 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-slate-900 px-1.5 py-0.5 text-[11px] font-bold text-white">{size.wMm / 10} cm</span>
                    <span className="absolute -right-3 top-1/2 translate-x-full -translate-y-1/2 whitespace-nowrap rounded bg-slate-900 px-1.5 py-0.5 text-[11px] font-bold text-white">{size.hMm / 10} cm</span>
                    <div className="relative h-full w-full overflow-hidden border border-dashed border-slate-700" style={{ backgroundColor: BG_OPTIONS[doc.bg].color }}>
                      <img src={doc.frame ?? '/khung-anh-mau.png'} alt="" className="absolute inset-0 h-full w-full object-cover" />
                      <svg viewBox="0 0 60 80" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden>
                        <line x1="3" y1="9" x2="57" y2="9" stroke="#94A3B8" strokeWidth=".5" strokeDasharray="2 1.5" />
                        <line x1="3" y1="64" x2="57" y2="64" stroke="#94A3B8" strokeWidth=".5" strokeDasharray="2 1.5" />
                      </svg>
                    </div>
                  </div>
                </div>
              </figure>
            </div>

            <dl className="mt-5 grid grid-cols-3 divide-x" style={{ borderColor: LINE }}>
              {[
                ['Kích thước xuất', `${sizeToPx(size).w} × ${sizeToPx(size).h} px`],
                ['Chất lượng in', `${PRINT_DPI} DPI`],
                ['Nền ảnh', BG_OPTIONS[doc.bg].label],
              ].map(([k, v], i) => (
                <div key={k} className={i ? 'pl-4' : 'pr-4'} style={{ borderColor: LINE }}>
                  <dt className="text-[13px] max-md:min-h-[2.6em] max-md:leading-[1.3]" style={{ color: MUTED }}>{k}</dt>
                  <dd className="mt-1 text-[15px] font-semibold">{v}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-5 border-t pt-5" style={{ borderColor: LINE }}>
              <h3 className="text-[15px] font-semibold">Một vài lưu ý để có ảnh đạt chuẩn</h3>
              <ul className="mt-3 space-y-2.5 text-[14px]">
                {[
                  'Khuôn mặt nhìn thẳng, rõ nét và không bị che khuất.',
                  doc.id === 'visa' ? 'Cỡ đầu (đỉnh đầu đến cằm) theo quy định của từng quốc gia, khung sẽ căn theo khổ bạn chọn.' : `Từ đỉnh đầu đến cằm chiếm khoảng ${doc.id === 'passport' ? '70–80%' : '60–70%'} chiều cao ảnh.`,
                  'Bạn có thể đổi nền và trang phục ở bước xem trước.',
                ].map((t) => (
                  <li key={t} className="flex items-start gap-2.5">
                    <span className="mt-0.5"><Tick /></span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        )}
      </div>
    </section>
  );
}
