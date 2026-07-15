import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Progress } from '../components/ui/progress';
import { ScanFace, Crop, Palette, Sparkles, CheckCircle2 } from 'lucide-react';

export function Processing() {
  const navigate = useNavigate();
  const [progress, setProgress] = useState(0);
  const [step, setStep] = useState(0);

  const steps = [
    { icon: <ScanFace className="w-6 h-6" />, label: "Phân tích khuôn mặt" },
    { icon: <Crop className="w-6 h-6" />, label: "Cắt ảnh & xóa nền" },
    { icon: <Palette className="w-6 h-6" />, label: "Cân bằng ánh sáng & màu sắc" },
    { icon: <Sparkles className="w-6 h-6" />, label: "Kiểm tra tiêu chuẩn" },
    { icon: <CheckCircle2 className="w-6 h-6 text-green-500" />, label: "Hoàn tất" }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((old) => {
        const newProgress = old + 2;
        if (newProgress >= 100) {
          clearInterval(timer);
          setTimeout(() => navigate('/result'), 500);
          return 100;
        }
        
        // Update steps based on progress
        if (newProgress > 80) setStep(4);
        else if (newProgress > 60) setStep(3);
        else if (newProgress > 40) setStep(2);
        else if (newProgress > 20) setStep(1);
        
        return newProgress;
      });
    }, 50);

    return () => clearInterval(timer);
  }, [navigate]);

  return (
    <div className="container mx-auto px-4 py-20 max-w-2xl text-center min-h-[60vh] flex flex-col justify-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-3xl p-10 shadow-xl border relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-sky-50 to-white pointer-events-none" />
        
        <div className="relative z-10">
          <div className="w-24 h-24 mx-auto bg-primary/10 text-primary rounded-full flex items-center justify-center mb-8 relative">
            {steps[step].icon}
            <div className="absolute inset-0 border-4 border-primary/20 border-t-primary rounded-full animate-spin"></div>
          </div>

          <h2 className="text-2xl font-bold mb-2">Đang xử lý bằng AI...</h2>
          <p className="text-muted-foreground mb-8 min-h-[24px]">
            {steps[step].label}
          </p>

          <Progress value={progress} className="h-2 mb-4" />
          <p className="text-sm font-medium text-primary">{progress}%</p>
        </div>
      </motion.div>
    </div>
  );
}
