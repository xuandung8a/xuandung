import { useEffect, useState, useRef } from 'react';
import { motion, useInView, animate } from 'framer-motion';
import { ShieldCheck, Zap, Users, TrendingUp, Award, CheckCircle2 } from 'lucide-react';

interface CounterProps {
  from?: number;
  to: number;
  duration?: number;
  suffix?: string;
  prefix?: string;
  decimals?: number;
}

function AnimatedCounter({ from = 0, to, duration = 2, suffix = '', prefix = '', decimals = 0 }: CounterProps) {
  const [value, setValue] = useState(from);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    if (!isInView) return;

    const controls = animate(from, to, {
      duration,
      ease: [0.16, 1, 0.3, 1], // Custom cubic-bezier for fluid dynamics
      onUpdate(value) {
        setValue(value);
      },
    });

    return () => controls.stop();
  }, [from, to, duration, isInView]);

  return (
    <span ref={ref} className="inline-block font-mono tracking-tighter">
      {prefix}{value.toFixed(decimals)}{suffix}
    </span>
  );
}

export function StatisticsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  const stats = [
    {
      label: 'Ảnh thẻ sinh trắc học xử lý mỗi tháng',
      valueComponent: <AnimatedCounter to={50} suffix=",000+" />,
      change: '+142% so với cùng kỳ năm trước',
      icon: TrendingUp,
      badge: 'Quy mô toàn cầu',
      desc: 'Hệ thống AI phân phối trên 24 trung tâm dữ liệu toàn cầu, xử lý đồng thời hàng nghìn yêu cầu định danh với độ trễ gần như bằng không.',
    },
    {
      label: 'Tỷ lệ đạt chuẩn ICAO & lãnh sự quán duyệt',
      valueComponent: <AnimatedCounter to={99.8} decimals={1} suffix="%" />,
      change: 'Cam kết SLA hoàn tiền 100%',
      icon: ShieldCheck,
      badge: 'Độ chính xác tuyệt đối',
      desc: 'Tự động kiểm định 468 điểm hình học khuôn mặt và 30 thông số quang học theo tiêu chuẩn ICAO Doc 9303 khắt khe nhất thế giới.',
    },
    {
      label: 'Thời gian hoàn tất toàn bộ quy trình',
      valueComponent: <><AnimatedCounter to={30} prefix="< " suffix="s" /></>,
      change: 'Nhanh hơn 40 lần so với thủ công',
      icon: Zap,
      badge: 'Tốc độ tức thì',
      desc: 'Từ bức ảnh selfie bằng điện thoại đến file ảnh kỹ thuật số 300 DPI dàn trang sẵn sàng in ấn chỉ trong nháy mắt.',
    },
    {
      label: 'Doanh nghiệp & cơ quan chính phủ tin dùng',
      valueComponent: <AnimatedCounter to={18} suffix=",000+" />,
      change: 'Có mặt tại hơn 45 quốc gia',
      icon: Users,
      badge: 'Khách hàng tổ chức',
      desc: 'Được các tập đoàn công nghệ, ngân hàng thương mại, đại lý visa và trường đại học hàng đầu lựa chọn làm chuẩn mực định danh.',
    },
  ];

  return (
    <section 
      ref={sectionRef}
      className="py-28 md:py-36 bg-[#0F172A] text-white relative overflow-hidden font-sans border-t border-b border-slate-800"
    >
      {/* Editorial Luxury Ambient Mesh Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[#2563EB]/15 rounded-full blur-[140px] -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-indigo-500/10 rounded-full blur-[120px] translate-y-1/3"></div>
        
        {/* Subtle grid pattern overlay */}
        <div 
          className="absolute inset-0 opacity-[0.03]" 
          style={{ 
            backgroundImage: 'linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)', 
            backgroundSize: '48px 48px' 
          }}
        ></div>
      </div>

      <div className="max-w-[1280px] mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 text-blue-400 text-[12px] font-bold tracking-widest uppercase mb-6 backdrop-blur-md"
            >
              <Award className="w-3.5 h-3.5" />
              <span>Hiệu năng cấp doanh nghiệp</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.1]"
            >
              Con số khẳng định <br className="hidden sm:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-white">
                vị thế dẫn đầu.
              </span>
            </motion.h2>
          </div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-md text-slate-300 text-base md:text-lg leading-relaxed font-normal"
          >
            Sự kết hợp hoàn hảo giữa thuật toán thị giác máy tính chuyên sâu và kiến trúc hạ tầng chịu tải cao, mang đến chất lượng không thỏa hiệp.
          </motion.div>
        </div>

        {/* Bento Grid - Double-Bezel Architecture */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.15 * idx, ease: [0.16, 1, 0.3, 1] }}
                className="group relative rounded-[2rem] p-2 bg-gradient-to-b from-white/[0.09] to-white/[0.02] border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.3)] hover:border-blue-500/40 transition-all duration-500"
              >
                {/* Inner Core (Doppelrand) */}
                <div className="h-full rounded-[calc(2rem-0.5rem)] bg-[#0F172A]/90 backdrop-blur-xl p-8 lg:p-10 flex flex-col justify-between relative overflow-hidden border border-white/[0.05] shadow-[inset_0_1px_1px_rgba(255,255,255,0.1)] group-hover:bg-[#0F172A] transition-colors duration-500">
                  
                  {/* Top Row: Badge & Icon */}
                  <div className="flex items-center justify-between mb-8">
                    <span className="text-[12px] font-semibold tracking-wider uppercase px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
                      {stat.badge}
                    </span>
                    <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-blue-400 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                      <Icon className="w-6 h-6 stroke-[1.75]" />
                    </div>
                  </div>

                  {/* Middle: Big Metric Value */}
                  <div className="my-6">
                    <div className="text-5xl md:text-6xl lg:text-[68px] font-black tracking-tight text-white leading-none mb-4">
                      {stat.valueComponent}
                    </div>
                    <h3 className="text-xl md:text-2xl font-bold text-slate-100 mb-3 tracking-tight">
                      {stat.label}
                    </h3>
                    <p className="text-sm md:text-base text-slate-400 leading-relaxed font-normal">
                      {stat.desc}
                    </p>
                  </div>

                  {/* Bottom: Trend / Change Pill */}
                  <div className="pt-6 mt-6 border-t border-white/10 flex items-center gap-2 text-xs md:text-sm font-semibold text-emerald-400">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>{stat.change}</span>
                  </div>

                  {/* Subtle Background Accent Glow on Hover */}
                  <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-blue-500/10 rounded-full blur-2xl group-hover:bg-blue-500/20 transition-all duration-500 pointer-events-none"></div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Trust Strip */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-16 pt-10 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-6 text-sm text-slate-400 font-medium"
        >
          <div className="flex items-center gap-3">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></div>
            <span>Dữ liệu đo lường theo thời gian thực trên hệ thống PixaID Enterprise</span>
          </div>
          <div className="flex items-center gap-6">
            <span>Tuân thủ GDPR & ISO 27001</span>
            <span>•</span>
            <span>Uptime 99.99%</span>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
