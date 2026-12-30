import { Bell } from 'lucide-react';

const LEAD = 'Ảnh thẻ thật, không do AI tạo ra.';
const REST = 'Mỗi ảnh được kiểm soát nghiêm ngặt theo chuẩn hồ sơ và làm đẹp tự nhiên, giữ nguyên khuôn mặt của bạn, đạt chuẩn ngay không cần ra studio.';

/** Thanh thông báo chạy chữ nằm ngay dưới header cố định (header cao 72px). */
export function TrustBar() {
  // một câu duy nhất, lặp hai lần để vòng chạy liền mạch (khoảng trống cuối mỗi lượt)
  const row = (
    <p className="shrink-0 whitespace-nowrap pr-24" aria-hidden>
      <b className="font-semibold text-[#1D4ED8]">{LEAD}</b> {REST}
    </p>
  );
  return (
    <div role="note" aria-label={`${LEAD} ${REST}`} className="fixed inset-x-0 top-[72px] z-40 border-b border-[#2563EB]/10 bg-linear-to-r from-[#EEF4FF]/95 via-[#F3F0FF]/95 to-[#FBF1FB]/95 backdrop-blur-sm">
      <style>{`
        @keyframes pixa-ticker { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        @keyframes pixa-bell { 0%, 60%, 100% { transform: rotate(0); } 66% { transform: rotate(16deg); } 72% { transform: rotate(-14deg); } 78% { transform: rotate(10deg); } 84% { transform: rotate(-6deg); } 90% { transform: rotate(0); } }
        .pixa-ticker-track { animation: pixa-ticker 30s linear infinite; }
        .pixa-ticker:hover .pixa-ticker-track { animation-play-state: paused; }
        .pixa-bell { animation: pixa-bell 3.2s ease-in-out infinite; transform-origin: 50% 12%; }
        @media (prefers-reduced-motion: reduce) { .pixa-ticker-track, .pixa-bell { animation: none; } }
      `}</style>
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-1.5 text-[12.5px] leading-snug text-slate-700 max-md:gap-2 max-md:px-3 max-md:text-[11px]">
        <span className="relative flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-[#2563EB] to-[#6D4AE8] text-white shadow-[0_2px_8px_-2px_rgba(79,70,229,0.6)]">
          <Bell className="pixa-bell h-3.5 w-3.5" strokeWidth={2.3} aria-hidden />
          <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-[#C026D3] ring-2 ring-white" />
        </span>
        <div className="pixa-ticker relative min-w-0 flex-1 overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_4%,#000_96%,transparent)]">
          <div className="pixa-ticker-track flex w-max">
            {row}
            {row}
          </div>
        </div>
      </div>
    </div>
  );
}
