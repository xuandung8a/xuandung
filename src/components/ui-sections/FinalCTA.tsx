import { motion } from 'framer-motion';
import { Button } from '../ui/button';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export function FinalCTA() {
  return (
    <section className="relative py-32 md:py-48 overflow-hidden bg-background">
      {/* Huge Background Gradient */}
      <div className="absolute inset-0 z-0 mesh-bg opacity-100"></div>
      
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white/40 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-4xl mx-auto px-6 lg:px-8 relative z-10 text-center">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 className="text-5xl md:text-7xl font-black tracking-tight text-foreground mb-8 leading-[1.1]">
            Bạn đã sẵn sàng tạo <br className="hidden md:block" />
            <span className="gradient-text">ảnh thẻ chuẩn?</span>
          </h2>
          
          <p className="text-xl md:text-2xl text-gray-500 font-medium mb-12 max-w-2xl mx-auto">
            Gia nhập cùng hàng ngàn người dùng đã tạo ảnh thẻ thành công chỉ trong vài giây.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button asChild className="rounded-full px-12 h-[64px] text-[18px] font-bold bg-foreground text-white hover:bg-gray-800 transition-all shadow-[0_16px_32px_rgba(15,23,42,0.2)] border-0 w-full sm:w-auto">
              <Link to="/upload">Tạo ảnh ngay <ArrowRight className="w-5 h-5 ml-2" /></Link>
            </Button>
            <Button asChild variant="outline" className="rounded-full px-12 h-[64px] text-[18px] font-bold border-gray-200 text-foreground hover:bg-white transition-all bg-white/60 backdrop-blur-md shadow-sm w-full sm:w-auto">
              <Link to="/enterprise">Liên hệ kinh doanh</Link>
            </Button>
          </div>
          
          <div className="mt-10 flex flex-wrap items-center justify-center gap-6">
            <div className="flex items-center gap-2 text-[14px] font-bold text-gray-500">
              <CheckCircle2 className="w-5 h-5 text-success" /> Không cần thẻ tín dụng
            </div>
            <div className="flex items-center gap-2 text-[14px] font-bold text-gray-500">
              <CheckCircle2 className="w-5 h-5 text-success" /> Hoàn tiền 100% nếu bị từ chối
            </div>
            <div className="flex items-center gap-2 text-[14px] font-bold text-gray-500">
              <CheckCircle2 className="w-5 h-5 text-success" /> Tải về ngay lập tức
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
