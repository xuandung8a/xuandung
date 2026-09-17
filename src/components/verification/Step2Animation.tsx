import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Wifi, BatteryMedium, ImageIcon, Zap, CheckCircle2, XCircle } from 'lucide-react';

export function Step2Animation() {
  const [scene, setScene] = useState(0);

  // Loop through 2 scenes: 0 (Good) -> 1 (Bad)
  useEffect(() => {
    const timer = setInterval(() => {
      setScene((prev) => (prev === 0 ? 1 : 0));
    }, 3500); // 3.5 seconds per scene
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full py-6 md:py-10 bg-transparent flex items-center justify-center relative">
      
      {/* Responsive Scaling Wrapper */}
      <div className="scale-[1] md:scale-[1.05] origin-center">
        {/* Phone Mockup (Realistic Style) */}
        <motion.div 
          animate={{
            y: scene === 0 ? [10, 0] : 0,
          }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-[185px] h-[390px] bg-white rounded-[36px] relative overflow-hidden flex flex-col items-center z-10"
          style={{ 
            boxShadow: '0 0 0 2px #d1d5db, 0 0 0 6px #1e293b, 0 25px 50px -12px rgba(0,0,0,0.3)' 
          }}
        >
          {/* Screen Gradient Background */}
          <div className="absolute inset-0 bg-gradient-to-b from-white via-white to-slate-50 z-0"></div>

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
          <div className="w-full flex justify-center items-center py-3 z-20">
             <div className="flex items-center gap-1.5">
               <Zap className="w-3.5 h-3.5 text-blue-600 fill-blue-600" />
               <span className="text-[13px] font-bold text-blue-600 tracking-tight">Pixaid</span>
             </div>
          </div>

          {/* Texts */}
          <div className="w-full text-center z-20 px-2 flex flex-col gap-0.5 mt-2 mb-6">
             <motion.span 
               key={`title-${scene}`}
               initial={{ opacity: 0, y: 3 }}
               animate={{ opacity: 1, y: 0 }}
               className={`text-[13px] font-bold ${scene === 0 ? 'text-emerald-600' : 'text-red-500'}`}
             >
               {scene === 0 ? 'Tư thế chuẩn' : 'Sai tư thế'}
             </motion.span>
             <motion.span 
               key={`sub-${scene}`}
               initial={{ opacity: 0, y: 3 }}
               animate={{ opacity: 1, y: 0 }}
               className="text-[11px] font-medium text-slate-500"
             >
               {scene === 0 ? 'Nhìn thẳng vào camera' : 'Không nghiêng đầu'}
             </motion.span>
          </div>

          {/* Avatar Container */}
          <div className="relative w-full flex flex-col items-center justify-center z-10 px-4">
            
            <AnimatePresence mode="wait">
              <motion.div
                key={`avatar-${scene}`}
                initial={{ opacity: 0, scale: 0.8, rotate: scene === 1 ? 0 : 10 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ type: "spring", bounce: 0.3, duration: 0.6 }}
                className="flex flex-col items-center gap-3"
              >
                {/* 3D Image Circle */}
                <div 
                  className="w-[110px] h-[110px] rounded-full bg-white shadow-lg flex items-center justify-center relative overflow-hidden"
                  style={{
                    border: `4px solid ${scene === 0 ? '#10b981' : '#ef4444'}`
                  }}
                >
                  <img 
                    src="/avatar_3d.jpg" 
                    className={`w-full h-full object-cover ${scene === 1 ? 'scale-[1.15] rotate-[15deg] translate-x-2 translate-y-1' : ''}`}
                    alt="Avatar" 
                  />
                  
                  {/* Overlay flash effect */}
                  <motion.div 
                    initial={{ opacity: 0.5 }}
                    animate={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="absolute inset-0 bg-white"
                  />
                </div>

                {/* Status Indicator inside phone */}
                <div className={`flex items-center gap-1 px-3 py-1 rounded-full ${scene === 0 ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-500'}`}>
                   {scene === 0 ? (
                     <CheckCircle2 className="w-3.5 h-3.5" />
                   ) : (
                     <XCircle className="w-3.5 h-3.5" />
                   )}
                   <span className="text-[11px] font-bold">
                     {scene === 0 ? 'Tuyệt vời' : 'Lỗi nghiêng đầu'}
                   </span>
                </div>
              </motion.div>
            </AnimatePresence>
            
          </div>

          {/* Bottom UI */}
          <div className="absolute bottom-6 w-full px-6 flex items-center justify-between z-20">
            <div className="w-6 h-6 flex items-center justify-center">
               <ImageIcon className="w-4 h-4 text-slate-300" strokeWidth={2.5} />
            </div>
            
            {/* Big Shutter Button (Disabled state look) */}
            <div className="w-[48px] h-[48px] rounded-full border-[2px] border-slate-200 bg-white/50 flex items-center justify-center backdrop-blur-sm">
               <div className={`w-[36px] h-[36px] rounded-full shadow-inner transition-colors duration-500 ${scene === 0 ? 'bg-blue-600' : 'bg-slate-300'}`}></div>
            </div>

            <div className="w-6 h-6"></div> {/* Spacer for symmetry */}
          </div>

          {/* Home Indicator */}
          <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-[55px] h-[3px] bg-slate-800 rounded-full z-30"></div>
        </motion.div>
      </div> {/* End scaling wrapper */}
    </div>
  );
}
