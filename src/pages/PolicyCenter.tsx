import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const policies = [
  { path: '/dieu-khoan-su-dung', label: 'Điều khoản sử dụng' },
  { path: '/chinh-sach-bao-mat', label: 'Chính sách bảo mật thông tin' },
  { path: '/bao-ve-du-lieu', label: 'Quy định bảo vệ dữ liệu khuôn mặt' },
  { path: '/chinh-sach-hoan-tien', label: 'Chính sách hoàn tiền' },
  { path: '/chinh-sach-api', label: 'Chính sách đối tác & API' },
];

export function PolicyCenter() {
  const location = useLocation();
  const currentPath = location.pathname;
  const currentPolicy = policies.find(p => p.path === currentPath) || policies[0];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPath]);

  return (
    <div className="bg-gray-50 min-h-screen pt-24 pb-20 font-sans">
      <div className="max-w-[1200px] mx-auto px-6 lg:px-8">
        
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">Trung tâm Chính sách & Quy định</h1>
          <p className="text-lg text-gray-600 max-w-2xl">
            Tìm hiểu chi tiết về các cam kết, điều khoản và cách chúng tôi bảo vệ quyền lợi cũng như dữ liệu cá nhân của bạn tại PixaID.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Sidebar */}
          <div className="lg:w-1/4 flex-shrink-0">
            <div className="sticky top-28 bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden p-3">
              <nav className="flex flex-col space-y-1">
                {policies.map((policy) => {
                  const isActive = policy.path === currentPath;
                  return (
                    <Link
                      key={policy.path}
                      to={policy.path}
                      className={`px-4 py-3 rounded-xl text-[15px] font-medium transition-colors ${
                        isActive 
                          ? 'bg-blue-50 text-blue-700' 
                          : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                      }`}
                    >
                      {policy.label}
                    </Link>
                  );
                })}
              </nav>
            </div>
          </div>

          {/* Content Area */}
          <div className="lg:w-3/4">
            <div className="bg-white border border-gray-200 rounded-3xl p-8 lg:p-12 shadow-sm min-h-[600px]">
              <h2 className="text-3xl font-bold text-gray-900 mb-8 border-b border-gray-100 pb-6">{currentPolicy.label}</h2>
              
              <div className="prose prose-blue max-w-none text-gray-600 leading-relaxed space-y-6">
                {/* Dummy content that adapts based on the policy */}
                <p className="text-lg text-gray-800 font-medium">Cập nhật lần cuối: Tháng 8, 2026</p>
                
                <p>
                  Chào mừng bạn đến với tài liệu <strong>{currentPolicy.label}</strong> của PixaID. Việc đọc kỹ và hiểu rõ các chính sách này là vô cùng quan trọng trước khi bạn tiếp tục sử dụng dịch vụ của chúng tôi.
                </p>

                <h3 className="text-xl font-bold text-gray-900 mt-8 mb-4">1. Cam kết chung</h3>
                <p>
                  PixaID cam kết cung cấp một môi trường dịch vụ an toàn, minh bạch và tuân thủ các tiêu chuẩn pháp lý cao nhất về xử lý ảnh AI và dữ liệu người dùng. Chúng tôi liên tục cập nhật công nghệ để đảm bảo mọi quy trình đều bảo mật tuyệt đối.
                </p>

                <h3 className="text-xl font-bold text-gray-900 mt-8 mb-4">2. Quy định chuyên sâu</h3>
                <p>
                  {currentPath === '/bao-ve-du-lieu' ? (
                    'Đối với dữ liệu khuôn mặt và sinh trắc học, PixaID sử dụng chuẩn mã hóa AES-256 đầu cuối. Hệ thống AI tự động xóa bỏ mọi bản gốc sau 24 giờ xử lý và KHÔNG lưu trữ vĩnh viễn bất kỳ dữ liệu định danh nào của người dùng nếu không có sự đồng ý rõ ràng.'
                  ) : currentPath === '/chinh-sach-api' ? (
                    'Các đối tác sử dụng API của PixaID phải tuân thủ nghiêm ngặt giới hạn Rate Limit (100 req/s cho tài khoản Enterprise) và không được phép bán lại (resell) trực tiếp raw data do PixaID cung cấp mà không qua ứng dụng phái sinh.'
                  ) : currentPath === '/chinh-sach-hoan-tien' ? (
                    'Trong trường hợp ảnh thẻ do PixaID tạo ra không được các cơ quan chức năng (như Đại sứ quán, Cục Xuất nhập cảnh) chấp thuận do lỗi kỹ thuật của AI, chúng tôi cam kết hoàn tiền 100% chi phí xử lý.'
                  ) : (
                    'Mọi hành vi vi phạm các điều khoản đã nêu sẽ dẫn đến việc đình chỉ tài khoản tạm thời hoặc vĩnh viễn. Người dùng có trách nhiệm bảo mật thông tin đăng nhập và không chia sẻ cho bên thứ ba.'
                  )}
                </p>

                <h3 className="text-xl font-bold text-gray-900 mt-8 mb-4">3. Quyền lợi người dùng</h3>
                <p>
                  Bạn hoàn toàn có quyền yêu cầu trích xuất toàn bộ dữ liệu cá nhân, hoặc yêu cầu xóa sổ vĩnh viễn (Right to be Forgotten) tài khoản cùng mọi thông tin liên quan trên hệ thống của PixaID bất cứ lúc nào.
                </p>

                <div className="mt-12 bg-blue-50 border border-blue-100 rounded-2xl p-6">
                  <h4 className="font-bold text-blue-900 mb-2">Bạn cần hỗ trợ thêm về {currentPolicy.label}?</h4>
                  <p className="text-blue-800 text-sm mb-4">Đội ngũ pháp chế và hỗ trợ khách hàng của chúng tôi luôn sẵn sàng giải đáp.</p>
                  <Link to="/business" className="inline-flex items-center justify-center px-5 py-2.5 bg-white border border-gray-200 shadow-sm text-sm font-medium rounded-xl text-gray-700 hover:bg-gray-50 hover:text-blue-600 transition-all">
                    Liên hệ ngay
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
