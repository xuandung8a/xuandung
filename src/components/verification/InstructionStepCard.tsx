import { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, XCircle } from 'lucide-react';

interface InstructionStepCardProps {
  stepNumber: string;
  title: React.ReactNode;
  description: string;
  conditions?: { title: string; subtitle?: string; isNegative?: boolean; icon?: React.ReactNode }[];
  visualContent: React.ReactNode;
  isReversed?: boolean;
  disableOverflowHidden?: boolean;
  /** Dùng trong StepWizard: bỏ khoảng đệm dọc lớn và đường kẻ dưới. */
  compact?: boolean;
}

export function InstructionStepCard({
  stepNumber,
  title,
  description,
  conditions,
  visualContent,
  isReversed = false,
  disableOverflowHidden = false,
  compact = false
}: InstructionStepCardProps) {
  return (
    <div className={compact ? 'py-8 md:py-10 overflow-hidden relative' : 'py-10 md:py-16 border-b border-slate-100 last:border-0 overflow-hidden first:pt-0 md:first:pt-4 relative'}>
      <div className={`flex flex-col gap-10 lg:gap-16 ${isReversed ? 'md:flex-row-reverse' : 'md:flex-row'} items-center`}>
        
        {/* Text Content (45%) */}
        <div className="w-full md:w-[45%] flex flex-col items-start z-10">
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            className="inline-flex items-center gap-3 pl-1.5 pr-5 py-1.5 bg-[#f4f8ff] border border-blue-100 text-[#1d4ed8] rounded-full mb-6"
          >
            <div className="w-[32px] h-[32px] rounded-full bg-[#1d4ed8] text-white flex items-center justify-center text-[16px] font-black pl-[1px]">
              {parseInt(stepNumber)}
            </div>
            <span className="text-[14px] font-bold tracking-[0.05em]">BƯỚC {stepNumber}</span>
          </motion.div>
          
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ delay: 0.1 }}
            className="text-[32px] md:text-[36px] lg:text-[40px] font-bold text-slate-800 mb-4 tracking-tight leading-[1.15]"
          >
            {title}
          </motion.h3>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ delay: 0.2 }}
            className="text-[15px] md:text-[16px] text-slate-500 leading-relaxed mb-10 max-w-[95%]"
          >
            {description}
          </motion.p>

          {conditions && conditions.length > 0 && (
            <motion.ul 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{ delay: 0.3 }}
              className="space-y-6 w-full"
            >
              {conditions.map((cond, idx) => (
                <li key={idx} className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-full bg-blue-50/80 flex items-center justify-center shrink-0 text-blue-600">
                    {cond.icon ? (
                      cond.icon
                    ) : cond.isNegative ? (
                      <XCircle className="w-5 h-5" strokeWidth={2} />
                    ) : (
                      <CheckCircle2 className="w-5 h-5" strokeWidth={2} />
                    )}
                  </div>
                  <div className="flex flex-col pt-0.5">
                    <span className="text-[15px] font-semibold text-slate-800 leading-snug mb-1">
                      {cond.title}
                    </span>
                    {cond.subtitle && (
                      <span className="text-[14px] text-slate-500 leading-snug">
                        {cond.subtitle}
                      </span>
                    )}
                  </div>
                </li>
              ))}
            </motion.ul>
          )}
        </div>

        {/* Visual Content (55%) */}
        <div className="w-full md:w-[55%] flex justify-center items-center relative">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
            whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className={`w-full max-w-[500px] relative flex justify-center items-center ${disableOverflowHidden ? '' : 'rounded-2xl md:rounded-[32px] overflow-hidden'}`}
          >
            {visualContent}
          </motion.div>
        </div>

      </div>
    </div>
  );
}
