import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import InteractiveTimeline from "@/components/InteractiveTimeline";
import FeaturesSection from "@/components/FeaturesSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import ImpactSection from "@/components/ImpactSection";
import HireEverywhereSection from "@/components/HireEverywhereSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import FAQSection from "@/components/FAQSection";
import FinalCTASection from "@/components/FinalCTASection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <InteractiveTimeline />
      <FeaturesSection />
      <HowItWorksSection />
      <ImpactSection />
      <HireEverywhereSection />
      <TestimonialsSection />
      <FAQSection />
      <FinalCTASection />
      <Footer />
    </div>
  );
};

export default Index;
