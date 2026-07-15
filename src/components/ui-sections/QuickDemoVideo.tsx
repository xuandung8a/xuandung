import { CheckCircle2, Cpu, Image as ImageIcon, UploadCloud, User, ScanLine, FileCheck2, Camera } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const steps = [
  { id: 1, name: 'Người', icon: User },
  { id: 2, name: 'Upload', icon: UploadCloud },
  { id: 3, name: 'AI', icon: Cpu },
  { id: 4, name: 'Ảnh', icon: ImageIcon },
  { id: 5, name: 'Done', icon: CheckCircle2 }
];

export function QuickDemoVideo() {
  const [activeStep, setActiveStep] = useState(1);

  useEffect(() => {
    // 15 seconds total / 5 steps = 3 seconds per step
    const interval = setInterval(() => {
      setActiveStep((prev) => (prev >= 5 ? 1 : prev + 1));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative overflow-hidden bg-white py-16 font-sans sm:py-24 border-b border-slate-100">
      <div className="relative z-10 mx-auto max-w-[1220px] px-5 sm:px-7 lg:px-8">
        
        {/* Tiêu đề */}
        <div className="text-center max-w-[700px] mx-auto mb-12 sm:mb-16">
          <h2 className="text-[32px] font-extrabold leading-[1.15] tracking-tight text-slate-900 sm:text-[40px]">
            Chỉ mất 15 giây để có ảnh chuẩn
          </h2>
          <p className="mt-4 text-[15px] font-medium leading-[1.7] text-slate-500 sm:text-[16px]">
            Hệ thống xử lý tự động hoàn toàn, giúp bạn biến bức ảnh chụp selfie bình thường thành ảnh thẻ đạt chuẩn ICAO quốc tế.
          </p>
        </div>

        {/* Video Player & Stepper */}
        <div className="flex flex-col items-center">
          
          {/* Animated "Video" Container */}
          <div className="relative w-full max-w-[800px] aspect-video rounded-[24px] bg-slate-900 shadow-[0_30px_60px_rgba(0,0,0,0.12)] overflow-hidden group border border-slate-200/20">
            
            {/* Browser/Window Control dots */}
            <div className="absolute top-4 left-4 flex gap-2 z-20">
              <div className="h-3 w-3 rounded-full bg-rose-500/80" />
              <div className="h-3 w-3 rounded-full bg-amber-500/80" />
              <div className="h-3 w-3 rounded-full bg-emerald-500/80" />
            </div>

            {/* Animation Scene */}
            <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-slate-800 to-slate-950 overflow-hidden">
              <AnimatePresence mode="wait">
                
                {/* Step 1: Người (User) */}
                {activeStep === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="flex flex-col items-center"
                  >
                    <div className="relative flex h-32 w-32 items-center justify-center rounded-full bg-slate-800 border-2 border-slate-700">
                      <User className="h-16 w-16 text-slate-300" strokeWidth={1.5} />
                      <motion.div 
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ repeat: Infinity, duration: 1.5 }}
                        className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full bg-blue-500 text-white shadow-lg"
                      >
                        <Camera className="h-4 w-4" />
                      </motion.div>
                    </div>
                    <p className="mt-6 text-lg font-bold text-slate-300 tracking-wide">
                      Chụp một bức ảnh Selfie
                    </p>
                  </motion.div>
                )}

                {/* Step 2: Upload */}
                {activeStep === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="flex flex-col items-center w-full max-w-md px-8"
                  >
                    <UploadCloud className="h-20 w-20 text-blue-400 mb-8 animate-bounce" strokeWidth={1.5} />
                    <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: "0%" }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 2.5, ease: "easeInOut" }}
                        className="h-full bg-blue-500 rounded-full"
                      />
                    </div>
                    <p className="mt-6 text-lg font-bold text-slate-300 tracking-wide">
                      Đang tải lên hệ thống...
                    </p>
                  </motion.div>
                )}

                {/* Step 3: AI Processing */}
                {activeStep === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, y: 20 }}
                    className="flex flex-col items-center"
                  >
                    <div className="relative h-40 w-32 bg-slate-800 rounded-xl overflow-hidden border border-slate-700 flex items-center justify-center">
                      <User className="h-16 w-16 text-slate-500 opacity-50" />
                      <motion.div 
                        initial={{ top: "-10%" }}
                        animate={{ top: "110%" }}
                        transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                        className="absolute left-0 right-0 h-1 bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.8)]"
                      />
                    </div>
                    <div className="mt-8 flex items-center gap-3 text-blue-400">
                      <Cpu className="h-6 w-6 animate-pulse" />
                      <p className="text-lg font-bold tracking-wide">
                        AI đang phân tích & xử lý...
                      </p>
                    </div>
                  </motion.div>
                )}

                {/* Step 4: Ảnh (Result Photo) */}
                {activeStep === 4 && (
                  <motion.div
                    key="step4"
                    initial={{ opacity: 0, rotateY: 90 }}
                    animate={{ opacity: 1, rotateY: 0 }}
                    exit={{ opacity: 0, scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                    className="flex flex-col items-center"
                  >
                    <div className="h-40 w-32 bg-blue-50 rounded-xl overflow-hidden border-4 border-white shadow-[0_0_30px_rgba(255,255,255,0.2)] flex flex-col items-center justify-end pb-4 relative">
                       {/* Mocking a person wearing a shirt against a blue background */}
                       <div className="absolute bottom-0 w-24 h-20 bg-slate-800 rounded-t-[40px]" />
                       <div className="absolute bottom-16 w-12 h-16 bg-rose-200 rounded-[20px]" />
                    </div>
                    <div className="mt-8 flex items-center gap-2 text-emerald-400">
                      <ScanLine className="h-5 w-5" />
                      <p className="text-lg font-bold tracking-wide">
                        Chuẩn ICAO 100%
                      </p>
                    </div>
                  </motion.div>
                )}

                {/* Step 5: Done */}
                {activeStep === 5 && (
                  <motion.div
                    key="step5"
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ type: "spring", stiffness: 200, damping: 15 }}
                    className="flex flex-col items-center"
                  >
                    <div className="flex h-24 w-24 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
                      <FileCheck2 className="h-12 w-12" strokeWidth={2.5} />
                    </div>
                    <p className="mt-6 text-2xl font-black text-white tracking-wide">
                      Hoàn Thành!
                    </p>
                    <p className="mt-2 text-sm font-medium text-slate-400">
                      File đã sẵn sàng để tải xuống.
                    </p>
                  </motion.div>
                )}

              </AnimatePresence>
            </div>
            
            {/* Timeline Progress Bar at bottom of video */}
            <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-slate-800 z-20">
              <motion.div 
                className="h-full bg-blue-500"
                initial={{ width: "0%" }}
                animate={{ width: `${(activeStep / 5) * 100}%` }}
                transition={{ duration: 0.3 }}
              />
            </div>
          </div>

          {/* Quy trình (Stepper) */}
          <div className="mt-12 sm:mt-16 w-full max-w-[800px]">
            <div className="relative flex justify-between items-center w-full">
              {/* Background Line */}
              <div className="absolute top-1/2 left-0 right-0 h-1.5 bg-slate-100 -translate-y-1/2 z-0 rounded-full" />
              {/* Active Line */}
              <div 
                className="absolute top-1/2 left-0 h-1.5 bg-blue-500 -translate-y-1/2 z-0 rounded-full transition-all duration-500 ease-out" 
                style={{ width: `${((activeStep - 1) / 4) * 100}%` }} 
              />

              {/* Steps */}
              {steps.map((step) => {
                const Icon = step.icon;
                const isActive = step.id === activeStep;
                const isPassed = step.id < activeStep;
                
                return (
                  <div key={step.id} className="relative z-10 flex flex-col items-center cursor-pointer" onClick={() => setActiveStep(step.id)}>
                    <motion.div 
                      animate={{
                        scale: isActive ? 1.15 : 1,
                        backgroundColor: isActive || isPassed ? '#3b82f6' : '#ffffff',
                        borderColor: isActive || isPassed ? '#3b82f6' : '#e2e8f0',
                        color: isActive || isPassed ? '#ffffff' : '#64748b'
                      }}
                      className={`flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full shadow-[0_4px_20px_rgba(0,0,0,0.06)] border-[3px] transition-colors duration-300`}
                    >
                      <Icon className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={isActive ? 2.5 : 2} />
                    </motion.div>
                    <span className={`mt-3 text-[12px] sm:text-[13px] font-extrabold tracking-wide uppercase transition-colors duration-300 ${isActive ? 'text-blue-600' : isPassed ? 'text-slate-800' : 'text-slate-400'}`}>
                      {step.name}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
