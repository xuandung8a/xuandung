import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Building, Users, Server, Briefcase, GraduationCap, Building2, Landmark, Code } from 'lucide-react';
import { Button } from '../ui/button';
import { Link } from 'react-router-dom';

export function EnterpriseBenefits() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  const useCases = [
    { icon: Building, label: "Công ty" },
    { icon: Landmark, label: "Chính phủ" },
    { icon: GraduationCap, label: "Trường Đại học" },
    { icon: Briefcase, label: "Tuyển dụng" },
    { icon: Users, label: "Phòng Nhân sự" },
    { icon: Building2, label: "Trường học" }
  ];

  return (
    <section className="py-24 md:py-32 bg-slate-50 relative border-b border-slate-200" ref={containerRef}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative rounded-[40px] overflow-hidden bg-slate-950 border border-slate-800 p-10 md:p-16 lg:p-20 shadow-[0_40px_100px_rgba(0,0,0,0.2)]"
        >
          {/* Background Mesh */}
          <div className="absolute inset-0 opacity-40">
            <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/30 via-transparent to-transparent pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-secondary/20 via-transparent to-transparent pointer-events-none"></div>
          </div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            <div className="flex flex-col items-start">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 mb-8 backdrop-blur-md">
                <Building className="w-4 h-4 text-blue-400" />
                <span className="text-[13px] font-bold text-white tracking-widest uppercase">PixaID Doanh nghiệp</span>
              </div>
              
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight text-white mb-6 leading-tight">
                Tự động hóa xử lý ảnh hàng loạt.
              </h2>
              <p className="text-[18px] text-slate-300 font-medium leading-relaxed mb-10 max-w-lg">
                Xử lý hàng nghìn ảnh thẻ ngay lập tức. Kết nối API REST của chúng tôi trực tiếp vào phần mềm nhân sự, cổng thông tin sinh viên hoặc cơ sở dữ liệu chính phủ.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                <Button asChild className="rounded-full px-8 h-[56px] text-[16px] font-bold bg-white text-slate-900 hover:bg-gray-100 transition-all w-full sm:w-auto">
                  <Link to="/contact">Liên hệ kinh doanh</Link>
                </Button>
                <Button asChild variant="outline" className="rounded-full px-8 h-[56px] text-[16px] font-bold border-white/20 text-white hover:bg-white/10 transition-all w-full sm:w-auto">
                  <Link to="/api"><Code className="w-5 h-5 mr-2 text-slate-400" /> Tài liệu API</Link>
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 lg:pl-10">
              
              {useCases.map((item, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.4, delay: 0.2 + (idx * 0.1) }}
                  className="bg-white/5 border border-white/10 rounded-2xl p-5 flex flex-col items-center justify-center gap-3 backdrop-blur-sm hover:bg-white/10 transition-colors"
                >
                  <item.icon className="w-7 h-7 text-blue-400" />
                  <span className="text-[14px] font-bold text-white text-center">{item.label}</span>
                </motion.div>
              ))}

              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.4, delay: 0.8 }}
                className="col-span-2 sm:col-span-3 bg-gradient-to-r from-primary/20 to-secondary/20 border border-primary/30 rounded-2xl p-6 flex items-center justify-between backdrop-blur-sm mt-2"
              >
                <div>
                  <div className="text-[14px] font-bold text-blue-400 mb-1">Xử lý hàng loạt</div>
                  <div className="text-[17px] font-black text-white">Xử lý 10.000+ ảnh / giờ</div>
                </div>
                <Server className="w-8 h-8 text-white/50" />
              </motion.div>

            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}
