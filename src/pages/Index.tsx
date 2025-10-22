import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { MarketRealitySection } from "@/components/MarketRealitySection";
import { AboutSection } from "@/components/AboutSection";
import { SolutionSection } from "@/components/SolutionSection";
import { HowItWorksSection } from "@/components/HowItWorksSection";
import { DifferentialsSection } from "@/components/DifferentialsSection";
import { ImpactSection } from "@/components/ImpactSection";
import { PartnersSection } from "@/components/PartnersSection";
import { CTASection } from "@/components/CTASection";
import { Footer } from "@/components/Footer";
import { ChatAssistant } from "@/components/ChatAssistant";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <HeroSection />
        <MarketRealitySection />
        <AboutSection />
        <SolutionSection />
        <HowItWorksSection />
        <DifferentialsSection />
        <ImpactSection />
        <PartnersSection />
        <CTASection />
      </main>
      <Footer />
      <ChatAssistant />
    </div>
  );
};

export default Index;
