import { useState } from 'react';
import { motion } from 'framer-motion';
import { UploadCloud, FileImage, ShieldCheck, AlertCircle } from 'lucide-react';
import { Button } from '../components/ui/button';
import { useNavigate, Link } from 'react-router-dom';

export function Upload() {
  const navigate = useNavigate();
  const [consentGiven, setConsentGiven] = useState(false);
  const [showError, setShowError] = useState(false);

  const handleUploadClick = () => {
    if (!consentGiven) {
      setShowError(true);
      return;
    }
    navigate('/select-document');
  };

  return (
    <div className="container mx-auto px-4 pt-28 pb-12 max-w-5xl">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Tải ảnh của bạn lên</h1>
        <p className="text-muted-foreground text-lg">PixaID sẽ tự động xử lý phần còn lại để tạo ra bức ảnh thẻ hoàn hảo.</p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 flex flex-col">
          {/* Upload Dropzone */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className={`border-2 border-dashed rounded-3xl p-12 text-center bg-slate-50/50 transition-colors flex flex-col items-center justify-center min-h-[350px]
              ${consentGiven ? 'border-slate-300 hover:bg-sky-50/50 hover:border-primary/50 cursor-pointer' : 'border-slate-200 opacity-80 cursor-not-allowed'}
              ${showError && !consentGiven ? 'border-red-400 bg-red-50/30' : ''}
            `}
            onClick={handleUploadClick}
          >
            <div className={`w-20 h-20 rounded-full shadow-sm flex items-center justify-center mb-6 transition-colors ${consentGiven ? 'bg-white text-primary' : 'bg-slate-200 text-slate-400'}`}>
              <UploadCloud className="w-10 h-10" />
            </div>
            <h3 className="text-xl font-semibold mb-2">Kéo thả ảnh vào đây</h3>
            <p className="text-muted-foreground mb-8">hoặc click để chọn từ thiết bị</p>
            <Button size="lg" className="rounded-full px-8" variant={consentGiven ? "default" : "secondary"} onClick={(e) => { e.stopPropagation(); handleUploadClick(); }}>
              Chọn ảnh
            </Button>
            <p className="text-xs text-muted-foreground mt-6">Hỗ trợ JPG, PNG, HEIC. Tối đa 10MB.</p>
          </motion.div>

          {/* Consent Checkbox */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="mt-6 flex flex-col"
          >
            <label className="flex items-start gap-3 p-4 rounded-xl border bg-white shadow-sm cursor-pointer hover:bg-slate-50 transition-colors">
              <div className="mt-0.5">
                <input 
                  type="checkbox" 
                  className="w-5 h-5 rounded border-slate-300 text-primary focus:ring-primary"
                  checked={consentGiven}
                  onChange={(e) => {
                    setConsentGiven(e.target.checked);
                    if (e.target.checked) setShowError(false);
                  }}
                />
              </div>
              <div className="text-sm leading-relaxed text-slate-700">
                Tôi đồng ý để PixaID thu thập và xử lý ảnh của tôi nhằm cung cấp dịch vụ theo{' '}
                <Link to="/chinh-sach-du-lieu-ca-nhan" className="text-primary hover:underline font-medium" onClick={(e) => e.stopPropagation()}>
                  Chính sách dữ liệu cá nhân
                </Link>.
              </div>
            </label>
            
            {showError && !consentGiven && (
              <div className="flex items-center gap-2 mt-3 text-red-500 text-sm font-medium px-2">
                <AlertCircle className="w-4 h-4" />
                Vui lòng đồng ý với Chính sách dữ liệu cá nhân để tiếp tục.
              </div>
            )}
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
          
          <div className="bg-white p-6 rounded-2xl border border-green-100 shadow-sm relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
              <ShieldCheck className="w-24 h-24 text-green-600" />
            </div>
            <h3 className="font-semibold mb-4 flex items-center gap-2 relative z-10 text-green-700">
              <ShieldCheck className="w-5 h-5" />
              Cam kết bảo mật
            </h3>
            <div className="space-y-3 text-sm text-slate-600 relative z-10 leading-relaxed">
              <p>
                Ảnh của khách hàng được lưu trữ trong thời gian tối thiểu để hoàn thành đơn hàng.
              </p>
              <p className="font-medium text-slate-800">
                Ảnh gốc sẽ tự động xóa khỏi hệ thống sau 24h.
              </p>
              <p className="pt-2 mt-2 border-t border-slate-100 italic">
                "Ảnh của bạn là của bạn — PixaID không lưu trữ vĩnh viễn."
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
