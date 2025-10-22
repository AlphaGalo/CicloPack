import { Button } from "@/components/ui/button";
import { ArrowRight, Leaf } from "lucide-react";
import heroImage from "@/assets/hero-delivery.jpg";
import { useState } from "react";
import { PartnerDialog } from "./PartnerDialog";

export const HeroSection = () => {
  const [isPartnerDialogOpen, setIsPartnerDialogOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <img src={heroImage} alt="Entrega sustentável com embalagens retornáveis" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/70"></div>
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl animate-fade-in">
            <div className="flex items-center gap-2 mb-6 animate-slide-up">
              <Leaf className="w-8 h-8 text-primary animate-float" />
              <span className="text-primary font-semibold text-lg">Sustentabilidade em Ação</span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight animate-slide-up">
              Embalagens inteligentes que voltam para o planeta 🌱
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl animate-slide-up">
              O CicloPack ajuda restaurantes e deliverys a eliminar o plástico descartável com um sistema sustentável e econômico de embalagens
              retornáveis.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 animate-slide-up">
              <Button variant="hero" size="lg" onClick={() => setIsPartnerDialogOpen(true)}>
                Seja um Parceiro <ArrowRight className="ml-2" />
              </Button>
              <Button variant="outline" size="lg" onClick={() => scrollToSection("how-it-works")}>
                Saiba Como Funciona
              </Button>
            </div>

            <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 animate-slide-up">
              <div className="bg-card/50 backdrop-blur-sm rounded-lg p-6 border border-border shadow-sm">
                <div className="text-3xl font-bold text-primary mb-2">+500k</div>
                <div className="text-sm text-muted-foreground">Embalagens Reaproveitadas</div>
              </div>
              <div className="bg-card/50 backdrop-blur-sm rounded-lg p-6 border border-border shadow-sm">
                <div className="text-3xl font-bold text-primary mb-2">80%</div>
                <div className="text-sm text-muted-foreground">Menos Plástico</div>
              </div>
              <div className="bg-card/50 backdrop-blur-sm rounded-lg p-6 border border-border shadow-sm">
                <div className="text-3xl font-bold text-primary mb-2">+50</div>
                <div className="text-sm text-muted-foreground">Empresas Parceiras</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <PartnerDialog open={isPartnerDialogOpen} onOpenChange={setIsPartnerDialogOpen} />
    </>
  );
};
