import { motion } from 'framer-motion';
import { CheckCircle2, AlertCircle, Settings, Download, Printer } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { Link } from 'react-router-dom';

export function Result() {
  const checks = [
    { label: "Vị trí khuôn mặt", score: 100, pass: true },
    { label: "Độ nghiêng đầu", score: 99, pass: true },
    { label: "Ánh sáng", score: 95, pass: true },
    { label: "Nền trắng", score: 100, pass: true },
    { label: "Độ sắc nét", score: 96, pass: true },
  ];

  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      <div className="flex flex-col md:flex-row gap-8 items-start">
        
        {/* Preview Column */}
        <div className="w-full md:w-1/2 space-y-6">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white p-8 rounded-3xl border shadow-sm flex items-center justify-center relative overflow-hidden"
          >
            <div className="w-48 aspect-[3/4] bg-sky-50 border-4 border-white shadow-xl flex items-center justify-center relative z-10 rounded-lg">
              <span className="text-primary font-medium">Ảnh kết quả</span>
            </div>
            {/* Background grid */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:16px_16px]"></div>
          </motion.div>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button className="flex-1 rounded-full h-12" asChild>
              <Link to="/export"><Download className="w-4 h-4 mr-2" /> Tải File HD</Link>
            </Button>
            <Button variant="secondary" className="flex-1 rounded-full h-12">
              <Printer className="w-4 h-4 mr-2" /> Đặt In Ngay
            </Button>
          </div>
          
          <Button variant="outline" className="w-full rounded-full h-12" asChild>
            <Link to="/edit"><Settings className="w-4 h-4 mr-2" /> Tùy chỉnh (Nền, Trang phục)</Link>
          </Button>
        </div>

        {/* Score Column */}
        <div className="w-full md:w-1/2">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="border-green-100 shadow-md">
              <CardContent className="p-8">
                <div className="flex items-center justify-between mb-8 pb-6 border-b">
                  <div>
                    <h2 className="text-2xl font-bold mb-1">Kết quả kiểm tra</h2>
                    <p className="text-muted-foreground text-sm">Visa Châu Âu (Schengen)</p>
                  </div>
                  <div className="text-right">
                    <div className="text-4xl font-black text-green-500">98%</div>
                    <div className="text-xs font-bold text-green-600 bg-green-100 px-2 py-1 rounded-full inline-block mt-1 uppercase tracking-wider">Đạt chuẩn</div>
                  </div>
                </div>

                <div className="space-y-5">
                  {checks.map((check, idx) => (
                    <div key={idx} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        {check.pass ? (
                          <CheckCircle2 className="w-5 h-5 text-green-500" />
                        ) : (
                          <AlertCircle className="w-5 h-5 text-orange-500" />
                        )}
                        <span className="font-medium text-foreground">{check.label}</span>
                      </div>
                      <span className="text-muted-foreground font-semibold">{check.score}%</span>
                    </div>
                  ))}
                </div>

                <div className="mt-8 pt-6 border-t">
                  <p className="text-sm text-muted-foreground flex items-start gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                    Bức ảnh này đáp ứng đầy đủ các tiêu chuẩn kỹ thuật. Bạn có thể yên tâm sử dụng cho hồ sơ của mình.
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

      </div>
    </div>
  );
}
