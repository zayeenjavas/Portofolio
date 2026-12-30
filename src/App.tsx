import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Portfolio } from "@/components/Portfolio";
import { ProcessSection } from "@/components/ProcessSection";
import { CaseStudiesSection } from "@/components/CaseStudiesSection";
import { BrandMetricsSection } from "@/components/BrandMetricsSection";
import { Services } from "@/components/Services";
import { Pricing } from "@/components/Pricing";
import { SupportPillarsSection } from "@/components/SupportPillarsSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { FaqSection } from "@/components/FaqSection";
import { PlatformsSection } from "@/components/PlatformsSection";
import { Footer } from "@/components/Footer";
import { FloatingDock } from "@/components/FloatingDock";

function App() {
  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-clip bg-[#fafafa] text-[#010101]">
      <Header />
      <main className="grow">
        <Hero />
        <Portfolio />
        <ProcessSection />
        <CaseStudiesSection />
        <BrandMetricsSection />
        <Services />
        <Pricing />
        <SupportPillarsSection />
        <TestimonialsSection />
        <FaqSection />
        <PlatformsSection />
      </main>
      <Footer />
      <FloatingDock />
    </div>
  );
}

export default App;
