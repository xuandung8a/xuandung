import { motion } from 'framer-motion';
import { Button } from '../ui/button';
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

export function FinalCTA() {
  return (
    <section className="relative py-28 md:py-40 overflow-hidden bg-[#0F172A] text-white z-20 border-t border-slate-800 font-sans">
      {/* Luxury Ambient Lighting & Grid Mesh */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-gradient-to-tr from-[#2563EB]/25 via-indigo-500/15 to-transparent rounded-full blur-[140px]"></div>
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-[100px]"></div>
        
        {/* Subtle architectural grid pattern */}
        <div 
          className="absolute inset-0 opacity-[0.04]" 
          style={{ 
            backgroundImage: 'linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)', 
            backgroundSize: '64px 64px' 
          }}
        ></div>
      </div>

      <div className="max-w-4xl mx-auto px-6 lg:px-8 relative z-10 text-center">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Eyebrow Pill */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 mb-8 backdrop-blur-md">
            <Sparkles className="w-4 h-4 text-blue-400" />
            <span className="text-[13px] font-bold text-blue-300 tracking-widest uppercase">Bắt đầu trong 30 giây</span>
          </div>

          <h2 className="text-4xl md:text-6xl lg:text-[68px] font-black tracking-tight text-white mb-8 leading-[1.1]">
            Khởi tạo chuẩn xác. <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-200 to-white">
              Định danh toàn diện.
            </span>
          </h2>
          
          <p className="text-lg md:text-xl text-slate-300 font-normal mb-12 max-w-2xl mx-auto leading-relaxed">
            Trải nghiệm công nghệ xử lý ảnh sinh trắc học chuẩn ICAO số 1. Gia nhập cùng hơn 18,000 tổ chức & hàng triệu người dùng toàn cầu ngay hôm nay.
          </p>
          
          {/* CTA Buttons - High-End Hardware Feel */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-5 max-w-lg mx-auto">
            <Button 
              asChild 
              className="w-full sm:w-auto rounded-full h-14 px-2 text-[16px] font-bold bg-[#2563EB] text-white hover:bg-blue-600 transition-all shadow-[0_10px_30px_rgba(37,99,235,0.4)] border-0 flex items-center justify-between group/btn pl-8 pr-2"
            >
              <Link to="/upload" className="w-full flex items-center justify-between gap-6">
                <span>Tạo ảnh ngay miễn phí</span>
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-[1px]">
                  <ArrowRight className="w-5 h-5" />
                </div>
              </Link>
            </Button>

            <Button 
              asChild 
              variant="outline" 
              className="w-full sm:w-auto rounded-full h-14 px-8 text-[16px] font-bold border-white/20 text-white hover:bg-white/10 hover:text-white transition-all bg-white/5 backdrop-blur-md shadow-sm"
            >
              <Link to="/enterprise">Liên hệ giải pháp Doanh nghiệp</Link>
            </Button>
          </div>
          
          {/* Trust Guarantees */}
          <div className="mt-14 pt-10 border-t border-white/10 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
            <div className="flex items-center gap-2.5 text-sm font-semibold text-slate-400">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" /> Không cần thẻ tín dụng
            </div>
            <div className="flex items-center gap-2.5 text-sm font-semibold text-slate-400">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" /> Hoàn tiền 100% nếu bị lãnh sự từ chối
            </div>
            <div className="flex items-center gap-2.5 text-sm font-semibold text-slate-400">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" /> Tuân thủ bảo mật dữ liệu GDPR & ISO
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
