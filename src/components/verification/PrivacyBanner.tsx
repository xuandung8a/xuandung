import { ShieldCheck, Lock } from 'lucide-react';

export function PrivacyBanner() {
  return (
    <div className="my-16 lg:my-20 max-w-4xl mx-auto">
      <div className="bg-gradient-to-b from-[#F8FAFC] to-white border border-slate-200 rounded-2xl md:rounded-3xl p-6 md:p-10 flex flex-col md:flex-row items-center gap-6 md:gap-8 shadow-sm">
        
        <div className="w-16 h-16 md:w-20 md:h-20 bg-emerald-50 rounded-full flex flex-col items-center justify-center shrink-0 border border-emerald-100">
          <ShieldCheck className="w-8 h-8 md:w-10 md:h-10 text-emerald-600 mb-1" />
          <Lock className="w-3 h-3 text-emerald-500" />
        </div>

        <div className="flex-1 text-center md:text-left">
          <h3 className="text-xl md:text-[22px] font-bold text-slate-900 mb-2">
            Thông tin của bạn được xử lý an toàn
          </h3>
          <p className="text-slate-600 text-[14px] md:text-[15px] leading-relaxed">
            PixaID tuân thủ các tiêu chuẩn bảo mật nghiêm ngặt. Quy trình chụp và xác thực ảnh chỉ nhằm mục đích kiểm tra chất lượng tự động, giúp bạn tạo ra ảnh hồ sơ đạt chuẩn. Dữ liệu của bạn không bị chia sẻ trái phép.
          </p>
        </div>
        
      </div>
    </div>
  );
}
