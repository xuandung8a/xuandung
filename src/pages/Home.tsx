import { HeroSection } from '../components/ui-sections/HeroSection';
import { TrustBar } from '../components/ui-sections/TrustBar';
import { QuickDemoVideo } from '../components/ui-sections/QuickDemoVideo';
import { DocumentTypeGrid } from '../components/ui-sections/DocumentTypeGrid';
import { PhotoSamples } from '../components/ui-sections/PhotoSamples';
import { CommonMistakes } from '../components/ui-sections/CommonMistakes';
import { Testimonials } from '../components/ui-sections/Testimonials';
import { FAQSection } from '../components/ui-sections/FAQSection';
import { FinalCTA } from '../components/ui-sections/FinalCTA';

export function Home() {
  return (
    <div className="flex flex-col w-full min-h-screen bg-white">
      {/* 1. Hero Section */}
      <HeroSection />

      {/* 2. Trusted by companies & international standards */}
      <TrustBar />

      {/* 3. Features Showcase (Video Demo, Core Grid, Quality Inspection, Multi-Doc, Samples) */}
      <QuickDemoVideo />
      <DocumentTypeGrid />
      <PhotoSamples />
      <CommonMistakes />

      {/* 7. Testimonials (Customer Reviews & Video Proof) */}
      <Testimonials />

      {/* 9. FAQ Section */}
      <FAQSection />

      {/* 10. Final CTA (Conversion Climax) */}
      <FinalCTA />
      
      {/* 11. Premium Footer is rendered globally in PageWrapper right after this main content */}
    </div>
  );
}
