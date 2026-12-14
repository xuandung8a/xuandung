import { Check, Ear, Glasses, Info, Scan, ScanFace, Sun, X } from 'lucide-react';

const TIPS = [
  { Icon: ScanFace, title: 'Nhìn thẳng vào camera', text: 'Giữ đầu thẳng, biểu cảm tự nhiên.' },
  { Icon: Sun, title: 'Đảm bảo đủ ánh sáng', text: 'Để ánh sáng chiếu đều hai bên mặt.' },
  { Icon: Glasses, title: 'Bỏ kính râm và mũ', text: 'Không để tóc, khẩu trang che mặt.' },
  { Icon: Scan, title: 'Giữ mặt trong khung', text: 'Camera ngang mắt, không quá gần.' },
  { Icon: Ear, title: 'Lộ rõ hai tai', text: 'Vén tóc gọn ra sau tai.' },
];

/** Một ảnh minh hoạ trong public/guide, kèm dấu đạt hoặc cần tránh ở góc. */
function Sample({ image, caption, good }: { image: string; caption: string; good?: boolean }) {
  return (
    <figure className="flex flex-col items-center">
      <div className="relative">
        <img src={`/guide/${image}.png`} alt="" className={`${good ? 'h-[46px] w-[37px]' : 'h-[44px] w-[34px]'} rounded-[7px] border border-[#C9D5CE] bg-white object-cover`} />
        <span
          className={`absolute -right-[7px] -top-[7px] flex h-[17px] w-[17px] items-center justify-center rounded-full border-2 border-[#1A3227] text-white ${good ? 'bg-[#41B881]' : 'bg-[#D7786F]'}`}
          aria-hidden
        >
          {good ? <Check className="h-2.5 w-2.5" strokeWidth={3.5} /> : <X className="h-2.5 w-2.5" strokeWidth={3.5} />}
        </span>
      </div>
      <figcaption className={`mt-1.5 whitespace-nowrap text-center text-[8.5px] leading-tight ${good ? 'font-medium text-[#D6E5D9]' : 'text-[#92A497]'}`}>{caption}</figcaption>
    </figure>
  );
}

/** Cột hướng dẫn bên phải khung camera, chỉ hiện khi màn hình đủ rộng. */
export function CameraGuide({ onClose }: { onClose: () => void }) {
  return (
    <aside aria-label="Hướng dẫn chụp ảnh" className="hidden min-w-0 flex-1 flex-col rounded-xl bg-[#172F25] p-2.5 md:flex">
      <h3 className="flex items-center gap-2 text-[12px] font-semibold text-[#CCE2D1]">
        <Info className="h-4 w-4 shrink-0" aria-hidden /> Hướng dẫn chụp ảnh
        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng camera"
          title="Đóng"
          className="-my-1 ml-auto flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-[#18241F] shadow-[0_2px_6px_rgba(0,0,0,0.35)] transition-colors hover:bg-[#FDE8E6] hover:text-[#B42318] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B1DFC4]"
        >
          <X className="h-3.5 w-3.5" strokeWidth={2.75} aria-hidden />
        </button>
      </h3>

      <ul className="mt-3 space-y-2.5">
        {TIPS.map(({ Icon, title, text }) => (
          <li key={title} className="flex items-center gap-2">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] border border-[#284737] bg-[#1D372B] text-[#A1D6AE]">
              <Icon className="h-4 w-4" strokeWidth={1.7} aria-hidden />
            </span>
            <span className="min-w-0">
              <span className="block text-[11px] font-semibold leading-snug text-[#D6E5D9]">{title}</span>
              <span className="block text-[9.5px] leading-snug text-[#91AC99]">{text}</span>
            </span>
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-3">
        <div className="rounded-[10px] border border-[#2C463A] bg-[#1A3227] p-2">
          <p className="text-[10.5px] font-semibold text-[#D3E3D7]">Như thế nào là ảnh đạt chuẩn?</p>
          <div className="mt-2 flex justify-between">
            <div>
              <p className="mb-2 text-[9.5px] text-[#9BD6AE]">Nên chụp</p>
              <Sample good image="front" caption="Chính diện" />
            </div>
            {/* vạch ngăn giữa ảnh nên chụp và ảnh cần tránh */}
            <span aria-hidden className="w-px self-stretch bg-[#2C463A]" />
            <div>
              <p className="mb-2 text-[9.5px] text-[#A2BEAD]">Cần tránh</p>
              <div className="flex gap-[7px]">
                <Sample image="side" caption="Nghiêng" />
                <Sample image="dark" caption="Quá tối" />
                <Sample image="hat" caption="Đội mũ" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
