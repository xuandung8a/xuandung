import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Wifi, BatteryMedium, ImageIcon, Zap } from 'lucide-react';

export function Step3Animation() {
  const [scene, setScene] = useState(0);

  // Loop scene to re-trigger the progress bar animations
  useEffect(() => {
    const timer = setInterval(() => {
      setScene((prev) => (prev === 0 ? 1 : 0));
    }, 4000); 
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full py-6 md:py-10 bg-transparent flex items-center justify-center relative">
      
      {/* Responsive Scaling Wrapper */}
      <div className="scale-[1] md:scale-[1.05] origin-center">
        {/* Phone Mockup (Realistic Style) */}
        <motion.div 
          className="w-[185px] h-[390px] bg-white rounded-[36px] relative overflow-hidden flex flex-col items-center z-10"
          style={{ 
            boxShadow: '0 0 0 2px #d1d5db, 0 0 0 6px #1e293b, 0 25px 50px -12px rgba(0,0,0,0.3)' 
          }}
        >
          {/* Screen Gradient Background */}
          <div className="absolute inset-0 bg-gradient-to-b from-white via-white to-blue-50 z-0"></div>

          {/* Status bar */}
          <div className="w-full flex justify-between items-center px-4 pt-3 pb-1 z-30">
            <span className="text-[8px] font-bold text-slate-800">9:41</span>
            {/* Dynamic Island */}
            <div className="absolute top-2 left-1/2 -translate-x-1/2 w-[50px] h-[14px] bg-slate-900 rounded-full flex items-center justify-between px-1.5 z-30">
               <div className="w-1.5 h-1.5 bg-slate-700 rounded-full"></div>
               <div className="w-2 h-2 bg-[#0f172a] rounded-full"></div>
            </div>
            <div className="flex gap-1 items-center">
              <Wifi className="w-2.5 h-2.5 text-slate-800" strokeWidth={3} />
              <BatteryMedium className="w-3 h-3 text-slate-800" strokeWidth={2} />
            </div>
          </div>

          {/* Logo */}
          <div className="w-full flex justify-center items-center py-2 z-20">
             <div className="flex items-center gap-1.5">
               <Zap className="w-3.5 h-3.5 text-blue-600 fill-blue-600" />
               <span className="text-[13px] font-bold text-blue-600 tracking-tight">Pixaid</span>
             </div>
          </div>

          {/* Texts */}
          <div className="w-full text-center z-20 px-2 flex flex-col gap-0.5 mt-1 mb-4">
             <span className="text-[13px] font-bold text-emerald-600">Đạt chuẩn chất lượng</span>
             <span className="text-[11px] font-medium text-slate-500">Ảnh sắc nét, ánh sáng tốt</span>
          </div>

          {/* Avatar Container */}
          <div className="relative w-full flex flex-col items-center justify-center z-10 px-4 mb-4">
            {/* 3D Image Circle */}
            <div className="w-[100px] h-[100px] rounded-full bg-white shadow-[0_4px_20px_rgba(0,0,0,0.08)] flex items-center justify-center relative overflow-hidden border-[3px] border-emerald-400">
              <img 
                src="/avatar_3d_step3.jpg" 
                className="w-full h-full object-cover"
                alt="Avatar Step 3" 
              />
              {/* Scanning Line Effect */}
              <motion.div 
                key={`scan-${scene}`}
                initial={{ top: '0%', opacity: 0 }}
                animate={{ top: ['0%', '100%', '100%'], opacity: [0, 1, 0] }}
                transition={{ duration: 1.5, ease: "linear" }}
                className="absolute left-0 right-0 h-[2px] bg-emerald-300 shadow-[0_0_8px_rgba(52,211,153,1)] z-20"
              />
            </div>
          </div>

          {/* Clean UI Checks replacing the dark card */}
          <div className="w-[85%] flex flex-col gap-3.5 z-20">
            {/* Row 1 */}
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-slate-700 font-bold">Độ sắc nét</span>
                <span className="text-[9px] font-bold text-emerald-500">Tốt</span>
              </div>
              <div className="w-full h-1 bg-slate-200 rounded-full overflow-hidden">
                <motion.div 
                  key={`bar1-${scene}`}
                  initial={{ width: 0 }}
                  animate={{ width: '85%' }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  className="h-full bg-emerald-400 rounded-full"
                ></motion.div>
              </div>
            </div>

            {/* Row 2 */}
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-slate-700 font-bold">Ánh sáng</span>
                <span className="text-[9px] font-bold text-emerald-500">Tốt</span>
              </div>
              <div className="w-full h-1 bg-slate-200 rounded-full overflow-hidden">
                <motion.div 
                  key={`bar2-${scene}`}
                  initial={{ width: 0 }}
                  animate={{ width: '92%' }}
                  transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                  className="h-full bg-emerald-400 rounded-full"
                ></motion.div>
              </div>
            </div>

            {/* Row 3 */}
            <div className="flex items-center justify-between pt-1">
              <span className="text-[10px] text-slate-700 font-bold">Khuôn mặt</span>
              <motion.div 
                key={`row3-${scene}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
              >
                <span className="text-[9px] font-bold text-emerald-500 bg-emerald-50 px-2 py-0.5 rounded-full">1 Mặt</span>
              </motion.div>
            </div>
          </div>

          {/* Bottom UI */}
          <div className="absolute bottom-6 w-full px-6 flex items-center justify-between z-20">
            <div className="w-6 h-6 flex items-center justify-center">
               <ImageIcon className="w-4 h-4 text-blue-600" strokeWidth={2.5} />
            </div>
            {/* Big Shutter Button (Disabled state look) */}
            <div className="w-[48px] h-[48px] rounded-full border-[2px] border-slate-200 bg-white/50 flex items-center justify-center backdrop-blur-sm">
               <div className="w-[36px] h-[36px] rounded-full bg-slate-300 shadow-inner"></div>
            </div>
            <div className="w-6 h-6"></div> {/* Spacer for symmetry */}
          </div>

          {/* Home Indicator */}
          <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-[55px] h-[3px] bg-slate-800 rounded-full z-30"></div>
        </motion.div>
      </div>
    </div>
  );
}
