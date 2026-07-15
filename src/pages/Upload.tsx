import { motion } from 'framer-motion';
import { UploadCloud, FileImage, ShieldCheck } from 'lucide-react';
import { Button } from '../components/ui/button';
import { useNavigate } from 'react-router-dom';

export function Upload() {
  const navigate = useNavigate();

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Tải ảnh của bạn lên</h1>
        <p className="text-muted-foreground text-lg">PixaID sẽ tự động xử lý phần còn lại để tạo ra bức ảnh thẻ hoàn hảo.</p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2">
          {/* Upload Dropzone */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className="border-2 border-dashed border-slate-300 rounded-3xl p-12 text-center bg-slate-50/50 hover:bg-sky-50/50 hover:border-primary/50 transition-colors cursor-pointer flex flex-col items-center justify-center min-h-[400px]"
            onClick={() => navigate('/select-document')}
          >
            <div className="w-20 h-20 bg-white rounded-full shadow-sm flex items-center justify-center mb-6">
              <UploadCloud className="w-10 h-10 text-primary" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Kéo thả ảnh vào đây</h3>
            <p className="text-muted-foreground mb-8">hoặc click để chọn từ thiết bị</p>
            <Button size="lg" className="rounded-full px-8">Chọn ảnh</Button>
            <p className="text-xs text-muted-foreground mt-6">Hỗ trợ JPG, PNG, HEIC. Tối đa 10MB.</p>
          </motion.div>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-6 rounded-2xl border shadow-sm">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <FileImage className="w-5 h-5 text-primary" />
              Hướng dẫn chụp ảnh
            </h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li>• Nhìn thẳng vào camera</li>
              <li>• Không đội mũ, không đeo kính râm</li>
              <li>• Tóc không che mắt và chân mày</li>
              <li>• Ánh sáng đều, không đổ bóng lên mặt</li>
              <li>• Nền trơn (nếu có thể) để AI xử lý tốt nhất</li>
            </ul>
          </div>
          
          <div className="bg-white p-6 rounded-2xl border shadow-sm">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-green-500" />
              Bảo mật tuyệt đối
            </h3>
            <p className="text-sm text-muted-foreground">
              Ảnh của bạn sẽ tự động bị xóa khỏi hệ thống sau 24h. Chúng tôi không sử dụng ảnh để huấn luyện AI.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
