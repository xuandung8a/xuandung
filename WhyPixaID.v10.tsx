import { motion } from 'motion/react';
import { Camera, Clock, Ban, DollarSign, RefreshCcw, Hand, Zap, Smartphone, Sparkles, CheckCircle2, ShieldCheck, Globe2, CarFront } from 'lucide-react';

export function WhyPixaID() {
  const studioFeatures = [
    { text: "Phải đi lại", icon: CarFront },
    { text: "Phải đặt lịch hẹn", icon: Clock },
    { text: "Chờ đợi mệt mỏi", icon: Hand },
    { text: "Chi phí cao", icon: DollarSign },
    { text: "Chỉnh sửa thủ công", icon: RefreshCcw },
    { text: "Nguy cơ bị từ chối", icon: Ban }
  ];

  const pixaFeatures = [
    { text: "Chỉ mất 30 giây", icon: Zap },
    { text: "100% Trực tuyến", icon: Smartphone },
    { text: "AI làm đẹp tự nhiên", icon: Sparkles },
    { text: "Xử lý tự động", icon: Zap },
    { text: "Chấp nhận toàn cầu", icon: Globe2 },
    { text: "Chất lượng studio", icon: ShieldCheck }
  ];

  return (
    <section className="py-24 bg-white/40 backdrop-blur-3xl relative overflow-hidden z-10 border-b border-white/50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-black tracking-tight text-foreground mb-6">
            Tại sao chọn PixaID?
          </h2>
          <p className="text-[17px] text-gray-500 font-medium">
            Bỏ qua việc ra tiệm chụp, xếp hàng chờ đợi và chi phí đắt đỏ. Có ngay ảnh thẻ chuẩn quốc tế ngay trên điện thoại chỉ trong vài giây.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 relative max-w-5xl mx-auto">
          
          {/* VS Badge */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 hidden md:flex w-16 h-16 rounded-full glass border border-white/60 shadow-[0_8px_32px_rgba(0,0,0,0.08)] items-center justify-center">
            <span className="text-[15px] font-black text-slate-400">VS</span>
          </div>

          {/* Traditional Studio Card */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl border border-slate-200/60 bg-white/60 backdrop-blur-xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden flex flex-col group transition-all duration-500 hover:shadow-xl"
          >
            {/* Image Header */}
            <div className="h-56 w-full relative overflow-hidden bg-slate-100">
              <div className="absolute inset-0 bg-slate-900/20 mix-blend-multiply z-10 group-hover:bg-slate-900/10 transition-colors duration-500"></div>
              <img src="/traditional_photo_studio.png" alt="Tiệm chụp ảnh cũ" className="w-full h-full object-cover grayscale-[60%] group-hover:grayscale-[30%] transition-all duration-700 group-hover:scale-105" />
            </div>

            <div className="p-8 lg:p-10 flex-1 flex flex-col">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center border border-slate-200 shadow-sm">
                  <Camera className="w-6 h-6 text-slate-500" />
                </div>
                <h3 className="text-2xl font-bold text-slate-600">Tiệm chụp ảnh</h3>
              </div>
              
              <ul className="space-y-6">
                {studioFeatures.map((feat, idx) => (
                  <li key={idx} className="flex items-center gap-4 text-slate-500 font-medium">
                    <feat.icon className="w-5 h-5 text-slate-400" />
                    {feat.text}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* PixaID Card */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl border border-blue-200/60 bg-white/60 backdrop-blur-xl shadow-[0_24px_80px_rgba(41,98,255,0.15)] relative overflow-hidden flex flex-col group hover:-translate-y-2 hover:shadow-[0_32px_90px_rgba(41,98,255,0.2)] transition-all duration-500"
          >
            {/* Ambient Glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-[60px] pointer-events-none group-hover:bg-blue-500/20 transition-colors duration-500"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-indigo-500/10 rounded-full blur-[50px] pointer-events-none"></div>
            
            {/* Image Header */}
            <div className="h-56 w-full relative overflow-hidden bg-blue-50">
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent z-10"></div>
              <img src="/pixaid_ai_concept.png" alt="PixaID AI Technology" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
              
              {/* Badge Overlay */}
              <div className="absolute top-5 right-5 z-20 px-3 py-1.5 rounded-full bg-white/20 backdrop-blur-md border border-white/40 flex items-center gap-1.5 shadow-lg">
                <Sparkles className="w-4 h-4 text-white" />
                <span className="text-[12px] font-bold text-white tracking-wider uppercase">AI Power</span>
              </div>
            </div>

            <div className="p-8 lg:p-10 flex-1 flex flex-col relative z-10 bg-white/40">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center shadow-[0_8px_16px_rgba(41,98,255,0.3)] group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-2xl font-black text-slate-900 tracking-tight">PixaID AI</h3>
              </div>
              
              <ul className="space-y-6">
                {pixaFeatures.map((feat, idx) => (
                  <li key={idx} className="flex items-center gap-4 text-slate-900 font-bold">
                    <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <CheckCircle2 className="w-4 h-4 text-blue-600" />
                    </div>
                    {feat.text}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

// Need to import CarFront which was missing above. Wait, I'll add it in the imports.