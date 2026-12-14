import { Check } from 'lucide-react';
import { LAST_STEP, STEP_LABELS, useWizard } from './wizard';

/** Thanh tiến trình 6 bước. Trên điện thoại thu gọn thành "Bước 2/6". */
export function WizardProgress() {
  const { step, maxStep, go } = useWizard();

  return (
    <nav aria-label="Các bước tạo ảnh thẻ">
      {/* điện thoại */}
      <div className="sm:hidden">
        <div className="flex items-baseline justify-between">
          <p className="text-[15px] font-semibold text-slate-900">
            Bước {step}/{LAST_STEP}
          </p>
          <p className="text-[14px] text-slate-600">{STEP_LABELS[step - 1]}</p>
        </div>
        <div className="mt-3 grid grid-cols-8 gap-1" aria-hidden>
          {STEP_LABELS.map((l, i) => (
            <span key={l} className={`h-1.5 rounded-full ${i + 1 <= step ? 'bg-[#E5497B]' : 'bg-slate-200'}`} />
          ))}
        </div>
      </div>

      {/* máy tính */}
      <ol className="hidden items-start sm:flex">
        {STEP_LABELS.map((label, i) => {
          const n = i + 1;
          const done = n < step;
          const current = n === step;
          const reachable = n <= maxStep && n < LAST_STEP && !current;
          return (
            <li key={label} className="flex flex-1 items-start last:flex-none">
              <button
                type="button"
                disabled={!reachable}
                onClick={() => go(n)}
                aria-current={current ? 'step' : undefined}
                className="group flex w-[76px] flex-col items-center gap-2 text-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5497B] disabled:cursor-default"
              >
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-full text-[14px] font-semibold transition-colors ${
                    current
                      ? 'bg-[#E5497B] text-white ring-4 ring-[#FBD3DF]'
                      : done
                        ? 'bg-[#E5497B] text-white group-hover:bg-[#CC3A6A]'
                        : 'bg-white text-slate-500 ring-1 ring-[#EBDCD4]'
                  }`}
                >
                  {done ? <Check className="h-4 w-4" strokeWidth={3} aria-hidden /> : n}
                </span>
                <span className={`text-[12.5px] leading-tight ${current ? 'font-semibold text-slate-900' : done ? 'text-slate-700' : 'text-slate-500'}`}>{label}</span>
              </button>
              {n < LAST_STEP && <span aria-hidden className={`mt-[17px] h-0.5 flex-1 ${n < step ? 'bg-[#E5497B]' : 'bg-[#EBDCD4]'}`} />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
