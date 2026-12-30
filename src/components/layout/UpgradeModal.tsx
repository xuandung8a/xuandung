import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { BadgeCheck, Check, ChevronDown, ChevronRight, Lock, Shirt, X } from 'lucide-react';
import { DiamondIcon } from './DiamondIcon';
import { OUTFIT_FEATURES, PRO_FEATURES } from './startupFeatures';
import { priceOf, useSettings } from '../../lib/settings';
import { setMustDress, setPlanAtExport } from '../../lib/planSource';
import { PRINT_DPI } from '../../features/print/sizes';

type Paid = 'free' | 'startup' | 'pro';

interface Feature {
  t: string;
  /** có trong gói cao hơn, hiện khóa ở gói đang xem */
  locked?: boolean;
  sub?: string[];
}

const PLANS: Record<Paid, { name: string; unit: string; features: Feature[] }> = {
  free: {
    name: 'Miễn phí',
    unit: 'lượt',
    features: [{ t: `Ảnh đúng khổ đã chọn, ${PRINT_DPI} DPI` }],
  },
  startup: {
    name: 'Thay trang phục',
    unit: 'ảnh',
    features: OUTFIT_FEATURES,
  },
  pro: {
    name: 'Trọn gói',
    unit: 'combo',
    features: PRO_FEATURES,
  },
};

const DRESS_FIRST = 'Bạn hãy thay trang phục sau đó lưu ảnh.';

const fmt = (n: number) => `${n.toLocaleString('vi-VN')}đ`;

export function UpgradeModal({ open, onClose, exporting = false, showFree = false }: { open: boolean; onClose: () => void; exporting?: boolean; showFree?: boolean }) {
  const ref = useRef<HTMLDialogElement>(null);
  // sau khi chọn gói trả phí lúc chưa xuất ảnh, báo khách biết phải làm gì tiếp và cách quay về gói Miễn phí
  const [notice, setNotice] = useState<Paid | 'outfit' | null>(null);
  // ảnh chưa thay trang phục thì nhắc; bước xem trước trả lời, hộ chiếu/visa không thay áo được nên không nhắc
  const [dressFirst, setDressFirst] = useState(true);
  useEffect(() => {
    if (!notice) return;
    const t = window.setTimeout(() => setNotice(null), 5000);
    return () => window.clearTimeout(t);
  }, [notice]);
  const settings = useSettings();
  const [pick, setPick] = useState<Paid>('pro');
  const [expanded, setExpanded] = useState<string | null>(null);
  // điện thoại: phần quyền lợi của gói thu gọn, bấm mũi tên để mở
  const [detailOpen, setDetailOpen] = useState(false);
  // gói Miễn phí liệt kê thêm quyền lợi của Start up ở dạng khóa để người dùng thấy mình sẽ có gì khi nâng cấp
  const shown: Feature[] = pick === 'free' ? [...PLANS.free.features, ...OUTFIT_FEATURES.map((f) => ({ ...f, locked: true }))] : PLANS[pick].features;
  const nameOf = (id: Paid) => PLANS[id].name;
  const pickNote = pick === 'free' ? 'Ảnh đúng khổ đã chọn' : pick === 'startup' ? 'Ảnh đẹp và đạt tiêu chuẩn như studio' : 'In ấn và giao ảnh';

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      setPick(exporting ? 'free' : 'pro');
      const state = { dressFirst: true };
      window.dispatchEvent(new CustomEvent('pixaid:outfit-state', { detail: state }));
      setDressFirst(state.dressFirst);
      d.showModal();
    }
    if (!open && d.open) d.close();
  }, [open]);

  const choose = () => {
    const needDress = pick !== 'free' && dressFirst;
    setMustDress(needDress);
    // chưa thay áo thì chưa sang bước kế tiếp; thay xong bấm Lưu ảnh là đi thẳng tới thanh toán gói đã chọn
    setPlanAtExport(exporting && !needDress);
    // thay trang phục không đổi gói ở đây: tiền thu ở mã QR khi đã có ảnh thay áo, kiểm duyệt cũng tích thêm ở đó
    window.dispatchEvent(new CustomEvent('pixaid:set-plan', { detail: pick === 'pro' ? 'pro' : 'free' }));
    if (needDress) {
      window.dispatchEvent(new Event('pixaid:choose-outfit'));
      setNotice(pick === 'startup' ? 'outfit' : pick);
    }
    else if (pick === 'startup') {
      window.dispatchEvent(new Event('pixaid:choose-outfit'));
      if (!exporting) setNotice('outfit');
    }
    // gói miễn phí: lưu ảnh ngay; gói trả phí: sang bước xác nhận
    else if (exporting) window.dispatchEvent(new Event(pick === 'free' ? 'pixaid:save-free' : 'pixaid:export-continue'));
    else if (pick !== 'free') setNotice(pick);
    onClose();
  };

  return (
    <>
    {notice && (
      <div role="status" className="fixed right-4 top-[84px] z-[60] w-[calc(100vw-32px)] max-w-[290px] overflow-hidden rounded-[10px] border border-slate-200 bg-white shadow-[0_10px_24px_-12px_rgba(15,23,42,0.45)] lg:right-8">
        <div className="flex items-start gap-2 px-2.5 py-2">
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#EEF3FF] ring-1 ring-[#C9D9FF]">
            <DiamondIcon plain className="h-3.5 w-3.5" />
          </span>
          <p className="min-w-0 flex-1 text-[11.5px] leading-snug text-slate-600">
            <b className="font-semibold text-slate-900">Đã chọn gói {notice === 'outfit' ? 'Thay trang phục' : nameOf(notice)}.</b> {dressFirst ? DRESS_FIRST : notice === 'outfit' ? 'Lưu ảnh thì thanh toán.' : 'Làm theo các bước rồi thanh toán. Muốn gói Miễn phí, hãy tải lại trang.'}
          </p>
          <button type="button" onClick={() => setNotice(null)} aria-label="Đóng thông báo" className="flex h-5 w-5 shrink-0 items-center justify-center rounded text-slate-400 hover:text-slate-700 focus-visible:outline-2 focus-visible:outline-[#1D4ED8]">
            <X className="h-3 w-3" aria-hidden />
          </button>
        </div>
        <span aria-hidden className="block h-[2px] origin-left bg-[#1D4ED8]/70 [animation:notice-bar_5s_linear_forwards]" />
      </div>
    )}
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-labelledby="upgrade-title"
      className="m-auto max-h-[calc(100vh-24px)] w-[min(900px,calc(100vw-24px))] max-w-none overflow-y-auto rounded-[24px] border-0 bg-white p-0 shadow-[0_30px_80px_-20px_rgba(15,23,42,0.45)] backdrop:bg-slate-900/50"
    >
      <div className="relative grid md:grid-cols-2">
        <button type="button" onClick={onClose} aria-label="Đóng" className="absolute right-4 top-4 max-md:top-2.5 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-700 shadow-md transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1646E8]">
          <X className="h-5 w-5" aria-hidden />
        </button>

        <div className="p-5 sm:p-6">
          <h2 id="upgrade-title" className="max-md:pr-12 text-[24px] font-semibold leading-[1.25] text-slate-900 font-['Segoe_UI',system-ui,sans-serif]">
            Nâng cấp{' '}
            <span className="bg-gradient-to-r from-cyan-500 via-[#1646E8] to-purple-600 bg-clip-text text-transparent">PixaID</span>{' '}
            <DiamondIcon className="inline-block h-7 w-7 -translate-y-0.5" />
          </h2>
          <p className="mt-0.5 max-md:pr-12 text-[22px] font-semibold leading-[1.25] text-slate-900 font-['Segoe_UI',system-ui,sans-serif]">Chọn gói phù hợp cho ảnh thẻ của bạn.</p>

          <div role="radiogroup" aria-label="Chọn gói" className="mt-4 space-y-2">
            {(showFree ? (['free', 'startup', 'pro'] as const) : (['startup', 'pro'] as const)).map((id) => {
              const on = pick === id;
              return (
                <div key={id}>
                <label
                  className={`relative flex cursor-pointer items-center justify-between overflow-hidden rounded-[12px] border px-4 py-3 transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-[#1646E8] ${on ? 'border-[1.5px] border-transparent [background:linear-gradient(#ecf3ff,#ecf3ff)_padding-box,linear-gradient(135deg,#06d6f2_0%,#1f6bff_35%,#2a4cf0_70%,#b21fd6_100%)_border-box]' : 'border-slate-200 bg-white hover:border-slate-300'}`}
                >
                  <input type="radio" name="upgrade-plan" className="sr-only" checked={on} onChange={() => setPick(id)} />
                  <span aria-hidden className={`mr-3 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full border-[1.5px] transition-colors ${on ? 'border-[#1646E8] bg-[#1646E8]' : 'border-slate-300 bg-white'}`}>
                    {on && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
                  </span>
                  <span className="flex-1">
                    <span className="flex items-center gap-2">
                      <span className="text-[16px] font-semibold text-slate-900 font-['Segoe_UI',system-ui,sans-serif]">{nameOf(id)}</span>
                      {id === 'pro' && <span className="rounded-[6px] bg-gradient-to-r from-cyan-500 via-[#1646E8] to-purple-600 px-1.5 py-0.5 text-[10px] font-bold text-white">Đầy đủ nhất</span>}
                    </span>
                    <span className="mt-0.5 block text-[13px] font-medium text-slate-500">{id === 'free' ? 'Ảnh đúng khổ đã chọn' : id === 'startup' ? 'Ảnh đẹp và đạt tiêu chuẩn như studio' : 'In ấn và giao ảnh'}</span>
                  </span>
                  <span className="text-right">
                    <span className="block text-[22px] font-medium leading-none text-slate-900">{fmt(id === 'startup' ? settings.priceAi : priceOf(settings, id))}</span>
                    <span className="mt-1 block text-[13px] font-medium text-slate-500">mỗi {PLANS[id].unit}</span>
                  </span>
                </label>
                </div>
              );
            })}
          </div>

          {pick !== 'free' && dressFirst && (
            <p role="status" className="mt-3 flex items-center gap-2.5 rounded-[10px] border border-amber-300 bg-amber-50 px-3.5 py-2.5 text-[13.5px] font-semibold text-amber-900">
              <Shirt className="h-[18px] w-[18px] shrink-0 text-amber-700" aria-hidden />
              {DRESS_FIRST}
            </p>
          )}

          <button
            type="button"
            onClick={choose}
            className="group relative mt-4 h-[46px] w-full overflow-hidden rounded-[12px] bg-[#1D4ED8] font-['Segoe_UI',system-ui,sans-serif] text-[15px] font-semibold text-white shadow-[0_1px_2px_rgba(15,23,42,0.2)] transition-[background-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:bg-[#1E40AF] hover:shadow-[0_0_0_4px_rgba(29,78,216,0.16),0_12px_22px_-10px_rgba(29,78,216,0.7)] active:translate-y-0 active:scale-[0.985] active:bg-[#1E3A8A] motion-reduce:transition-none motion-reduce:hover:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
          >
            {/* vệt sáng tự lướt qua vài giây một lần */}
            <span aria-hidden className="btn-shine pointer-events-none absolute inset-y-0 w-1/4 bg-gradient-to-r from-transparent via-white/40 to-transparent motion-reduce:hidden" />
            <span className="relative inline-block transition-[letter-spacing] duration-200 group-hover:tracking-[0.03em]">{pick === 'free' && exporting ? 'Lưu ảnh' : `Chọn gói ${nameOf(pick)}`}</span>
          </button>
          {pick === 'free' && (
            <p className="mt-4 flex items-start gap-2.5 text-[13px] leading-[1.45] text-gray-500">
              <BadgeCheck className="mt-0.5 h-[18px] w-[18px] shrink-0 text-gray-700" aria-hidden />
              <span>
                <strong className="font-medium text-gray-700">Ảnh miễn phí do AI xử lý.</strong> Để được nhân viên kiểm tra, chỉnh sửa và đảm bảo chất lượng ảnh, chọn Thay trang phục {fmt(settings.priceAi)}, thêm kiểm duyệt +{fmt(settings.priceStartup)} ở bước thanh toán.
              </span>
            </p>
          )}
          {pick !== 'free' && !dressFirst && (
            <p className="mt-4 flex items-start gap-2.5 text-[13px] leading-[1.45] text-gray-500">
              <BadgeCheck className="mt-0.5 h-[18px] w-[18px] shrink-0 text-gray-700" aria-hidden />
              <span>
                <strong className="font-medium text-gray-700">Xác nhận ở bước sau.</strong>
              </span>
            </p>
          )}
        </div>

        <div className={`relative flex flex-col overflow-hidden bg-gradient-to-br from-[#E2F8FF] via-[#ECE8FF] to-[#FBEBF6] p-6 text-slate-900 sm:p-7 ${detailOpen ? 'max-md:p-5' : 'max-md:px-5 max-md:py-3.5'}`}>
          <div className="relative pt-1 pr-12 max-md:pt-0 max-md:pr-0">
            <h3 className="text-[26px] font-medium leading-tight max-md:text-[22px] max-md:font-semibold">{nameOf(pick)}</h3>
            <p className="mt-1 text-[14px] text-slate-600 max-md:mt-0.5 max-md:text-[13px]">{pickNote}</p>
            <button
              type="button"
              onClick={() => setDetailOpen((v) => !v)}
              aria-expanded={detailOpen}
              aria-label={detailOpen ? 'Thu gọn quyền lợi' : `Xem quyền lợi gói ${nameOf(pick)}`}
              className="absolute inset-y-0 left-0 -right-3.5 flex items-start justify-end gap-1.5 pt-[7px] text-[14px] font-medium text-slate-700 md:hidden"
            >
              {detailOpen ? 'Thu gọn' : pick === 'free' ? '1 quyền lợi' : `${shown.length} quyền lợi`}
              <ChevronDown className={`h-5 w-5 text-slate-500 transition-transform duration-200 ${detailOpen ? 'rotate-180' : ''}`} strokeWidth={1.75} aria-hidden />
            </button>
          </div>
          <ul className={`relative mt-5 space-y-2.5 ${detailOpen ? '' : 'max-md:hidden'}`}>
            {shown.map((f) => {
              const raw = f.t.replace('{days}', String(settings.retentionDays));
              const text = raw;
              const live = !f.locked;
              const isOpen = expanded === f.t;
              return (
                <li key={f.t} className={`flex items-start gap-3 text-[14px] leading-snug ${live ? 'text-slate-900' : 'text-slate-500'}`}>
                  <span className={`mt-px flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] ${live ? 'bg-white text-[#2563EB] shadow-sm' : 'bg-white/60'}`} title={f.locked ? 'Có trong gói Thay trang phục' : undefined}>
                    {live ? <Check className="h-5 w-5" strokeWidth={2} aria-hidden /> : <Lock className="h-4 w-4 text-slate-500" aria-hidden />}
                  </span>
                  {f.sub ? (
                    <div className="flex-1 pt-1">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setExpanded(isOpen ? null : f.t)}
                        className="flex w-full items-start justify-between gap-2 text-left transition-colors hover:text-[#1646E8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1646E8]"
                      >
                        {text}
                        <ChevronDown className={`mt-0.5 h-4 w-4 shrink-0 text-slate-500 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} aria-hidden />
                      </button>
                      {isOpen && (
                        <ul className="mt-2 space-y-1 text-[13px] text-slate-600">
                          {f.sub.map((x) => (
                            <li key={x}>– {x}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ) : (
                    <span className="pt-1">{text}</span>
                  )}
                </li>
              );
            })}
          </ul>
          <div className={`relative mt-auto pt-5 ${detailOpen ? '' : 'max-md:hidden'}`}>
            <Link to="/pricing" onClick={onClose} className="inline-flex items-center gap-1 text-[15px] font-medium text-slate-700 transition-colors hover:text-[#1646E8]">
              So sánh tất cả các gói <ChevronRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </dialog>
    </>
  );
}
