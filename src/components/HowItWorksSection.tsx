import { FileSignature, ShoppingBag, MapPin, Sparkles } from "lucide-react";
import circularImage from "@/assets/circular-process.jpg";

export const HowItWorksSection = () => {
  const steps = [
    {
      number: "01",
      icon: FileSignature,
      title: "Restaurantes Assinam",
      description: "O restaurante escolhe o plano mensal adequado ao seu volume de entregas.",
    },
    {
      number: "02",
      icon: ShoppingBag,
      title: "Clientes Recebem",
      description: "As refeições são entregues em embalagens retornáveis de alta qualidade.",
    },
    {
      number: "03",
      icon: MapPin,
      title: "Devolução Fácil",
      description: "Clientes devolvem as embalagens em pontos parceiros ou na próxima entrega.",
    },
    {
      number: "04",
      icon: Sparkles,
      title: "Ciclo Completo",
      description: "A CicloPack coleta, higieniza e recoloca as embalagens no ciclo.",
    },
  ];

  return (
    <section id="how-it-works" className="py-20 bg-gradient-to-b from-muted/20 to-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Como Funciona</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Um processo simples que transforma o delivery em algo sustentável</p>
        </div>

        <div className="max-w-6xl mx-auto mb-16">
          <img
            src={circularImage}
            alt="Processo circular de embalagens retornáveis"
            className="rounded-2xl shadow-xl border border-border w-full h-auto"
          />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="bg-card rounded-2xl p-6 border-2 border-border shadow-sm hover:shadow-lg hover:border-primary transition-all h-full">
                <div className="text-6xl font-bold text-primary/10 mb-4">{step.number}</div>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <step.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{step.description}</p>
              </div>
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-primary/30" style={{ transform: "translateY(-50%)" }}></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
