import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, X } from 'lucide-react';

export function FloatingContact() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-12 right-1 lg:bottom-16 lg:right-2 z-[100] flex flex-col items-end">
      {/* Popup Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ duration: 0.2 }}
            className="mb-4 bg-white rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.15)] p-2 w-[240px] relative origin-bottom-right"
          >
            {/* Caret pointing down */}
            <div className="absolute -bottom-2 right-6 w-5 h-5 bg-white rotate-45 shadow-[4px_4px_10px_rgba(0,0,0,0.05)] rounded-sm"></div>
            
            <div className="flex flex-col relative bg-white z-10 rounded-xl overflow-hidden">
               {/* Item 1: Gmail */}
               <a href="#" className="flex items-center gap-4 p-3 hover:bg-slate-50 transition-colors">
                 <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#29b6ce] to-[#127bb5] flex items-center justify-center text-white shadow-sm shrink-0">
                   <Mail className="w-[22px] h-[22px]" strokeWidth={2} />
                 </div>
                 <span className="text-[15px] text-slate-700 font-medium">Gmail</span>
               </a>
               
               {/* Item 2: Zalo Chat */}
               <a href="#" className="flex items-center gap-4 p-3 hover:bg-slate-50 transition-colors">
                 <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#29b6ce] to-[#127bb5] flex items-center justify-center text-white shadow-sm shrink-0">
                    <svg width="22" height="22" viewBox="2 2 28 26" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M16 3.5C9.5 3.5 4 7.5 4 13.5c0 3.2 1.6 6 4 7.8-.2 1.5-1.1 4-1.2 4.2-.1.3 0 .5.3.5.2 0 4.2-2 5.9-2.8 1 .2 2 .3 3 .3 6.5 0 12-4.5 12-10.5S22.5 3.5 16 3.5z" fill="#FFFFFF" />
                      <text x="16" y="17.5" fontFamily="Arial, Helvetica, sans-serif" fontSize="10" fontWeight="900" fill="#127bb5" textAnchor="middle" letterSpacing="-0.5">Zalo</text>
                    </svg>
                 </div>
                 <span className="text-[15px] text-slate-700 font-medium">Zalo Chat</span>
               </a>
               
               {/* Item 3: Messenger */}
               <a href="#" className="flex items-center gap-4 p-3 hover:bg-slate-50 transition-colors">
                 <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#29b6ce] to-[#127bb5] flex items-center justify-center text-white shadow-sm shrink-0">
                    <svg width="24" height="24" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M16 6.5C10.2 6.5 5.5 10.7 5.5 15.9c0 2.9 1.5 5.6 3.8 7.3v3.7l3.5-1.9c1 .3 2 .4 3.2.4 5.8 0 10.5-4.2 10.5-9.4S21.8 6.5 16 6.5zm1.1 12.5l-3-3.2-5.6 3.2 6.2-6.5 3 3.2 5.6-3.2-6.2 6.5z" fill="#FFFFFF"/>
                    </svg>
                 </div>
                 <span className="text-[15px] text-slate-700 font-medium">Messenger</span>
               </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Toggle Button Wrapper */}
      <div className="relative">
        {/* Sonar/Pulse Animation Rings */}
        {!isOpen && (
          <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center">
            <motion.div
              className="absolute inset-0 rounded-full bg-[#2dbeda]/30"
              animate={{
                scale: [1, 1.7],
                opacity: [0.8, 0]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeOut",
                delay: 0
              }}
            />
            <motion.div
              className="absolute inset-0 rounded-full bg-[#2dbeda]/30"
              animate={{
                scale: [1, 1.7],
                opacity: [0.8, 0]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeOut",
                delay: 1
              }}
            />
          </div>
        )}

        {/* Main Toggle Button */}
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsOpen(!isOpen)}
          className="relative z-10 flex flex-col items-center justify-center w-[48px] h-[48px] bg-gradient-to-br from-[#2dbeda] to-[#1588be] rounded-full shadow-[0_8px_25px_rgba(21,136,190,0.4)] transition-all duration-300 ring-[3px] ring-[#a4d5e2]/50"
        >
          <AnimatePresence mode="wait">
            {isOpen ? (
              <motion.div
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <X className="w-5 h-5 text-white" strokeWidth={2.5} />
              </motion.div>
            ) : (
              <motion.div
                key="menu"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col items-center justify-center -mt-0.5"
              >
                 {/* Forum/Messages Icon matching reference */}
                 <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] fill-white mb-[1px]">
                   <path d="M20 2H8c-1.1 0-2 .9-2 2v2h8c1.1 0 2 .9 2 2v8h4c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/>
                   <path d="M16 10H4c-1.1 0-2 .9-2 2v10l4-4h10c1.1 0 2-.9 2-2v-6c0-1.1-.9-2-2-2z"/>
                 </svg>
                 <span className="text-white text-[9px] font-black tracking-wide leading-none mt-0.5">Liên hệ</span>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>
      </div>
    </div>
  );
}
