import { forwardRef, useImperativeHandle, useRef } from 'react';
import { Check, CircleAlert, TriangleAlert, X } from 'lucide-react';

/** Bảng giải thích ngắn gọn ý nghĩa ba màu kiểm tra ảnh; mở bằng ref.open(), ví dụ từ biểu tượng "i" ở mỗi cảnh báo. */
export interface StatusGuideHandle {
  open: () => void;
}

export const StatusGuide = forwardRef<StatusGuideHandle>(function StatusGuide(_props, handle) {
  const ref = useRef<HTMLDialogElement>(null);
  useImperativeHandle(handle, () => ({ open: () => ref.current?.showModal() }), []);
  return (
    <>
      <dialog
        ref={ref}
        aria-labelledby="status-guide-title"
        onClick={(e) => {
          if (e.target === ref.current) ref.current?.close();
        }}
        className="m-auto w-[min(92vw,360px)] rounded-2xl border border-[#CFE0FB] bg-white p-0 text-left shadow-[0_24px_60px_-12px_rgba(22,70,232,0.35)] backdrop:bg-slate-900/50"
      >
        <div className="flex items-center justify-between gap-2 px-4 pb-2 pt-3.5">
          <h2 id="status-guide-title" className="text-[15px] font-bold text-[#1646E8]">Ý nghĩa các màu</h2>
          <button type="button" onClick={() => ref.current?.close()} aria-label="Đóng" className="rounded-full p-1 text-[#5B6B8A] hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-[#1646E8]">
            <X className="h-4 w-4" aria-hidden />
          </button>
        </div>
        <ul className="space-y-2 px-4 pb-4 text-[13px] leading-[1.45] text-[#334155]">
          <li className="flex items-center gap-3 rounded-lg bg-[#FDECEC] px-3 py-2.5">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#E5484D] text-white" aria-hidden>
              <CircleAlert className="h-4 w-4" />
            </span>
            <p><b className="text-[#B42318]">Đỏ – Chưa đạt.</b> Ảnh lỗi nặng, hãy chụp lại.</p>
          </li>
          <li className="flex items-center gap-3 rounded-lg bg-[#FEF3DC] px-3 py-2.5">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F59E0B] text-white" aria-hidden>
              <TriangleAlert className="h-4 w-4" />
            </span>
            <p><b className="text-[#B45309]">Vàng – Tạm được.</b> Vẫn dùng tiếp được, nhưng ảnh có thể chưa chuẩn.</p>
          </li>
          <li className="flex items-center gap-3 rounded-lg bg-[#E6F6EA] px-3 py-2.5">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#22A559] text-white" aria-hidden>
              <Check className="h-4 w-4" strokeWidth={3} />
            </span>
            <p><b className="text-[#166534]">Xanh – Đạt.</b> Ảnh ổn, tiếp tục tạo ảnh thẻ.</p>
          </li>
        </ul>
      </dialog>
    </>
  );
});
