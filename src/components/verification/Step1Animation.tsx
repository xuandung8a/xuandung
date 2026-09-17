import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Wifi, BatteryMedium, ImageIcon, Zap } from 'lucide-react';

export function Step1Animation() {
  const [scene, setScene] = useState(0);

  // Loop through 3 scenes: 0 -> 1 -> 2 -> 0
  useEffect(() => {
    const timer = setInterval(() => {
      setScene((prev) => (prev + 1) % 3);
    }, 4000); // 4 seconds per scene
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full py-6 md:py-10 bg-transparent flex items-center justify-center relative">
      
      {/* Responsive Scaling Wrapper */}
      <div className="scale-[1] md:scale-[1.05] origin-center">
        {/* Phone Mockup (Realistic Style) */}
        <motion.div 
          animate={{
            y: scene === 0 ? [20, 0] : 0,
          }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="w-[185px] h-[390px] bg-white rounded-[36px] relative overflow-hidden flex flex-col items-center z-10"
          style={{ 
            boxShadow: '0 0 0 2px #d1d5db, 0 0 0 6px #1e293b, 0 25px 50px -12px rgba(0,0,0,0.3)' 
          }}
        >
          {/* Screen Gradient Background */}
          <div className="absolute inset-0 bg-gradient-to-b from-white via-white to-blue-200/60 z-0"></div>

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
          <div className="w-full text-center z-20 px-2 flex flex-col gap-0.5 mb-1">
             <motion.span 
               key={`title-${scene}`}
               initial={{ opacity: 0, y: 3 }}
               animate={{ opacity: 1, y: 0 }}
               className="text-[12px] font-bold text-slate-900"
             >
               {scene === 0 ? 'Đưa mặt vào khung hình' : scene === 1 ? 'Khuôn mặt đã khớp' : 'Đang quét khuôn mặt...'}
             </motion.span>
             <motion.span 
               key={`sub-${scene}`}
               initial={{ opacity: 0, y: 3 }}
               animate={{ opacity: 1, y: 0 }}
               className="text-[10px] font-medium text-slate-500"
             >
               {scene === 0 ? 'Giữ điện thoại ngang tầm mắt' : scene === 1 ? 'Giữ vững tay' : 'Ánh sáng tốt, không nhúc nhích'}
             </motion.span>
          </div>

          {/* Viewfinder area */}
          <div className="relative mt-2 w-[140px] h-[190px] flex items-center justify-center z-10">
            {/* 4 Corners */}
            <div className="absolute top-0 left-0 w-4 h-4 border-t-[2.5px] border-l-[2.5px] border-blue-600 rounded-tl-lg z-20"></div>
            <div className="absolute top-0 right-0 w-4 h-4 border-t-[2.5px] border-r-[2.5px] border-blue-600 rounded-tr-lg z-20"></div>
            <div className="absolute bottom-0 left-0 w-4 h-4 border-b-[2.5px] border-l-[2.5px] border-blue-600 rounded-bl-lg z-20"></div>
            <div className="absolute bottom-0 right-0 w-4 h-4 border-b-[2.5px] border-r-[2.5px] border-blue-600 rounded-br-lg z-20"></div>

            {/* Oval Face Frame */}
            <motion.div 
              animate={{
                borderColor: scene === 0 ? '#bfdbfe' : scene === 1 ? '#60a5fa' : '#34d399', // blue-200 -> blue-400 -> emerald-400
              }}
              transition={{ duration: 0.5 }}
              className="w-[115px] h-[160px] border-[1px] border-solid rounded-[60px] relative overflow-hidden bg-white/50"
            >
              {/* Person Image */}
              <motion.img 
                src="/ekyc_avatar_woman_v2.jpg" 
                alt="Face" 
                initial={false}
                animate={{
                  scale: scene === 0 ? 0.9 : 1.15,
                  y: scene === 0 ? 15 : 0,
                  opacity: 1,
                  filter: scene === 2 ? 'brightness(1.05)' : 'brightness(1)'
                }}
                transition={{ duration: 1.2, type: "spring", bounce: 0.2 }}
                className="absolute w-[130%] h-[140%] max-w-none left-[-15%] top-[-20%] object-cover object-top"
              />

              {/* Wireframe (Scene 1 & 2) */}
              <AnimatePresence>
                {scene > 0 && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="absolute inset-0 z-20"
                  >
                    <svg className="w-full h-full opacity-50" viewBox="0 0 100 150">
                      <polygon points="25,35 75,35 90,70 50,95 10,70" fill="none" stroke={scene === 2 ? "#34d399" : "#60A5FA"} strokeWidth="0.75" />
                      <line x1="25" y1="35" x2="50" y2="95" stroke={scene === 2 ? "#34d399" : "#60A5FA"} strokeWidth="0.75" />
                      <line x1="75" y1="35" x2="50" y2="95" stroke={scene === 2 ? "#34d399" : "#60A5FA"} strokeWidth="0.75" />
                    </svg>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Scanning line (Scene 2) */}
              <AnimatePresence>
                {scene === 2 && (
                  <motion.div
                    initial={{ top: '0%', opacity: 0 }}
                    animate={{ top: ['0%', '100%', '0%'], opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ 
                      top: { duration: 2, repeat: Infinity, ease: "linear" },
                      opacity: { duration: 0.3 }
                    }}
                    className="absolute left-0 right-0 h-[2px] bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,1)] z-30"
                  />
                )}
              </AnimatePresence>
            </motion.div>
          </div>

          {/* Bottom UI */}
          <div className="absolute bottom-6 w-full px-6 flex items-center justify-between z-20">
            <div className="w-6 h-6 flex items-center justify-center">
               <ImageIcon className="w-4 h-4 text-blue-600" strokeWidth={2.5} />
            </div>
            
            {/* Big Shutter Button */}
            <div className="w-[48px] h-[48px] rounded-full border-[2px] border-blue-200 bg-blue-50/50 flex items-center justify-center backdrop-blur-sm">
               <div className="w-[36px] h-[36px] rounded-full bg-blue-600 shadow-md transition-transform active:scale-95"></div>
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
