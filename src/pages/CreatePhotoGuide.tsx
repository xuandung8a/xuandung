import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ExplainerVideo } from '../components/ui-sections/ExplainerVideo';
import { 
  ChevronRight, 
  Upload, 
  Crop, 
  CheckCircle2, 
  Download, 
  XCircle,
  Wand2,
  Image as ImageIcon,
  ScanFace,
  Layout,
  Maximize,
  Sparkles,
  ChevronDown,
  Globe,
  Bell,
  Search,
  Camera,
  Clock,
  FileText,
  User,
  ArrowRight
} from 'lucide-react';

export function CreatePhotoGuide() {

  return (
    <main className="flex-1 w-full flex flex-col bg-white overflow-x-hidden">
      <section className="relative pt-24 max-md:pt-20 pb-12 max-md:pb-6 lg:pt-32 lg:pb-14 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-50/50 via-white to-white overflow-hidden">
        
        {/* Background decorative elements */}
        <div className="absolute top-[10%] left-[-10%] w-[500px] h-[500px] bg-blue-100/40 rounded-full blur-[100px] -z-10 pointer-events-none hidden xl:block"></div>
        <div className="absolute top-[20%] right-[-10%] w-[600px] h-[600px] bg-indigo-50/50 rounded-full blur-[120px] -z-10 pointer-events-none hidden xl:block"></div>
        <div className="absolute top-[5%] left-[-5%] w-[200px] h-[300px] -z-10 opacity-[0.25] hidden xl:block" style={{ backgroundImage: 'radial-gradient(#94a3b8 1.5px, transparent 1.5px)', backgroundSize: '24px 24px' }}></div>
        <div className="absolute top-[15%] right-[-5%] w-[200px] h-[200px] -z-10 opacity-[0.25] hidden xl:block" style={{ backgroundImage: 'radial-gradient(#94a3b8 1.5px, transparent 1.5px)', backgroundSize: '24px 24px' }}></div>

        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center py-8 max-md:py-2 lg:py-0">
          
          {/* Hero Content */}
          <div className="flex flex-col items-center justify-center max-w-[1200px] w-full mx-auto text-center mb-12 max-md:mb-6 lg:mb-16">
            <h1 className="text-[44px] max-md:text-[27px] sm:text-[56px] max-md:sm:text-[27px] lg:text-[72px] max-md:whitespace-nowrap font-medium text-[#0F172A] leading-[1.1] tracking-tight">
              Cách tạo ảnh thẻ online <br /> trên <span className="text-blue-600 font-semibold relative inline-block">
                ứng dụng
              </span>
            </h1>
            
            <div className="w-20 h-1 bg-yellow-400 max-md:bg-[#1646E8] my-8 max-md:my-4"></div>
            
            <p className="text-[18px] sm:text-[22px] max-md:text-[16px] max-md:leading-[1.55] text-[#334155] leading-[1.6] mb-10 max-md:mb-5 max-w-[800px]">
              <span className="max-md:hidden">Bạn hãy xem video ở dưới để xem được cách tạo ảnh thẻ trực tuyến nhanh chóng. Pixaid tự động xử lý khuôn mặt, nền ảnh và kích thước đúng tiêu chuẩn.</span>
              <span className="md:hidden">Xem video dưới đây để tạo ảnh thẻ nhanh chóng. PixaID tự xử lý khuôn mặt, nền và kích thước đúng chuẩn.</span>
            </p>
            
            <div className="flex flex-col sm:flex-row max-md:flex-row max-md:gap-3 gap-5 items-center justify-center w-full">
              <Link 
                to="/upload" 
                className="group flex items-center justify-between p-2 pl-8 bg-[#0F172A] text-white rounded-full hover:bg-black transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1 w-full sm:w-auto min-w-[200px] max-md:min-w-0 max-md:flex-1 max-md:justify-center max-md:pl-2 max-md:h-[58px]"
              >
                <span className="font-bold text-[17px] max-md:text-[15px] pr-4 max-md:pr-0 max-md:whitespace-nowrap">Tạo ảnh thẻ</span>
                <div className="w-12 h-12 max-md:hidden rounded-full bg-white/10 flex items-center justify-center shrink-0 group-hover:bg-white/20 transition-colors">
                  <ArrowRight className="w-5 h-5 text-white group-hover:translate-x-0.5 transition-transform" />
                </div>
              </Link>
              <a 
                href="#demo-video" 
                className="inline-flex items-center justify-center px-10 py-4 bg-white text-[#0F172A] border-[1.5px] border-slate-200 font-bold text-[17px] rounded-full hover:bg-slate-50 hover:border-slate-300 transition-all duration-300 w-full sm:w-auto h-[64px] max-md:min-w-0 max-md:flex-1 max-md:px-3 max-md:h-[58px] max-md:text-[15px] max-md:whitespace-nowrap"
              >
                Cách hoạt động
              </a>
            </div>
          </div>

          {/* Explainer Video Wrapper */}
          <div id="demo-video" className="w-full max-w-[1200px] mx-auto relative pt-4">
             <ExplainerVideo />
          </div>

        </div>
      </section>
    </main>
  );
}
