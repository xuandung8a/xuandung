import { AlertCircle, CheckCircle2, Glasses, ImageMinus, ScanFace, SearchX, SunDim, UserX } from 'lucide-react';

const mistakes = [
  {
    title: 'Phông nền không đúng màu hoặc có vật thể',
    description: 'Nền không thuần màu (trắng/xanh) hoặc xuất hiện bóng người, đồ vật phía sau lưng.',
    icon: ImageMinus,
    color: 'text-amber-500',
    bg: 'bg-amber-50',
    border: 'border-amber-100'
  },
  {
    title: 'Bóng đổ và lóa sáng trên mặt',
    description: 'Ánh sáng không đều tạo bóng che khuất một phần khuôn mặt hoặc ánh sáng quá chói gây lóa.',
    icon: SunDim,
    color: 'text-rose-500',
    bg: 'bg-rose-50',
    border: 'border-rose-100'
  },
  {
    title: 'Góc chụp nghiêng, không nhìn thẳng',
    description: 'Khung hình bị lệch, vai không cân bằng hoặc mắt không nhìn thẳng trực diện vào ống kính.',
    icon: UserX,
    color: 'text-indigo-500',
    bg: 'bg-indigo-50',
    border: 'border-indigo-100'
  },
  {
    title: 'Tóc che mặt hoặc đeo kính phản quang',
    description: 'Tóc mái dài lòa xòa che lông mày, mắt hoặc mắt kính bị chói đèn flash che khuất đồng tử.',
    icon: Glasses,
    color: 'text-orange-500',
    bg: 'bg-orange-50',
    border: 'border-orange-100'
  },
  {
    title: 'Kích thước và tỷ lệ sai quy chuẩn',
    description: 'Tỷ lệ khuôn mặt so với khung ảnh quá to hoặc quá nhỏ, không đúng chuẩn ICAO (70-80%).',
    icon: ScanFace,
    color: 'text-purple-500',
    bg: 'bg-purple-50',
    border: 'border-purple-100'
  },
  {
    title: 'Ảnh bị mờ, rung hoặc chất lượng thấp',
    description: 'Hình ảnh bị noise, vỡ nét, độ phân giải không đủ để nhận diện rõ các đặc điểm sinh trắc.',
    icon: SearchX,
    color: 'text-red-500',
    bg: 'bg-red-50',
    border: 'border-red-100'
  }
];

export function CommonMistakes() {
  return (
    <section className="relative overflow-hidden bg-slate-50/50 py-16 font-sans sm:py-24 lg:py-28 border-y border-slate-200/60">
      <div className="relative z-10 mx-auto max-w-[1220px] px-5 sm:px-7 lg:px-8">
        <div className="text-center max-w-[700px] mx-auto mb-16">
          <div className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-slate-700 shadow-[0_2px_10px_rgba(0,0,0,0.04)] border border-slate-200">
            <AlertCircle className="h-4 w-4 text-rose-500" strokeWidth={2.5} />
            <span className="text-[11px] font-bold uppercase tracking-wider">
              Lỗi thường gặp
            </span>
          </div>

          <h2 className="mt-6 text-[32px] font-extrabold leading-[1.15] tracking-[-0.03em] text-slate-900 sm:text-[40px] md:text-[44px]">
            Vì sao ảnh của bạn thường <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-orange-500">bị từ chối?</span>
          </h2>
          <p className="mt-5 text-[15px] font-medium leading-[1.7] text-slate-600 sm:text-[16px]">
            Tự chụp ảnh hồ sơ bằng điện thoại rất dễ mắc phải các lỗi sinh trắc học nghiêm ngặt theo chuẩn ICAO. Hệ thống AI của PixaID sinh ra để tự động phát hiện và khắc phục các vấn đề này.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {mistakes.map((mistake, index) => {
            const Icon = mistake.icon;
            return (
              <div 
                key={index}
                className="group relative flex flex-col rounded-[24px] bg-white p-7 sm:p-8 transition-all hover:shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] border border-slate-200/70 hover:border-slate-300"
              >
                <div className={`mb-6 flex h-14 w-14 items-center justify-center rounded-2xl ${mistake.bg} ${mistake.border} border`}>
                  <Icon className={`h-7 w-7 ${mistake.color}`} strokeWidth={2} />
                </div>
                
                <h3 className="mb-3 text-[17px] font-bold tracking-tight text-slate-900">
                  {mistake.title}
                </h3>
                
                <p className="text-[14px] leading-relaxed text-slate-500 font-medium">
                  {mistake.description}
                </p>

                <div className="mt-auto pt-6">
                  <div className="flex items-center gap-2 text-[13px] font-semibold text-emerald-600 opacity-0 transform translate-y-2 transition-all group-hover:opacity-100 group-hover:translate-y-0">
                    <CheckCircle2 className="h-4 w-4" strokeWidth={2.5} />
                    PixaID tự động khắc phục
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
