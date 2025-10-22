import { Package, Smartphone, Truck, DollarSign } from "lucide-react";

export const SolutionSection = () => {
  const solutions = [
    {
      icon: Package,
      title: "Embalagens Retornáveis",
      description: "Resistentes, seguras e projetadas para múltiplos usos sem perder qualidade.",
    },
    {
      icon: Smartphone,
      title: "Rastreamento via QR Code",
      description: "Controle total do ciclo de vida de cada embalagem através de tecnologia digital.",
    },
    {
      icon: Truck,
      title: "Logística Reversa",
      description: "Sistema completo de coleta, higienização e redistribuição de embalagens.",
    },
    {
      icon: DollarSign,
      title: "Depósito Reembolsável",
      description: "Cliente devolve a embalagem e recebe cashback. Incentivo financeiro para sustentabilidade.",
    },
  ];

  return (
    <section id="solution" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Nossa Solução</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Um sistema completo para eliminar o plástico descartável do seu negócio</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {solutions.map((solution, index) => (
            <div
              key={index}
              className="bg-card rounded-2xl p-6 border border-border shadow-sm hover:shadow-lg hover:border-primary/50 transition-all group"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <solution.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">{solution.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{solution.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
