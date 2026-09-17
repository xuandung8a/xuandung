import { Check } from 'lucide-react';
import { motion } from 'framer-motion';

interface Step {
  id: number;
  label: string;
}

const steps: Step[] = [
  { id: 1, label: 'Chuẩn bị thiết bị' },
  { id: 2, label: 'Chụp chân dung' },
  { id: 3, label: 'Kiểm tra ảnh' },
  { id: 4, label: 'Xác thực' },
  { id: 5, label: 'Hoàn tất' }
];

export function VerificationStepper({ currentStep = 1 }: { currentStep?: number }) {
  return (
    <div className="w-full py-8 mb-4">
      {/* Mobile / Horizontal Scrollable Container */}
      <div className="flex items-center justify-between relative max-w-4xl mx-auto overflow-x-auto pb-6 scrollbar-hide md:overflow-visible">
        
        {/* Background line */}
        <div className="absolute top-[18px] left-[40px] right-[40px] h-[2px] bg-slate-200 -z-10 min-w-[500px]" />
        
        {/* Active Line */}
        <div 
          className="absolute top-[18px] left-[40px] h-[2px] bg-blue-600 -z-10 transition-all duration-500 ease-in-out min-w-[500px]"
          style={{ width: `calc(${((currentStep - 1) / (steps.length - 1)) * 100}% - 80px)` }}
        />

        {steps.map((step) => {
          const isCompleted = step.id < currentStep;
          const isActive = step.id === currentStep;
          const isPending = step.id > currentStep;

          return (
            <div key={step.id} className="flex flex-col items-center relative z-10 px-4 min-w-[100px] shrink-0">
              <motion.div 
                initial={false}
                animate={{
                  backgroundColor: isActive || isCompleted ? '#2563EB' : '#F1F5F9', // blue-600 vs slate-100
                  borderColor: isActive || isCompleted ? '#2563EB' : '#E2E8F0', // blue-600 vs slate-200
                  color: isActive || isCompleted ? '#FFFFFF' : '#64748B', // white vs slate-500
                  scale: isActive ? 1.15 : 1
                }}
                className={`w-9 h-9 rounded-full flex items-center justify-center border-2 text-[14px] font-semibold transition-colors duration-300 shadow-sm
                  ${isActive ? 'ring-4 ring-blue-100' : ''}
                `}
              >
                {isCompleted ? <Check className="w-5 h-5 text-white" strokeWidth={3} /> : step.id}
              </motion.div>
              
              <span className={`mt-3 text-[13px] font-medium text-center transition-colors duration-300
                ${isActive ? 'text-blue-700' : isCompleted ? 'text-slate-700' : 'text-slate-400'}
              `}>
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
