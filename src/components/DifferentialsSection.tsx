import { Satellite, RefreshCw, Briefcase, DollarSign, Leaf } from "lucide-react";

export const DifferentialsSection = () => {
  const differentials = [
    {
      icon: Satellite,
      title: "Rastreamento Inteligente",
      description: "Tecnologia QR Code para monitoramento em tempo real de cada embalagem no sistema.",
    },
    {
      icon: RefreshCw,
      title: "Economia Circular Real",
      description: "Ciclo completo de reutilização que elimina o desperdício e reduz custos operacionais.",
    },
    {
      icon: Briefcase,
      title: "Modelo B2B Eficiente",
      description: "Planos mensais flexíveis adaptados ao volume e necessidades de cada restaurante.",
    },
    {
      icon: DollarSign,
      title: "Depósito Reembolsável",
      description: "Sistema de cashback que incentiva a devolução e engaja clientes na sustentabilidade.",
    },
    {
      icon: Leaf,
      title: "Impacto Ambiental Positivo",
      description: "Redução comprovada de até 80% no uso de plástico descartável por parceiro.",
    },
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Nossos Diferenciais</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">O que torna o CicloPack único no mercado de embalagens sustentáveis</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {differentials.map((diff, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-card to-card/50 rounded-2xl p-8 border border-border shadow-md hover:shadow-xl hover:scale-105 transition-all"
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-primary-light flex items-center justify-center mb-6 shadow-lg">
                <diff.icon className="w-8 h-8 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-3">{diff.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{diff.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
