import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { WizardProvider, useWizard, type Kept } from '../features/upload/wizard';
import { openSession, type Session } from '../features/upload/session';
import { StepType } from '../features/upload/steps/StepType';
import { StepCheck } from '../features/upload/steps/StepCheck';
import { StepProcess } from '../features/upload/steps/StepProcess';
import { StepPreview } from '../features/upload/steps/StepPreview';
import { StepSetup } from '../features/upload/steps/StepSetup';
import { StepPay } from '../features/upload/steps/StepPay';
import { useCatalog } from '../features/upload/catalog';
import { findDocByName } from '../features/upload/docTypes';

const NEXT_LABEL: Record<number, string> = { 4: 'Tiếp tục', 5: 'Xem trước', 6: 'Lưu ảnh' };

function Shell() {
  const W = useWizard();
  const { step, canNext, next, checks, checksDone, procDone, procError } = W;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [step]);

  const hint = (() => {
    if (canNext) return null;
    if (step === 4) {
      if (!checksDone) return 'Đang kiểm tra ảnh...';
      if ((checks ?? []).some((c) => c.status === 'fail')) return 'Ảnh chưa đạt. Hãy chụp lại hoặc chọn ảnh khác.';
    }
    if (step === 5) return procError ? 'Xử lý chưa thành công.' : procDone ? null : 'Đang xử lý ảnh...';
    return null;
  })();

  // bước 7 và 8 có nút riêng trong nội dung
  const showNav = step <= 6;

  return (
    <div
      className={`wiz ${step >= 7 ? "bg-[#F4F6FA]" : "bg-white"}`}
      data-step={step === 4 || step === 5 ? 1 : step}
      style={{
        // kiểm tra và tạo ảnh chỉ là bảng nổi trên bước 1, nên xem trước là bước 2
        ['--n' as string]: `"${step >= 6 ? step - 4 : step}"`,
        ...(step === 2 && {
          backgroundImage:
            'radial-gradient(60% 45% at 50% 0%, rgba(37,99,235,0.12) 0%, rgba(37,99,235,0) 70%), radial-gradient(40% 35% at 92% 40%, rgba(99,160,235,0.12) 0%, rgba(99,160,235,0) 70%), linear-gradient(180deg, #EBF3FE 0%, #F4F8FD 60%, #FFFFFF 100%)',
        }),
      }}
    >
      <style>{`
        .wiz[data-step='1'] [id='step-title']::before, .wiz[data-step='2'] [id='step-title']::before { content: none; }
        .wiz [id='step-title']::before { content: 'Bước ' var(--n) '\\00a0\\00a0'; color: #E5497B; }
        .wiz[data-step='7'] [id='step-title']::before, .wiz[data-step='8'] [id='step-title']::before { content: none; }
      `}</style>
      <div className={`w-full ${step === 6 ? "pt-[72px]" : `px-4 ${step >= 7 ? "pb-0" : "pb-3"} pt-[84px] sm:px-6 lg:px-8`}`}>

        <div className={step >= 7 ? '' : 'min-h-[420px]'}>
          {(step === 1 || step === 4 || step === 5) && <StepType />}
          {step === 2 && <StepSetup />}
          {step === 4 && <StepCheck />}
          {step === 5 && <StepProcess />}
          {step === 6 && <StepPreview />}
          {(step === 7 || step === 8) && <StepPay />}
        </div>

        {showNav && step > 5 && (
          <div className={`${step === 6 ? "mt-0 sm:hidden" : "mt-10"} flex flex-col-reverse items-stretch gap-3 border-t border-[#F3E3DB] pt-6 sm:flex-row sm:items-center sm:justify-end ${step === 6 ? "mx-4 sm:mx-6 lg:mx-8 max-md:sticky max-md:inset-x-0 max-md:bottom-0 max-md:z-40 max-md:mx-0 max-md:border-t max-md:bg-white/95 max-md:px-4 max-md:pb-[max(12px,env(safe-area-inset-bottom))] max-md:pt-3 max-md:shadow-[0_-8px_24px_-12px_rgba(15,23,42,0.18)] max-md:backdrop-blur" : ""}`}>
            <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center sm:gap-4">
              {hint && <p className="text-[14px] text-slate-600 sm:text-right" role="status">{hint}</p>}
              {step <= 6 && (
                <button
                  type="button"
                  onClick={step === 6 ? () => { if (window.dispatchEvent(new Event('pixaid:before-save', { cancelable: true }))) window.dispatchEvent(new CustomEvent('pixaid:open-upgrade', { detail: { export: true } })); } : next}
                  disabled={!canNext}
                  className={`relative inline-flex ${step === 6 ? "h-12 overflow-hidden text-[16px] font-bold tracking-[0.01em]" : "h-11 text-[15px] font-semibold"} items-center justify-center gap-2 rounded-lg px-6 text-white transition-[colors,transform,box-shadow] focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500 ${step === 6 ? "bg-[linear-gradient(180deg,#4A78FF_0%,#1646E8_55%,#1038C4_100%)] shadow-[0_8px_20px_-8px_rgba(22,70,232,0.7),inset_0_1px_0_rgba(255,255,255,0.28)] hover:brightness-105 active:scale-[0.985] focus-visible:outline-[#1646E8]" : "bg-[#E5497B] hover:bg-[#CC3A6A] focus-visible:outline-[#E5497B]"}`}
                >
                  {step === 6 ? (
                    // bước này chỉ hiện ở điện thoại (khối bọc ẩn từ sm trở lên): chỉ chữ, không có mũi tên
                    <>
                      <span aria-hidden className="btn-shine pointer-events-none absolute inset-y-0 w-1/4 bg-gradient-to-r from-transparent via-white/35 to-transparent motion-reduce:hidden" />
                      <span className="relative">Lưu ảnh</span>
                    </>
                  ) : (
                    <>
                      {NEXT_LABEL[step]} <ArrowRight className="h-4 w-4" aria-hidden />
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function Upload() {
  const [params] = useSearchParams();
  const [initial] = useState(() => findDocByName(params.get('type') ?? '')?.id);

  const ready = useCatalog();
  // undefined: đang đọc phiên đã lưu; null: không có gì để khôi phục
  const [session, setSession] = useState<Session<Kept> | null | undefined>(undefined);

  useEffect(() => {
    let live = true;
    openSession<Kept>().then((s) => {
      // đường dẫn chỉ định loại ảnh khác thì theo đường dẫn
      if (live) setSession(s && (!initial || s.state.docId === initial) ? s : null);
    });
    return () => {
      live = false;
    };
  }, [initial]);

  useEffect(() => {
    document.title = 'Tạo ảnh thẻ online | PixaID';
  }, []);

  // chờ danh mục khổ ảnh và màu nền rồi mới dựng các bước
  if (!ready || session === undefined) return <p className="min-h-[60vh] pt-32 text-center text-slate-600">Đang tải...</p>;
  return (
    <WizardProvider initialDocId={initial} session={session}>
      <Shell />
    </WizardProvider>
  );
}
