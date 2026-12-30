import { useEffect, useRef, useState } from 'react';
import { AlertCircle, Check, ChevronDown, ChevronLeft, Download, X } from 'lucide-react';
import { OUTFIT_FEATURES, PRO_FEATURES } from '../../components/layout/startupFeatures';
import { IconCheckCircle } from '../../components/ui-sections/PlanIcons';
import { priceOf, useSettings } from '../../lib/settings';

const fmt = (n: number) => `${n.toLocaleString('vi-VN')}đ`;

const OFFERS = [
  { id: 'outfit', name: 'Thay trang phục', unit: 'ảnh', note: 'Ảnh đẹp và đạt tiêu chuẩn như studio', features: OUTFIT_FEATURES.map((f) => f.t) },
  { id: 'pro', name: 'Trọn gói', unit: 'combo', note: 'In ấn và giao ảnh', features: PRO_FEATURES.map((f) => f.t) },
] as const;

/** Trang toàn màn hình sau khi lưu ảnh miễn phí: báo đã lưu và giới thiệu hai gói trả phí. */
export function FreeSaved({ file, onClose, onPick, onOther }: { file: string | null; onClose: () => void; onPick: (plan: 'outfit' | 'pro') => void; onOther: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const settings = useSettings();
  // điện thoại: danh sách quyền lợi thu gọn để thấy cả hai gói trên một màn hình
  const [openList, setOpenList] = useState<Record<string, boolean>>({ pro: true });
  // điện thoại: đổi màu xanh lá sang xanh dương bằng style trực tiếp để không phụ thuộc lớp CSS được tạo lại
  const [mobile, setMobile] = useState(() => typeof window !== 'undefined' && window.matchMedia('(max-width: 767px)').matches);
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const on = () => setMobile(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);

  useEffect(() => {
    const d = ref.current;
    if (d && !d.open) d.showModal();
  }, []);

  // thông báo đã lưu chỉ hiện vài giây rồi tự ẩn
  const [toast, setToast] = useState(false);
  useEffect(() => {
    if (!file) return;
    const on = window.setTimeout(() => setToast(true), 150);
    const off = window.setTimeout(() => setToast(false), 4200);
    return () => {
      window.clearTimeout(on);
      window.clearTimeout(off);
    };
  }, [file]);

  return (
    <dialog ref={ref} onClose={onClose} aria-labelledby="saved-title" className="m-0 h-[100dvh] max-h-none w-screen max-w-none overflow-y-auto border-0 bg-gradient-to-b from-[#F6F8FC] to-[#F6F8FC] p-0 text-slate-900">
      <button type="button" onClick={onClose} aria-label="Đóng" className="fixed right-4 top-4 flex h-10 w-10 items-center justify-center rounded-[10px] border border-slate-200 bg-white text-slate-600 transition-colors hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]">
        <X className="h-5 w-5" aria-hidden />
      </button>

      {file && (
        <div
          role="status"
          id="saved-title"
          className={`fixed left-1/2 top-5 z-10 w-[min(26rem,calc(100vw-6rem))] -translate-x-1/2 overflow-hidden rounded-[12px] border border-slate-200 bg-white shadow-[0_18px_40px_-12px_rgba(15,23,42,0.28)] transition-all duration-300 ${toast ? 'translate-y-0 opacity-100' : 'pointer-events-none -translate-y-4 opacity-0'}`}
        >
          <div className="flex items-center gap-3 px-4 py-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border border-emerald-200 bg-emerald-50 text-emerald-600" style={mobile ? { borderColor: '#C7D6FB', background: '#EAF0FF', color: '#1646E8' } : undefined}>
              <Download className="h-5 w-5" strokeWidth={1.9} aria-hidden />
            </span>
            <div className="min-w-0 flex-1">
              <p className="flex items-center gap-1.5 text-[14px] font-semibold text-slate-900">
                Đã lưu ảnh về máy
                <Check className="h-4 w-4 text-emerald-600" style={mobile ? { color: '#1646E8' } : undefined} strokeWidth={3} aria-hidden />
              </p>
              <p className="truncate text-[12.5px] text-slate-500">{file}</p>
            </div>
            <button type="button" onClick={() => setToast(false)} aria-label="Đóng thông báo" className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[8px] text-slate-400 hover:bg-slate-100 hover:text-slate-700">
              <X className="h-4 w-4" aria-hidden />
            </button>
          </div>
          <div className="h-[3px] bg-slate-100">
            <div style={mobile ? { background: '#1646E8' } : undefined} className={`h-full bg-emerald-500 transition-[width] ease-linear ${toast ? 'w-0 duration-[4000ms]' : 'w-full duration-0'}`} />
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={onClose}
        aria-label="Quay lại chỉnh ảnh"
        title="Quay lại chỉnh ảnh"
        className="fixed left-5 top-1/2 z-10 flex max-md:hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-[12px] border border-slate-300 bg-white text-slate-700 shadow-sm transition-all hover:-translate-x-0.5 hover:border-[#1D4ED8] hover:text-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
      >
        <ChevronLeft className="h-6 w-6" strokeWidth={2.2} aria-hidden />
      </button>

      <div className="mx-auto flex min-h-full max-w-[820px] flex-col justify-center px-4 pb-24 pt-3 max-md:justify-start max-md:pb-20 max-md:pt-4 sm:px-6">
        {!file && (
          <p role="alert" id="saved-title" className="text-center text-[15px] text-slate-700">
            <AlertCircle className="mr-1.5 inline h-4 w-4 -translate-y-px text-amber-600" aria-hidden />
            <b className="font-semibold text-slate-900">Chưa lưu được ảnh.</b> Hãy đóng trang này, quay lại bước xem trước và thử lại.
          </p>
        )}

        <h2 className={`${file ? '' : 'mt-6 '}max-md:mt-2 max-md:pr-10 max-md:whitespace-nowrap max-md:text-[19px] text-center text-[24px] font-bold leading-tight text-slate-900`}>Cần thêm hỗ trợ cho ảnh thẻ?</h2>
        <p className="mt-1 text-center text-[14px] text-slate-600">Chọn một trong hai gói dưới đây.</p>

        <div className="mt-4 grid items-stretch gap-4 md:grid-cols-2 max-md:mt-3 max-md:gap-3">
          {OFFERS.map((p) => {
            const main = p.id === 'pro';
            return (
              <section key={p.id} aria-label={`Gói ${p.name}`} className={`flex flex-col rounded-xl border p-4 max-md:p-3.5 ${main ? 'border-[#1890FF] bg-gradient-to-b from-[#EAF3FF] via-[#F3F8FF] to-white' : 'border-[#DCE6F2] bg-white'}`}>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-[20px] font-extrabold uppercase text-slate-900">{p.name}</h3>
                    <p className="mt-1 text-[13.5px] leading-snug text-slate-700">{p.note}</p>
                  </div>
                  <p className="flex items-baseline gap-1 whitespace-nowrap">
                    <span className="text-[30px] font-extrabold leading-none tracking-tight text-[#0084FF]">
                      {(p.id === 'outfit' ? settings.priceAi : priceOf(settings, p.id)).toLocaleString('vi-VN')}
                      <span className="align-super text-[16px]">đ</span>
                    </span>
                    <span className="text-[13.5px] text-slate-600">/{p.unit}</span>
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onPick(p.id)}
                  style={mobile ? (main ? { background: '#1646E8', color: '#fff' } : { background: '#EAF0FF', color: '#1646E8' }) : undefined}
                  className={`mt-4 flex h-10 items-center justify-center rounded-full text-[14.5px] font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${main ? 'bg-gradient-to-r from-[#2DD479] to-[#0FC7B0] text-white hover:brightness-95 max-md:bg-none max-md:bg-[#1646E8] max-md:hover:bg-[#1139C2]' : 'bg-[#E1F7EE] text-[#0E9F6E] hover:bg-[#CFF1E3] max-md:bg-[#EAF0FF] max-md:text-[#1646E8] max-md:hover:bg-[#DCE6FF]'}`}
                >
                  Chọn gói {p.name}
                </button>
                {mobile && (
                  <button
                    type="button"
                    aria-expanded={!!openList[p.id]}
                    onClick={() => setOpenList((v) => ({ ...v, [p.id]: !v[p.id] }))}
                    className="mt-2.5 flex w-full items-center justify-center gap-1.5 text-[13.5px] font-medium text-slate-600"
                  >
                    {openList[p.id] ? 'Thu gọn' : `Xem ${p.features.length} quyền lợi`}
                    <ChevronDown className={`h-4 w-4 transition-transform ${openList[p.id] ? 'rotate-180' : ''}`} aria-hidden />
                  </button>
                )}
                <div className={`my-3 max-md:my-2 border-t border-[#DCE6F2] ${mobile && !openList[p.id] ? 'hidden' : ''}`} />
                <ul className={`space-y-2 max-md:space-y-1.5 ${mobile && !openList[p.id] ? 'hidden' : ''}`}>
                  {p.features.map((t) => (
                    <li key={t} className="flex items-start gap-2.5 text-[13.5px] leading-snug text-slate-800 max-md:text-[13px]">
                      <IconCheckCircle className="mt-0.5 h-5 w-5 shrink-0" />
                      <span>{t.replace('{days}', String(settings.retentionDays))}</span>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>

        <div
          className="mt-4 flex justify-center max-md:fixed max-md:inset-x-0 max-md:bottom-0 max-md:z-40 max-md:mt-0 max-md:border-t max-md:px-4 max-md:pt-3 max-md:backdrop-blur"
          style={mobile ? { background: 'rgba(255,255,255,0.95)', paddingBottom: 'max(12px, env(safe-area-inset-bottom))', boxShadow: '0 -8px 24px -12px rgba(15,23,42,0.18)' } : undefined}
        >
          <button
            type="button"
            onClick={onOther}
            style={mobile ? { width: '100%', justifyContent: 'center', height: 48, borderRadius: 24, border: '1px solid #C7D6FB', color: '#1646E8', fontSize: 16, fontWeight: 700, background: '#fff', boxShadow: '0 4px 12px -6px rgba(22,70,232,0.35)' } : undefined}
            title="PNG, tờ in 10×15 cm"
            className="inline-flex h-11 items-center gap-2.5 rounded-[10px] border border-slate-300 bg-white px-5 text-[14px] font-semibold text-slate-800 transition-colors hover:border-[#1D4ED8] hover:text-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
          >
            <Download className="h-[18px] w-[18px]" strokeWidth={2} aria-hidden />
            Tải kiểu khác
          </button>
        </div>
      </div>
    </dialog>
  );
}
