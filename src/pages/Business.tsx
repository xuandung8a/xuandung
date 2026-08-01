import { EnterpriseBenefits } from '../components/ui-sections/EnterpriseBenefits';
import { TrustBar } from '../components/ui-sections/TrustBar';
import { StatisticsSection } from '../components/ui-sections/StatisticsSection';
import { FeatureGrid } from '../components/ui-sections/FeatureGrid';
import { Testimonials } from '../components/ui-sections/Testimonials';
import { PricingCards } from '../components/ui-sections/PricingCards';
import { FAQSection } from '../components/ui-sections/FAQSection';
import { FinalCTA } from '../components/ui-sections/FinalCTA';

export function Business() {
  return (
    <div className="flex flex-col w-full min-h-screen bg-white">
      {/* 1. Enterprise Hero & Core Benefits */}
      <EnterpriseBenefits />

      {/* 2. Trusted Organizations & Global Standards */}
      <TrustBar />

      {/* 3. Performance Statistics & SLA Cockpit */}
      <StatisticsSection />

      {/* 4. Enterprise Vision AI Feature Suite */}
      <FeatureGrid />

      {/* 5. Enterprise Client Case Studies & Reviews */}
      <Testimonials />

      {/* 6. Enterprise & API Investment Tiers */}
      <PricingCards />

      {/* 7. Enterprise Security & Integration FAQ */}
      <FAQSection />

      {/* 8. Enterprise Conversion Climax */}
      <FinalCTA />
    </div>
  );
}
