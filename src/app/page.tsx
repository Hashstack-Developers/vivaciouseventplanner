import { HeroSection } from "../components/home/HeroSection";
import { DecorSection } from "../components/home/DecorSection";
import { NikkahStageSection } from "../components/home/NikkahStageSection";
import { DiscoSection } from "../components/home/DiscoSection";
import { ServicesSection } from "../components/home/ServicesSection";
import { StatsSection } from "../components/home/StatsSection";
import { ProcessSection } from "../components/home/ProcessSection";
import { PortfolioSection } from "../components/home/PortfolioSection";
import { TestimonialsSection } from "../components/home/TestimonialsSection";
// import { InquirySection } from "../components/home/InquirySection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <DecorSection />
      <NikkahStageSection />
      <DiscoSection />
      <ServicesSection />
      <StatsSection />
      <ProcessSection />
      <PortfolioSection />
      <TestimonialsSection />
      {/* Hidden for now — uncomment import + this to show "Book the vibe"
      <InquirySection />
      */}
    </>
  );
}
