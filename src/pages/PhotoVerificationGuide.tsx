import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Smartphone, ArrowRight, CheckCircle2, XCircle, User, ScanFace, Settings, Image as ImageIcon, ArrowRight as ArrowRightIcon, Camera, Sun, Ban, AlignCenter, Aperture, Contrast, Check, ShieldCheck } from 'lucide-react';
import { PhotoTips } from '../components/verification/PhotoTips';
import { ExpertSection, GuaranteeSection, ShippingSection } from '../components/verification/GuideSections';
import { Step1Animation } from '../components/verification/Step1Animation';
import { Step2Animation } from '../components/verification/Step2Animation';
import { Step3Animation } from '../components/verification/Step3Animation';
import { PrivacyBanner } from '../components/verification/PrivacyBanner';
import { ProfessionalFaceVerification } from '../components/verification/ProfessionalFaceVerification';

export function PhotoVerificationGuide() {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.title = "Hướng dẫn chụp ảnh thẻ và xác thực khuôn mặt | PixaID";
    
    // Update meta description
    let metaDescription = document.querySelector('meta[name="description"]');
    if (!metaDescription) {
      metaDescription = document.createElement('meta');
      metaDescription.setAttribute('name', 'description');
      document.head.appendChild(metaDescription);
    }
    metaDescription.setAttribute('content', 'Hướng dẫn chụp ảnh chân dung đúng cách, xác thực khuôn mặt và chuẩn bị ảnh hồ sơ rõ nét, đúng yêu cầu cùng PixaID.');
  }, []);

  return (
    <div className="bg-[#F8FAFC] min-h-screen pt-24 pb-20 font-sans text-[#0f172a]">
      
      {/* 1. BREADCRUMB */}
      <div className="max-w-[1200px] mx-auto px-5 lg:px-8 mb-8 md:mb-12 mt-4 md:mt-8 flex justify-center max-md:hidden">
        <nav className="flex items-center text-[15px] text-slate-500 font-medium">
          <Link to="/" className="hover:text-blue-600 transition-colors">Trang chủ</Link>
          <ChevronRight className="w-4 h-4 mx-3 text-slate-400" strokeWidth={1.5} />
          <Link to="/cach-tao-anh" className="hover:text-blue-600 transition-colors">Hướng dẫn tạo ảnh thẻ</Link>
          <ChevronRight className="w-4 h-4 mx-3 text-slate-400" strokeWidth={1.5} />
          <span className="text-slate-800">Hướng dẫn xác thực khuôn mặt</span>
        </nav>
      </div>



      {/* 3. INSTRUCTION CARD */}
      <div className="max-w-[1000px] mx-auto px-5 lg:px-8 mt-10 md:mt-16 mb-24">
        <div className="flex flex-col md:flex-row gap-12 md:gap-16 items-center md:items-start justify-between relative">
          
          {/* LEFT COLUMN: Professional Face Verification Viewfinder */}
          <div className="flex-1 w-full max-w-[440px] flex flex-col md:sticky md:top-32">
            <ProfessionalFaceVerification />
          </div>

          {/* RIGHT COLUMN: 5 Steps */}
          <div className="flex-[1.3] w-full max-w-[500px]">
            <div className="bg-white rounded-[32px] p-7 md:p-9 flex flex-col gap-6 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.08)] border border-slate-100/80">
              <h3 className="text-[20px] font-bold text-slate-900 mb-2 tracking-tight">Các bước xác thực</h3>
              
              <div className="space-y-6 relative ml-1">
                {/* Connecting line */}
                <div className="absolute left-[19px] top-4 bottom-4 w-[2px] bg-slate-100 rounded-full"></div>

                {/* Step 1 */}
                <div className="flex items-start gap-5 relative">
                  <div className="w-[40px] h-[40px] rounded-full bg-white border-2 border-slate-200 flex items-center justify-center shrink-0 z-10 shadow-sm">
                    <span className="text-slate-600 font-bold text-[14px]">1</span>
                  </div>
                  <div className="flex flex-col justify-center pt-1.5">
                    <h4 className="text-[15px] font-semibold text-slate-900 leading-tight">Chuẩn bị thiết bị</h4>
                    <p className="text-[13.5px] text-slate-500 mt-1 leading-[1.5]">Sử dụng điện thoại hoặc máy ảnh có chất lượng tốt, ánh sáng đầy đủ.</p>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="flex items-start gap-5 relative">
                  <div className="w-[40px] h-[40px] rounded-full bg-white border-2 border-slate-200 flex items-center justify-center shrink-0 z-10 shadow-sm">
                    <span className="text-slate-600 font-bold text-[14px]">2</span>
                  </div>
                  <div className="flex flex-col justify-center pt-1.5">
                    <h4 className="text-[15px] font-semibold text-slate-900 leading-tight">Chụp chân dung</h4>
                    <p className="text-[13.5px] text-slate-500 mt-1 leading-[1.5]">Đặt khuôn mặt ở vị trí trung tâm, nhìn thẳng, không đeo kính, đội mũ.</p>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="flex items-start gap-5 relative">
                  <div className="w-[40px] h-[40px] rounded-full bg-white border-2 border-slate-200 flex items-center justify-center shrink-0 z-10 shadow-sm">
                    <span className="text-slate-600 font-bold text-[14px]">3</span>
                  </div>
                  <div className="flex flex-col justify-center pt-1.5">
                    <h4 className="text-[15px] font-semibold text-slate-900 leading-tight">Kiểm tra ảnh</h4>
                    <p className="text-[13.5px] text-slate-500 mt-1 leading-[1.5]">Hệ thống AI sẽ tự động kiểm tra chất lượng ảnh và nhận diện khuôn mặt.</p>
                  </div>
                </div>

                {/* Step 4 */}
                <div className="flex items-start gap-5 relative">
                  <div className="w-[40px] h-[40px] rounded-full bg-white border-2 border-slate-200 flex items-center justify-center shrink-0 z-10 shadow-sm">
                    <span className="text-slate-600 font-bold text-[14px]">4</span>
                  </div>
                  <div className="flex flex-col justify-center pt-1.5">
                    <h4 className="text-[15px] font-semibold text-slate-900 leading-tight">Xác thực</h4>
                    <p className="text-[13.5px] text-slate-500 mt-1 leading-[1.5]">Ảnh của bạn sẽ được đối chiếu với các tiêu chuẩn quốc tế và quy định.</p>
                  </div>
                </div>

                {/* Step 5 */}
                <div className="flex items-start gap-5 relative">
                  <div className="w-[40px] h-[40px] rounded-full bg-white border-2 border-slate-200 flex items-center justify-center shrink-0 z-10 shadow-sm">
                    <span className="text-slate-600 font-bold text-[14px]">5</span>
                  </div>
                  <div className="flex flex-col justify-center pt-1.5">
                    <h4 className="text-[15px] font-semibold text-slate-900 leading-tight">Hoàn tất</h4>
                    <p className="text-[13.5px] text-slate-500 mt-1 leading-[1.5]">Sau khi xác thực thành công, bạn sẽ nhận được ảnh thẻ đạt chuẩn.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

        {/* BEGIN DETAILS SECTION */}
      <div className="max-w-[1200px] mx-auto px-5 lg:px-8">
        <div className="bg-white rounded-[24px] md:rounded-[40px] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-100 px-5 md:px-12 py-8 md:py-12 mb-16 overflow-hidden">


          {/* 5. CÁCH CHỤP ẢNH */}
          {/* Hai mục có nền be: "Cách chụp ảnh" và "Bảo đảm"; các mục còn lại nền trắng */}
          <div className="-mx-5 -mt-8 bg-[#F8F3EA] px-5 pb-14 pt-14 md:-mx-12 md:-mt-12 md:px-12 md:pb-16 md:pt-16">
            <PhotoTips />
          </div>

          <div className="py-20">
            <ExpertSection />
          </div>

          <div className="-mx-5 bg-[#F8F3EA] px-5 py-14 md:-mx-12 md:px-12 md:py-16">
            <GuaranteeSection />
          </div>

          <div className="pt-20">
            <ShippingSection />
          </div>
        </div>
      </div>

      {/* Global Style for Keyframes */}
      <style>{`
        @keyframes scan {
          0% { top: 80px; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { top: 220px; opacity: 0; }
        }
      `}</style>

    </div>
  );
}
