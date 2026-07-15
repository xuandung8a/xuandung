import { useEffect, useRef, useState, type ElementType } from 'react';
import { animate, useInView } from 'framer-motion';
import {
  ArrowRight,
  Box,
  CheckCircle2,
  ChevronRight,
  CircleDashed,
  Contrast,
  Crop,
  Focus,
  Grid3X3,
  Lightbulb,
  Lock,
  ScanFace,
  ShieldCheck,
  Smile,
  SunMedium,
  UserRound,
} from 'lucide-react';

type MetricKey =
  | 'size'
  | 'facePos'
  | 'brightness'
  | 'shadows'
  | 'contrast'
  | 'background'
  | 'headAngle'
  | 'expression'
  | 'sharpness'
  | 'headRatio';

type MetricState = Record<MetricKey, number>;

type Metric = {
  key: MetricKey;
  label: string;
  target: number;
  icon: ElementType;
};

const metricsData: Metric[] = [
  { key: 'size', label: 'Kích thước ảnh', target: 100, icon: Crop },
  { key: 'facePos', label: 'Vị trí khuôn mặt', target: 100, icon: ScanFace },
  { key: 'brightness', label: 'Độ sáng', target: 98, icon: SunMedium },
  { key: 'shadows', label: 'Bóng đổ', target: 99, icon: CircleDashed },
  { key: 'contrast', label: 'Độ tương phản', target: 100, icon: Contrast },
  { key: 'background', label: 'Phông nền', target: 100, icon: Grid3X3 },
  { key: 'headAngle', label: 'Góc nghiêng', target: 97, icon: Box },
  { key: 'expression', label: 'Biểu cảm', target: 99, icon: Smile },
  { key: 'sharpness', label: 'Độ nét', target: 100, icon: Focus },
  { key: 'headRatio', label: 'Tỉ lệ đầu', target: 100, icon: UserRound },
];

const features = [
  {
    title: 'Phân tích hình học khuôn mặt 468 điểm',
    icon: ScanFace,
  },
  {
    title: 'Phát hiện bóng đổ và lóa sáng mức độ pixel',
    icon: SunMedium,
  },
  {
    title: 'Đo góc nghiêng và độ xoay của đầu',
    icon: Box, // User's icon in image 2 looks like a 3D rotate, Box is closest from old
  },
  {
    title: 'Kiểm tra quang phổ phông nền',
    icon: Lightbulb,
  },
];

const initialMetrics: MetricState = {
  size: 0,
  facePos: 0,
  brightness: 0,
  shadows: 0,
  contrast: 0,
  background: 0,
  headAngle: 0,
  expression: 0,
  sharpness: 0,
  headRatio: 0,
};

export function AIQualityReport() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const [overall, setOverall] = useState(0);
  const [metrics, setMetrics] = useState<MetricState>(initialMetrics);

  useEffect(() => {
    if (!isInView) return;

    const overallAnimation = animate(0, 99.8, {
      duration: 1.35,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: setOverall,
    });

    const timers = metricsData.map((item, index) =>
      window.setTimeout(() => {
        animate(0, item.target, {
          duration: 0.95,
          ease: [0.16, 1, 0.3, 1],
          onUpdate: value => {
            setMetrics(previous => ({ ...previous, [item.key]: value }));
          },
        });
      }, 140 + index * 70),
    );

    return () => {
      overallAnimation.stop();
      timers.forEach(window.clearTimeout);
    };
  }, [isInView]);

  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (circumference * overall) / 100;

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-white py-8 font-sans sm:py-10 lg:py-12"
    >
      {/* Background giống ảnh mẫu */}
      <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[38%] overflow-hidden lg:block">
        <div className="absolute -right-[14%] -top-[18%] h-[58%] w-[112%] rotate-[28deg] rounded-[44px] bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-500" />
        <div className="absolute -right-[12%] top-[12%] h-[88%] w-[115%] rounded-tl-[180px] bg-gradient-to-b from-blue-50/20 via-blue-100/65 to-white" />
        <div className="absolute right-[7%] top-[22%] h-[72%] w-[72%] rounded-full border border-blue-200/40" />
        <div className="absolute right-[12%] top-[28%] h-[62%] w-[62%] rounded-full border border-blue-200/30" />
      </div>

      <div className="relative z-10 mx-auto max-w-[1220px] px-5 sm:px-7 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14 xl:gap-16">
          {/* LEFT */}
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-blue-600 shadow-[0_2px_10px_rgba(37,99,235,0.06)] border border-slate-100/80">
              <ShieldCheck className="h-4 w-4" strokeWidth={2.5} />
              <span className="text-[10px] font-extrabold uppercase tracking-[0.1em]">
                Công nghệ độc quyền
              </span>
            </div>

            <h2 className="mt-4 max-w-[470px] text-[38px] font-black leading-[1.1] tracking-[-0.04em] text-slate-900 sm:text-[46px] lg:text-[50px]">
              Hệ thống kiểm định cấp <span className="text-blue-600">doanh nghiệp.</span>
            </h2>

            <p className="mt-4 max-w-[500px] text-[15px] font-medium leading-[1.75] text-slate-600">
              Mỗi bức ảnh xử lý bởi PixaID đều phải vượt qua <span className="font-bold text-blue-600">30+</span> bước kiểm tra sinh trắc học. Chúng tôi đối chiếu với tiêu chuẩn ICAO toàn cầu theo thời gian thực, đảm bảo hợp lệ tuyệt đối ngay trước khi bạn tải file.
            </p>

            <div className="mt-6 space-y-3">
              {features.map(({ title, icon: Icon }, index) => (
                <div
                  key={title}
                  className={`flex items-center gap-4 pb-3 ${index !== features.length - 1 ? 'border-b border-slate-100' : ''
                    }`}
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] bg-white border border-slate-100/60 shadow-[0_8px_20px_rgba(34,73,151,0.06)] text-blue-600">
                    <Icon className="h-5 w-5" strokeWidth={1.8} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-[14px] font-bold text-slate-700">{title}</h3>
                  </div>
                  <div className="flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-full bg-blue-600 text-white">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" className="h-[10px] w-[10px]">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-5">
              <button className="inline-flex h-[48px] items-center justify-center gap-3 rounded-[12px] bg-blue-600 px-6 text-[13px] font-extrabold text-white shadow-[0_12px_24px_rgba(37,99,235,0.24)] transition hover:-translate-y-0.5 hover:bg-blue-700">
                Dùng thử miễn phí
                <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
              </button>

              <button className="inline-flex h-[48px] items-center justify-center gap-2 px-2 text-[13px] font-extrabold text-blue-600 transition hover:translate-x-0.5">
                Xem chi tiết
                <ChevronRight className="h-4 w-4" strokeWidth={2.5} />
              </button>
            </div>
          </div>

          {/* RIGHT */}
          <div className="flex flex-col">
            <div className="relative z-10 overflow-hidden rounded-[22px] border border-slate-200/90 bg-white shadow-[0_22px_70px_rgba(34,73,151,0.10)]">
              <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 sm:px-6">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                    <ShieldCheck className="h-5 w-5" strokeWidth={2.2} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="truncate text-[13px] font-extrabold text-slate-900">
                      Kiểm định theo tiêu chuẩn ICAO
                    </h3>
                    <p className="truncate text-[9px] font-medium text-slate-500">
                      International Civil Aviation Organization
                    </p>
                  </div>
                </div>

                <div className="ml-3 inline-flex shrink-0 items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  <span className="text-[9px] font-extrabold uppercase tracking-[0.08em] text-emerald-600">
                    Trực tiếp
                  </span>
                </div>
              </div>

              <div className="grid gap-6 p-5 sm:p-6 md:grid-cols-[190px_1fr] xl:grid-cols-[205px_1fr]">
                <div className="flex flex-col gap-4">
                  <div className="rounded-[15px] border border-slate-200 bg-white p-4 shadow-[0_10px_25px_rgba(37,99,235,0.05)]">
                    <div className="relative mx-auto h-[150px] w-[150px]">
                      <svg className="h-full w-full -rotate-90" viewBox="0 0 100 100">
                        <defs>
                          <linearGradient id="scoreGradient" x1="0" y1="0" x2="1" y2="1">
                            <stop offset="0%" stopColor="#4f46e5" />
                            <stop offset="100%" stopColor="#3b82f6" />
                          </linearGradient>
                        </defs>
                        <circle cx="50" cy="50" r={radius} fill="none" stroke="#e8eef9" strokeWidth="6" />
                        <circle
                          cx="50"
                          cy="50"
                          r={radius}
                          fill="none"
                          stroke="url(#scoreGradient)"
                          strokeWidth="6"
                          strokeLinecap="round"
                          strokeDasharray={circumference}
                          strokeDashoffset={offset}
                        />
                      </svg>

                      <div className="absolute inset-0 flex flex-col items-center justify-center">
                        <span className="text-[8px] font-extrabold uppercase tracking-[0.14em] text-slate-400">
                          Tỷ lệ đạt chuẩn
                        </span>
                        <div className="mt-1 flex items-end tabular-nums text-slate-950">
                          <span className="text-[38px] font-black leading-none tracking-[-0.05em]">
                            {overall.toFixed(1)}
                          </span>
                          <span className="mb-1 ml-1 text-[18px] font-black text-blue-600">%</span>
                        </div>
                        <span className="mt-1 text-[8px] font-extrabold text-slate-500">ICAO COMPLIANT</span>
                      </div>
                    </div>

                    <div className="mx-auto mt-1 flex w-fit items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-emerald-600">
                      <CheckCircle2 className="h-3.5 w-3.5" strokeWidth={2.5} />
                      <span className="text-[9px] font-extrabold uppercase tracking-[0.08em]">Đạt chuẩn ICAO</span>
                    </div>
                  </div>

                  <div className="relative overflow-hidden rounded-[15px] border border-blue-100 bg-blue-50/50 p-4">
                    <div className="absolute -bottom-7 -right-5 h-20 w-24 rounded-full border border-blue-100/70" />
                    <h4 className="relative text-[9px] font-extrabold uppercase tracking-[0.12em] text-blue-600">
                      Kết quả kiểm định
                    </h4>
                    <p className="relative mt-2 text-[10px] font-medium leading-5 text-slate-500">
                      Ảnh của bạn đáp ứng đầy đủ các tiêu chuẩn ICAO quốc tế.
                    </p>
                  </div>
                </div>

                <div className="grid content-start gap-x-5 gap-y-6 sm:grid-cols-2">
                  {metricsData.map(({ key, label, icon: Icon }) => {
                    const value = metrics[key];
                    return (
                      <div key={key} className="flex items-start gap-3">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-50 text-blue-500 ring-1 ring-inset ring-slate-100">
                          <Icon className="h-3.5 w-3.5" strokeWidth={2} />
                        </div>

                        <div className="min-w-0 flex-1 pt-0.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="truncate text-[9px] font-bold text-slate-600">{label}</span>
                            <div className="flex shrink-0 items-center gap-1.5">
                              <span className="text-[9px] font-black tabular-nums text-slate-900">
                                {Math.round(value)}%
                              </span>
                              <CheckCircle2 className="h-3 w-3 text-emerald-500" strokeWidth={2.3} />
                            </div>
                          </div>
                          <div className="mt-2 h-[3px] overflow-hidden rounded-full bg-slate-100">
                            <div
                              className="h-full rounded-full bg-blue-600 transition-[width] duration-300"
                              style={{ width: `${value}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="relative -z-10 -mt-6 flex items-center justify-center gap-2 rounded-b-[24px] border border-slate-200/90 border-t-0 bg-slate-50 px-5 pb-3 pt-8">
              <Lock className="h-[18px] w-[18px] text-blue-500" strokeWidth={2.5} />
              <span className="text-[13px] font-medium text-slate-500">
                Dữ liệu được mã hóa và xử lý an toàn theo tiêu chuẩn <span className="font-bold text-blue-600">ISO/IEC 27001</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}