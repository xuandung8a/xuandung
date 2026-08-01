import { HeroSection } from '../components/ui-sections/HeroSection';
import { TrustBar } from '../components/ui-sections/TrustBar';
import { QuickDemoVideo } from '../components/ui-sections/QuickDemoVideo';
import { FeatureGrid } from '../components/ui-sections/FeatureGrid';
import { AIQualityReport } from '../components/ui-sections/AIQualityReport';
import { DocumentTypeGrid } from '../components/ui-sections/DocumentTypeGrid';
import { PhotoSamples } from '../components/ui-sections/PhotoSamples';
import { CommonMistakes } from '../components/ui-sections/CommonMistakes';
import { WhyPixaID } from '../components/ui-sections/WhyPixaID';
import { HowItWorks } from '../components/ui-sections/HowItWorks';
import { StatisticsSection } from '../components/ui-sections/StatisticsSection';
import { Testimonials } from '../components/ui-sections/Testimonials';
import { PricingCards } from '../components/ui-sections/PricingCards';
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
      <FeatureGrid />
      <AIQualityReport />
      <DocumentTypeGrid />
      <PhotoSamples />
      <CommonMistakes />

      {/* 4. Why choose us */}
      <WhyPixaID />

      {/* 5. Workflow (How it works in 5 simple steps) */}
      <HowItWorks />

      {/* 6. Statistics (Enterprise Metrics & SLA Performance) */}
      <StatisticsSection />

      {/* 7. Testimonials (Customer Reviews & Video Proof) */}
      <Testimonials />

      {/* 8. Pricing (Transparent 4-Tier Investment Plans) */}
      <PricingCards />

      {/* 9. FAQ Section */}
      <FAQSection />

      {/* 10. Final CTA (Conversion Climax) */}
      <FinalCTA />
      
      {/* 11. Premium Footer is rendered globally in PageWrapper right after this main content */}
    </div>
  );
}
