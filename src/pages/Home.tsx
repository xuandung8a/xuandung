import { HeroSection } from '../components/ui-sections/HeroSection';
import { TrustBar } from '../components/ui-sections/TrustBar';
import { QuickDemoVideo } from '../components/ui-sections/QuickDemoVideo';
import { DocumentTypeGrid } from '../components/ui-sections/DocumentTypeGrid';
import { Testimonials } from '../components/ui-sections/Testimonials';
import { FAQSection } from '../components/ui-sections/FAQSection';

export function Home() {
  return (
    <div className="flex flex-col w-full min-h-screen bg-white">
      {/* 1. Hero Section */}
      <HeroSection />

      {/* Các khối dưới hero dịch sang trái 24px trên màn hình lớn; hero giữ nguyên để chữ không bị cắt */}
      <div className="flex flex-col min-[1280px]:-ml-12 min-[1280px]:w-[calc(100%+48px)]">
      {/* 2. Trusted by companies & international standards */}
      <TrustBar />

      {/* 3. Features Showcase (Video Demo, Core Grid, Quality Inspection, Multi-Doc, Samples) */}
      <QuickDemoVideo />
      <DocumentTypeGrid />

      {/* 7. Testimonials (Customer Reviews & Video Proof) */}
      

      {/* 9. FAQ Section */}
      <FAQSection />
      </div>
      
      {/* 11. Premium Footer is rendered globally in PageWrapper right after this main content */}
    </div>
  );
}
