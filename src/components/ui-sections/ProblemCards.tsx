import { motion } from 'framer-motion';
import { XCircle, CheckCircle2, AlertTriangle, X } from 'lucide-react';

export function ProblemCards() {
  return (
    <section className="py-24 md:py-32 bg-slate-50 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className="text-4xl md:text-5xl font-black tracking-tight text-slate-900 mb-6">
            Tại sao ảnh thẻ thường bị từ chối?
          </h2>
          <p className="text-lg text-slate-500 font-medium">
            Phần mềm chỉnh ảnh thông thường chỉ làm đẹp. PixaID tuân thủ tuyệt đối các tiêu chuẩn ICAO toàn cầu để đảm bảo hồ sơ của bạn được chấp nhận 100%.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          
          {/* Left: Rejected Photo */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="bg-white rounded-[32px] p-8 lg:p-12 shadow-sm border border-red-100 flex flex-col items-center relative overflow-hidden group"
          >
            {/* Subtle red background glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-red-500/5 rounded-full blur-3xl"></div>

            <div className="flex items-center gap-3 mb-10 w-full">
              <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center shrink-0">
                <XCircle className="w-6 h-6 text-red-600" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900">Bị từ chối</h3>
                <p className="text-sm font-semibold text-red-500">Sai tiêu chuẩn hồ sơ</p>
              </div>
            </div>

            <div className="relative w-full max-w-[280px] aspect-[3/4] rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 shadow-inner">
              <img src="/demo-person.png" alt="Rejected Photo" className="w-full h-full object-cover scale-110 -translate-x-2 translate-y-2 opacity-90" />
              
              {/* Error Indicators */}
              <div className="absolute top-1/4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-red-200 shadow-sm flex items-center gap-2 animate-bounce" style={{ animationDuration: '3s' }}>
                <X className="w-3.5 h-3.5 text-red-500" />
                <span className="text-xs font-bold text-slate-700">Nền lộn xộn</span>
              </div>
              
              <div className="absolute bottom-1/3 right-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-red-200 shadow-sm flex items-center gap-2 animate-bounce" style={{ animationDuration: '3.5s', animationDelay: '0.5s' }}>
                <AlertTriangle className="w-3.5 h-3.5 text-orange-500" />
                <span className="text-xs font-bold text-slate-700">Mặt bị lệch</span>
              </div>
            </div>
          </motion.div>

          {/* Right: Fixed by AI */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.2 }}
            className="bg-white rounded-[32px] p-8 lg:p-12 shadow-xl border border-green-100 flex flex-col items-center relative overflow-hidden"
          >
            {/* Subtle green background glow */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-green-500/10 rounded-full blur-3xl"></div>

            <div className="flex items-center gap-3 mb-10 w-full">
              <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-900">Chuẩn ICAO</h3>
                <p className="text-sm font-semibold text-green-600">Được AI xử lý hoàn hảo</p>
              </div>
            </div>

            <div className="relative w-full max-w-[280px] aspect-[3/4] rounded-2xl overflow-hidden bg-white border border-slate-100 shadow-[0_20px_40px_rgba(0,0,0,0.08)]">
              <img src="/demo-passport.png" alt="Fixed Photo" className="w-full h-full object-cover" />
              
              {/* ICAO Compliance Grid overlay */}
              <div className="absolute inset-4 border border-green-400/50 border-dashed rounded-lg flex flex-col justify-between p-2">
                <div className="flex justify-between w-full">
                  <div className="w-3 h-3 border-t-2 border-l-2 border-green-500"></div>
                  <div className="w-3 h-3 border-t-2 border-r-2 border-green-500"></div>
                </div>
                {/* Horizontal face alignment lines */}
                <div className="absolute top-1/3 left-0 right-0 border-t border-green-400/30 border-dashed"></div>
                <div className="absolute top-2/3 left-0 right-0 border-t border-green-400/30 border-dashed"></div>
                {/* Vertical center line */}
                <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 border-l border-green-400/30 border-dashed"></div>
                
                <div className="flex justify-between w-full">
                  <div className="w-3 h-3 border-b-2 border-l-2 border-green-500"></div>
                  <div className="w-3 h-3 border-b-2 border-r-2 border-green-500"></div>
                </div>
              </div>

              {/* Success Indicators */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8 }}
                className="absolute top-1/4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-green-200 shadow-sm flex items-center gap-2"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-green-500" />
                <span className="text-xs font-bold text-slate-700">Tách nền trắng</span>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 1.0 }}
                className="absolute bottom-1/3 right-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-green-200 shadow-sm flex items-center gap-2"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-green-500" />
                <span className="text-xs font-bold text-slate-700">Căn chuẩn tỉ lệ</span>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
