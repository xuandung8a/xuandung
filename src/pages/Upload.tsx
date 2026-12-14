import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { WizardProvider, useWizard } from '../features/upload/wizard';
import { StepType } from '../features/upload/steps/StepType';
import { StepCheck } from '../features/upload/steps/StepCheck';
import { StepProcess } from '../features/upload/steps/StepProcess';
import { StepPreview } from '../features/upload/steps/StepPreview';
import { StepSetup } from '../features/upload/steps/StepSetup';
import { StepConfirm } from '../features/upload/steps/StepConfirm';
import { StepPay } from '../features/upload/steps/StepPay';
import { useCatalog } from '../features/upload/catalog';
import { findDocByName } from '../features/upload/docTypes';

const NEXT_LABEL: Record<number, string> = { 4: 'Tiếp tục', 5: 'Xem trước', 6: 'Xuất ảnh' };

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
      className="wiz bg-white"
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
      `}</style>
      <div className={`w-full ${step === 6 ? "pt-[72px]" : "px-4 pb-3 pt-[84px] sm:px-6 lg:px-8"}`}>

        <div className="min-h-[420px]">
          {(step === 1 || step === 4 || step === 5) && <StepType />}
          {step === 2 && <StepSetup />}
          {step === 4 && <StepCheck />}
          {step === 5 && <StepProcess />}
          {step === 6 && <StepPreview />}
          {step === 7 && <StepConfirm />}
          {step === 8 && <StepPay />}
        </div>

        {showNav && step > 5 && (
          <div className={`${step === 6 ? "mt-0 sm:hidden" : "mt-10"} flex flex-col-reverse items-stretch gap-3 border-t border-[#F3E3DB] pt-6 sm:flex-row sm:items-center sm:justify-end ${step === 6 ? "mx-4 sm:mx-6 lg:mx-8" : ""}`}>
            <div className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center sm:gap-4">
              {hint && <p className="text-[14px] text-slate-600 sm:text-right" role="status">{hint}</p>}
              {step <= 6 && (
                <button
                  type="button"
                  onClick={step === 6 ? () => window.dispatchEvent(new CustomEvent('pixaid:open-upgrade', { detail: { export: true } })) : next}
                  disabled={!canNext}
                  className={`inline-flex h-11 items-center justify-center gap-2 rounded-lg px-6 text-[15px] font-semibold text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-500 ${step === 6 ? "bg-[#1646E8] hover:bg-[#1139C2] focus-visible:outline-[#1646E8]" : "bg-[#E5497B] hover:bg-[#CC3A6A] focus-visible:outline-[#E5497B]"}`}
                >
                  {NEXT_LABEL[step]} <ArrowRight className="h-4 w-4" aria-hidden />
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

  useEffect(() => {
    document.title = 'Tạo ảnh thẻ online | PixaID';
  }, []);

  // chờ danh mục khổ ảnh và màu nền rồi mới dựng các bước
  if (!ready) return <p className="min-h-[60vh] pt-32 text-center text-slate-600">Đang tải...</p>;
  return (
    <WizardProvider initialDocId={initial}>
      <Shell />
    </WizardProvider>
  );
}
