import { motion } from 'framer-motion';
import { ShieldCheck, Server, Trash2, Eye, UserCheck, AlertTriangle, FileText, Globe, Key, FileWarning, Undo2 } from 'lucide-react';
import { Link } from 'react-router-dom';

export function FacialDataPolicy() {
  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-12"
      >
        <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
          <ShieldCheck className="w-8 h-8" />
        </div>
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight mb-4 text-slate-900">Chính sách Bảo vệ Dữ liệu Cá nhân & Khuôn mặt</h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          PixaID cam kết bảo mật thông tin tuyệt đối và tuân thủ nghiêm ngặt <strong>Luật Bảo vệ Dữ liệu Cá nhân</strong> (có hiệu lực từ ngày 01/01/2026). Dưới đây là các minh bạch của chúng tôi về cách dữ liệu của bạn được xử lý.
        </p>
        <div className="mt-4 text-sm text-slate-500 font-medium">Cập nhật lần cuối: 15/08/2026</div>
      </motion.div>

      <div className="space-y-6 text-slate-700 leading-relaxed">
        
        {/* Mục 1: Thu thập & Bản chất dữ liệu */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white p-8 rounded-3xl border shadow-sm"
        >
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-100">
            <FileText className="w-6 h-6 text-primary" />
            <h2 className="text-2xl font-semibold text-slate-900">1. Dữ liệu Thu thập & Định danh</h2>
          </div>
          <div className="space-y-5">
            <div>
              <h3 className="font-semibold text-slate-900 mb-2">PixaID thu thập dữ liệu gì?</h3>
              <p>Chúng tôi chỉ thu thập <strong>hình ảnh gốc có chứa khuôn mặt</strong> do chính bạn chủ động tải lên nền tảng, cùng với các siêu dữ liệu cơ bản của file ảnh (kích thước, định dạng) để phục vụ cho quá trình xử lý.</p>
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 mb-2">Ảnh khuôn mặt có được xem là dữ liệu cá nhân không?</h3>
              <p><strong>Có.</strong> Theo Luật Bảo vệ Dữ liệu Cá nhân (hiệu lực từ 01/01/2026), hình ảnh khuôn mặt của bạn được phân loại là <strong>Dữ liệu cá nhân nhạy cảm</strong> (thuộc nhóm dữ liệu sinh trắc học). Do đó, PixaID áp dụng các tiêu chuẩn bảo mật mã hóa cao nhất (AES-256) đối với dữ liệu này ngay từ khi tải lên.</p>
            </div>
          </div>
        </motion.section>

        {/* Mục 2: Mục đích & Cơ sở pháp lý */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white p-8 rounded-3xl border shadow-sm"
        >
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-100">
            <Key className="w-6 h-6 text-primary" />
            <h2 className="text-2xl font-semibold text-slate-900">2. Mục đích & Cơ sở xử lý</h2>
          </div>
          <div className="space-y-5">
            <div>
              <h3 className="font-semibold text-slate-900 mb-2">Mục đích xử lý</h3>
              <p>Việc thu thập ảnh duy nhất chỉ nhằm một mục đích: <strong>thực hiện dịch vụ tạo, chỉnh sửa ảnh thẻ tự động và kiểm tra chuẩn ICAO</strong> theo đúng yêu cầu mà bạn đã đặt hàng. Ảnh của bạn KHÔNG bao giờ bị dùng cho quảng cáo, định danh chéo, hay huấn luyện các mô hình AI tạo sinh (Generative AI) của bên thứ ba.</p>
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 mb-2">Cơ sở pháp lý để xử lý</h3>
              <p>PixaID xử lý dữ liệu của bạn dựa trên <strong>Sự đồng ý rõ ràng (Opt-in Explicit Consent)</strong>. Sự đồng ý này được bạn xác nhận thông qua hành động "Tick chọn đồng ý" trước khi tiến hành tải ảnh lên hệ thống.</p>
            </div>
          </div>
        </motion.section>

        {/* Mục 3: Ai xử lý & Truy cập */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white p-8 rounded-3xl border shadow-sm"
        >
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-100">
            <UserCheck className="w-6 h-6 text-primary" />
            <h2 className="text-2xl font-semibold text-slate-900">3. Quá trình Xử lý & Phân quyền Truy cập</h2>
          </div>
          <div className="space-y-5">
            <div>
              <h3 className="font-semibold text-slate-900 mb-2">Có sử dụng AI hay không?</h3>
              <p><strong>Có.</strong> Hệ thống sử dụng các mô hình AI Computer Vision để tự động phát hiện khuôn mặt, tách nền, căn chỉnh tỷ lệ và ánh sáng. Quá trình này diễn ra hoàn toàn tự động bằng máy chủ trong tích tắc.</p>
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 mb-2">Có nhân viên PixaID xem ảnh hay không?</h3>
              <p>Trong 95% trường hợp, quy trình là 100% tự động hóa. Tuy nhiên, nếu hệ thống AI báo lỗi (do ảnh đầu vào tối, mờ), <strong>một chuyên viên kiểm duyệt chất lượng (QC) của PixaID</strong> có quyền được xem ảnh để xử lý thủ công giúp bạn.</p>
            </div>
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
              <h3 className="font-semibold text-slate-900 mb-1 flex items-center gap-2">Ai được quyền truy cập?</h3>
              <p className="text-sm">Chỉ có các hệ thống máy chủ tự động và các Chuyên viên QC được cấp quyền (ký cam kết bảo mật NDA nghiêm ngặt) mới được truy cập dữ liệu của bạn trong một môi trường cô lập, vô hiệu hóa hoàn toàn khả năng tải xuống (download) hoặc chụp ảnh màn hình.</p>
            </div>
          </div>
        </motion.section>

        {/* Mục 4: Bên thứ ba & Nước ngoài */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white p-8 rounded-3xl border shadow-sm"
        >
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-100">
            <Globe className="w-6 h-6 text-primary" />
            <h2 className="text-2xl font-semibold text-slate-900">4. Chia sẻ & Chuyển Dữ liệu</h2>
          </div>
          <div className="space-y-5">
            <div>
              <h3 className="font-semibold text-slate-900 mb-2">Có chia sẻ cho bên thứ ba hay không?</h3>
              <p><strong>Tuyệt đối Không.</strong> PixaID không bao giờ bán, trao đổi hoặc cho thuê hình ảnh/dữ liệu khuôn mặt của bạn cho bất kỳ đối tác thương mại, nhà quảng cáo hay bên thứ ba nào khác.</p>
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 mb-2">Có chuyển dữ liệu cho nhà cung cấp Cloud/API không?</h3>
              <p><strong>Có.</strong> Để hệ thống hoạt động, dữ liệu được lưu trữ tạm thời trên hạ tầng Cloud (VD: AWS/Google Cloud) và có thể đi qua các API xử lý ảnh. Mọi luồng dữ liệu đều được mã hóa TLS 1.3 và các nhà cung cấp này chỉ đóng vai trò "Bên xử lý dữ liệu" thay mặt PixaID, không có quyền sử dụng dữ liệu.</p>
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 mb-2">Có chuyển dữ liệu ra nước ngoài hay không?</h3>
              <p>Nếu Cloud Server hoặc AI API đặt tại nước ngoài (VD: Singapore, Mỹ), việc chuyển dữ liệu xuyên biên giới sẽ được thực hiện. PixaID cam kết các đối tác quốc tế này đều phải đáp ứng Tiêu chuẩn bảo vệ Dữ liệu toàn cầu (GDPR) và tương thích với Luật pháp Việt Nam, đồng thời có thỏa thuận pháp lý ràng buộc về việc xóa dữ liệu sau khi xử lý xong.</p>
            </div>
          </div>
        </motion.section>

        {/* Mục 5: Lưu trữ & Xóa */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white p-8 rounded-3xl border shadow-sm border-blue-100"
        >
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-100">
            <Trash2 className="w-6 h-6 text-blue-600" />
            <h2 className="text-2xl font-semibold text-slate-900">5. Thời gian Lưu trữ & Quyền của Bạn</h2>
          </div>
          <div className="space-y-5">
            <div>
              <h3 className="font-semibold text-slate-900 mb-2">Thời gian lưu trữ</h3>
              <ul className="list-disc list-inside space-y-2 ml-2">
                <li><strong>Ảnh gốc tải lên:</strong> Hệ thống tự động xóa vĩnh viễn sau <strong>24 giờ</strong>.</li>
                <li><strong>Ảnh thẻ thành phẩm:</strong> Lưu trữ trong <strong>7 ngày</strong> để bạn có thể tải về, sau đó hệ thống sẽ tự động xóa.</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-slate-900 mb-2 flex items-center gap-2"><Undo2 className="w-4 h-4" /> Cách rút lại sự đồng ý</h3>
              <p>Bạn có thể rút lại sự đồng ý xử lý dữ liệu bất cứ lúc nào bằng cách không tiếp tục sử dụng dịch vụ hoặc gửi email trực tiếp cho chúng tôi. Việc rút lại này không làm ảnh hưởng đến tính hợp pháp của việc xử lý dữ liệu đã diễn ra trước đó.</p>
            </div>
            <div className="bg-blue-50 p-4 rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-semibold text-blue-900 mb-1">Cách yêu cầu xóa dữ liệu ngay lập tức</h3>
                <p className="text-sm text-blue-800">Bạn không cần đợi đến hết 24h hoặc 7 ngày. Bạn có quyền yêu cầu xóa ngay toàn bộ dữ liệu khỏi hệ thống.</p>
              </div>
              <Link to="/lien-he" className="bg-white px-5 py-2 rounded-lg font-semibold text-blue-600 border border-blue-200 hover:bg-blue-100 hover:text-blue-700 transition-colors whitespace-nowrap shadow-sm">
                Gửi yêu cầu xóa
              </Link>
            </div>
          </div>
        </motion.section>

        {/* Mục 6: Xử lý sự cố */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="bg-white p-8 rounded-3xl border shadow-sm border-red-50"
        >
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-slate-100">
            <FileWarning className="w-6 h-6 text-red-500" />
            <h2 className="text-2xl font-semibold text-slate-900">6. Ứng phó Sự cố Dữ liệu (Data Breach)</h2>
          </div>
          <p className="mb-4">Trong trường hợp hy hữu xảy ra sự cố rò rỉ dữ liệu (bị tấn công mạng, xâm nhập trái phép), PixaID sẽ kích hoạt quy trình ứng phó thảm họa theo đúng quy định pháp luật:</p>
          <ul className="list-disc list-inside space-y-2 ml-2">
            <li><strong>Ngăn chặn:</strong> Lập tức ngắt kết nối các máy chủ bị ảnh hưởng để khoanh vùng sự cố.</li>
            <li><strong>Thông báo cho Khách hàng:</strong> Gửi thông báo đến email của bạn trong vòng tối đa 72 giờ kể từ khi phát hiện sự cố, nêu rõ rủi ro và các biện pháp bạn cần làm để tự bảo vệ.</li>
            <li><strong>Báo cáo Cơ quan chức năng:</strong> Thông báo ngay lập tức cho Cục An ninh mạng và phòng, chống tội phạm sử dụng công nghệ cao (A05) thuộc Bộ Công an để phối hợp điều tra theo đúng Luật Bảo vệ Dữ liệu Cá nhân.</li>
          </ul>
        </motion.section>

      </div>
    </div>
  );
}
