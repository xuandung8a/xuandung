import { motion } from 'motion/react';
import { Camera, Clock, Ban, DollarSign, RefreshCcw, Hand, Zap, Smartphone, Sparkles, CheckCircle2, ShieldCheck, Globe2, CarFront } from 'lucide-react';

export function WhyPixaID() {
  const studioFeatures = [
    { text: "Travel to studio", icon: CarFront },
    { text: "Book appointment", icon: Clock },
    { text: "Wait in line", icon: Hand },
    { text: "Expensive", icon: DollarSign },
    { text: "Manual editing", icon: RefreshCcw },
    { text: "Rejection risk", icon: Ban }
  ];

  const pixaFeatures = [
    { text: "30 seconds", icon: Zap },
    { text: "100% Online", icon: Smartphone },
    { text: "AI Enhancement", icon: Sparkles },
    { text: "Automatic", icon: Zap },
    { text: "Accepted worldwide", icon: Globe2 },
    { text: "Professional quality", icon: ShieldCheck }
  ];

  return (
    <section className="py-24 bg-white/40 backdrop-blur-3xl relative overflow-hidden z-10 border-b border-white/50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-black tracking-tight text-foreground mb-6">
            Why choose PixaID?
          </h2>
          <p className="text-[17px] text-gray-500 font-medium">
            Skip the studio, the waiting, and the high costs. Get your official ID photo right from your phone in seconds.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 relative max-w-5xl mx-auto">
          
          {/* VS Badge */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 hidden md:flex w-16 h-16 rounded-full glass border border-white/60 shadow-[0_8px_32px_rgba(0,0,0,0.08)] items-center justify-center">
            <span className="text-[15px] font-black text-slate-400">VS</span>
          </div>

          {/* Traditional Studio Card */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl p-8 lg:p-12 border border-slate-200/60 bg-white/40 backdrop-blur-md shadow-[0_8px_30px_rgb(0,0,0,0.04)] opacity-80 grayscale-[50%]"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center">
                <Camera className="w-6 h-6 text-gray-500" />
              </div>
              <h3 className="text-2xl font-bold text-gray-600">Traditional Studio</h3>
            </div>
            
            <ul className="space-y-6">
              {studioFeatures.map((feat, idx) => (
                <li key={idx} className="flex items-center gap-4 text-gray-500 font-medium">
                  <feat.icon className="w-5 h-5 text-gray-400" />
                  {feat.text}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* PixaID Card */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-card rounded-3xl p-8 lg:p-12 border-blue-200/50 shadow-[0_24px_80px_rgba(41,98,255,0.12)] relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[60px] pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-secondary/5 rounded-full blur-[50px] pointer-events-none"></div>
            
            <div className="flex items-center gap-4 mb-8 relative z-10">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center shadow-[0_8px_16px_rgba(41,98,255,0.25)]">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-2xl font-black text-foreground">PixaID AI</h3>
            </div>
            
            <ul className="space-y-6 relative z-10">
              {pixaFeatures.map((feat, idx) => (
                <li key={idx} className="flex items-center gap-4 text-foreground font-bold">
                  <div className="w-6 h-6 rounded-full bg-success/10 flex items-center justify-center">
                    <CheckCircle2 className="w-4 h-4 text-success" />
                  </div>
                  {feat.text}
                </li>
              ))}
            </ul>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

// Need to import CarFront which was missing above. Wait, I'll add it in the imports.