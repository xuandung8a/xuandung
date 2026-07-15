import { HeroSection } from '../components/ui-sections/HeroSection';
import { TrustBar } from '../components/ui-sections/TrustBar';
import { QuickDemoVideo } from '../components/ui-sections/QuickDemoVideo';
import { WhyPixaID } from '../components/ui-sections/WhyPixaID';
import { AIQualityReport } from '../components/ui-sections/AIQualityReport';
import { CommonMistakes } from '../components/ui-sections/CommonMistakes';
import { DocumentTypeGrid } from '../components/ui-sections/DocumentTypeGrid';
import { PhotoSamples } from '../components/ui-sections/PhotoSamples';

import { Testimonials } from '../components/ui-sections/Testimonials';

import { FAQSection } from '../components/ui-sections/FAQSection';

export function Home() {
  return (
    <div className="flex flex-col w-full">
      <HeroSection />
      <TrustBar />
      <QuickDemoVideo />
      <WhyPixaID />
      <AIQualityReport />
      <CommonMistakes />
      <DocumentTypeGrid />
      <PhotoSamples />

      <Testimonials />

      <FAQSection />
    </div>
  );
}

