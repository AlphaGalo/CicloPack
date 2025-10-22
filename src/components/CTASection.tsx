import { Button } from "@/components/ui/button";
import { ArrowRight, Leaf } from "lucide-react";
import { useState } from "react";
import { PartnerDialog } from "./PartnerDialog";

export const CTASection = () => {
  const [isPartnerDialogOpen, setIsPartnerDialogOpen] = useState(false);

  return (
    <>
      <section id="contact" className="py-20 bg-gradient-to-br from-primary/5 via-primary-light/5 to-primary/5">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex justify-center mb-6">
              <Leaf className="w-16 h-16 text-primary animate-float" />
            </div>

            <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6">Seja parte da mudança 🌎</h2>

            <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
              Junte-se ao CicloPack e transforme o delivery em algo sustentável. Economize, proteja o planeta e destaque-se no mercado.
            </p>

            <Button variant="hero" size="lg" onClick={() => setIsPartnerDialogOpen(true)} className="text-lg px-12 py-6 h-auto">
              Quero Ser Parceiro <ArrowRight className="ml-2 w-5 h-5" />
            </Button>

            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
              <div className="bg-card/50 backdrop-blur-sm rounded-xl p-6 border border-border">
                <div className="text-3xl font-bold text-primary mb-2">Sem taxas ocultas</div>
                <p className="text-muted-foreground">Planos mensais transparentes e flexíveis</p>
              </div>
              <div className="bg-card/50 backdrop-blur-sm rounded-xl p-6 border border-border">
                <div className="text-3xl font-bold text-primary mb-2">Suporte completo</div>
                <p className="text-muted-foreground">Equipe dedicada para ajudar sua transição</p>
              </div>
              <div className="bg-card/50 backdrop-blur-sm rounded-xl p-6 border border-border">
                <div className="text-3xl font-bold text-primary mb-2">Resultados rápidos</div>
                <p className="text-muted-foreground">Impacto visível desde o primeiro mês</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <PartnerDialog open={isPartnerDialogOpen} onOpenChange={setIsPartnerDialogOpen} />
    </>
  );
};
