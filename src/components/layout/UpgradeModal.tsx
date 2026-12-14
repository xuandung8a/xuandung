import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { BadgeCheck, Check, ChevronDown, ChevronRight, Lock, X } from 'lucide-react';
import { DiamondIcon } from './DiamondIcon';
import { STARTUP_FEATURES } from './startupFeatures';
import { priceOf, useSettings } from '../../lib/settings';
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
    name: 'Start up',
    unit: 'ảnh',
    features: STARTUP_FEATURES,
  },
  pro: {
    name: 'Pro',
    unit: 'combo',
    features: [{ t: 'Nhiều khổ ảnh trong một đơn (sắp ra mắt)' }, { t: 'File dàn trang in 10×15 cm (sắp ra mắt)' }, { t: 'Thêm trang phục vest, sơ mi (sắp ra mắt)' }, { t: 'Mọi quyền lợi của gói Start up' }],
  },
};

const SOON = ' (sắp ra mắt)';
const fmt = (n: number) => `${n.toLocaleString('vi-VN')}đ`;

export function UpgradeModal({ open, onClose, exporting = false, showFree = false }: { open: boolean; onClose: () => void; exporting?: boolean; showFree?: boolean }) {
  const ref = useRef<HTMLDialogElement>(null);
  const settings = useSettings();
  const [pick, setPick] = useState<Paid>('pro');
  const [expanded, setExpanded] = useState<string | null>(null);
  // gói Miễn phí liệt kê thêm quyền lợi của Start up ở dạng khóa để người dùng thấy mình sẽ có gì khi nâng cấp
  const shown: Feature[] = pick === 'free' ? [...PLANS.free.features, ...PLANS.startup.features.map((f) => ({ ...f, locked: true }))] : PLANS[pick].features;

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      setPick(exporting ? 'free' : 'pro');
      d.showModal();
    }
    if (!open && d.open) d.close();
  }, [open]);

  const choose = () => {
    window.dispatchEvent(new CustomEvent('pixaid:set-plan', { detail: pick }));
    if (exporting) window.dispatchEvent(new Event('pixaid:export-continue'));
    onClose();
  };

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-labelledby="upgrade-title"
      className="m-auto max-h-[calc(100vh-24px)] w-[min(900px,calc(100vw-24px))] max-w-none overflow-y-auto rounded-[24px] border-0 bg-white p-0 shadow-[0_30px_80px_-20px_rgba(15,23,42,0.45)] backdrop:bg-slate-900/50"
    >
      <div className="relative grid md:grid-cols-2">
        <button type="button" onClick={onClose} aria-label="Đóng" className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-700 shadow-md transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1646E8]">
          <X className="h-5 w-5" aria-hidden />
        </button>

        <div className="p-5 sm:p-6">
          <h2 id="upgrade-title" className="text-[24px] font-semibold leading-[1.25] text-slate-900 font-['Segoe_UI',system-ui,sans-serif]">
            Nâng cấp{' '}
            <span className="bg-gradient-to-r from-cyan-500 via-[#1646E8] to-purple-600 bg-clip-text text-transparent">PixaID</span>{' '}
            <DiamondIcon className="inline-block h-7 w-7 -translate-y-0.5" />
          </h2>
          <p className="mt-0.5 text-[22px] font-semibold leading-[1.25] text-slate-900 font-['Segoe_UI',system-ui,sans-serif]">Chọn gói phù hợp cho ảnh thẻ của bạn.</p>

          <div role="radiogroup" aria-label="Chọn gói" className="mt-4 space-y-2">
            {(showFree ? (['free', 'startup', 'pro'] as const) : (['startup', 'pro'] as const)).map((id) => {
              const on = pick === id;
              return (
                <label
                  key={id}
                  className={`relative flex cursor-pointer items-center justify-between overflow-hidden rounded-[12px] border px-4 py-3 transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-[#1646E8] ${on ? 'border-[1.5px] border-transparent [background:linear-gradient(#ecf3ff,#ecf3ff)_padding-box,linear-gradient(135deg,#06d6f2_0%,#1f6bff_35%,#2a4cf0_70%,#b21fd6_100%)_border-box]' : 'border-slate-200 bg-white hover:border-slate-300'}`}
                >
                  <input type="radio" name="upgrade-plan" className="sr-only" checked={on} onChange={() => setPick(id)} />
                  <span aria-hidden className={`mr-3 flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full border-[1.5px] transition-colors ${on ? 'border-[#1646E8] bg-[#1646E8]' : 'border-slate-300 bg-white'}`}>
                    {on && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
                  </span>
                  <span className="flex-1">
                    <span className="flex items-center gap-2">
                      <span className="text-[16px] font-semibold text-slate-900 font-['Segoe_UI',system-ui,sans-serif]">{PLANS[id].name}</span>
                      {id === 'pro' && <span className="rounded-[6px] bg-gradient-to-r from-cyan-500 via-[#1646E8] to-purple-600 px-1.5 py-0.5 text-[10px] font-bold text-white">Đầy đủ nhất</span>}
                    </span>
                    <span className="mt-0.5 block text-[13px] font-medium text-slate-500">{id === 'free' ? 'Ảnh đúng khổ đã chọn' : id === 'startup' ? 'Kiểm duyệt bởi nhân viên' : 'In ấn và giao ảnh'}</span>
                  </span>
                  <span className="text-right">
                    <span className="block text-[22px] font-medium leading-none text-slate-900">{fmt(priceOf(settings, id))}</span>
                    <span className="mt-1 block text-[13px] font-medium text-slate-500">mỗi {PLANS[id].unit}</span>
                  </span>
                </label>
              );
            })}
          </div>

          <button type="button" onClick={choose} className="mt-5 h-12 w-full rounded-[14px] bg-[#1659FF] text-[16px] font-semibold text-white transition-[filter,transform] duration-150 hover:brightness-110 active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1659FF]">
            {pick === 'free' && exporting ? 'Tiếp tục với gói miễn phí' : `Chọn gói ${PLANS[pick].name}`}
          </button>
          {pick === 'free' && (
            <p className="mt-4 flex items-start gap-2.5 text-[13px] leading-[1.45] text-gray-500">
              <BadgeCheck className="mt-0.5 h-[18px] w-[18px] shrink-0 text-gray-700" aria-hidden />
              <span>
                <strong className="font-medium text-gray-700">Ảnh miễn phí do AI xử lý.</strong> Để được nhân viên kiểm tra, chỉnh sửa và đảm bảo chất lượng ảnh, vui lòng chọn gói Startup.
              </span>
            </p>
          )}
          {pick !== 'free' && (
            <p className="mt-4 flex items-start gap-2.5 text-[13px] leading-[1.45] text-gray-500">
              <BadgeCheck className="mt-0.5 h-[18px] w-[18px] shrink-0 text-gray-700" aria-hidden />
              <span>
                <strong className="font-medium text-gray-700">Xác nhận ở bước sau.</strong> Gói trả phí chưa mở bán đầy đủ.
              </span>
            </p>
          )}
        </div>

        <div className="relative flex flex-col overflow-hidden bg-gradient-to-br from-[#E2F8FF] via-[#ECE8FF] to-[#FBEBF6] p-6 text-slate-900 sm:p-7">
          <div className="relative pt-1 pr-12">
            <h3 className="text-[26px] font-medium leading-tight">{PLANS[pick].name}</h3>
            <p className="mt-1 text-[14px] text-slate-600">{pick === 'free' ? 'Ảnh đúng khổ đã chọn' : pick === 'startup' ? 'Kiểm duyệt bởi nhân viên' : 'In ấn và giao ảnh'}</p>
          </div>
          <ul className="relative mt-5 space-y-2.5">
            {shown.map((f) => {
              const raw = f.t.replace('{days}', String(settings.retentionDays));
              const text = raw.replace(SOON, '');
              const live = !f.locked;
              const isOpen = expanded === f.t;
              return (
                <li key={f.t} className={`flex items-start gap-3 text-[14px] leading-snug ${live ? 'text-slate-900' : 'text-slate-500'}`}>
                  <span className={`mt-px flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] ${live ? 'bg-white text-[#2563EB] shadow-sm' : 'bg-white/60'}`} title={f.locked ? 'Có trong gói Start up' : raw.includes(SOON) ? 'Sắp ra mắt' : undefined}>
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
          <div className="relative mt-auto pt-5">
            <Link to="/pricing" onClick={onClose} className="inline-flex items-center gap-1 text-[15px] font-medium text-slate-700 transition-colors hover:text-[#1646E8]">
              So sánh tất cả các gói <ChevronRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </dialog>
  );
}
