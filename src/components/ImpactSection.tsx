import { Package, TrendingDown, Building2, Trees } from "lucide-react";

export const ImpactSection = () => {
  const impacts = [
    { icon: Package, value: "+500 mil", label: "Embalagens Reaproveitadas", color: "text-primary" },
    { icon: TrendingDown, value: "80%", label: "Redução de Plástico por Parceiro", color: "text-primary" },
    { icon: Building2, value: "+50", label: "Empresas Integradas", color: "text-primary" },
    { icon: Trees, value: "12 ton", label: "CO₂ Evitado Anualmente", color: "text-primary" },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-muted/30 to-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Nosso Impacto</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Números que demonstram a transformação real que estamos gerando</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {impacts.map((impact, index) => (
            <div key={index} className="bg-card rounded-2xl p-8 border border-border shadow-sm hover:shadow-lg transition-all text-center group">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                <impact.icon className={`w-8 h-8 ${impact.color}`} />
              </div>
              <div className={`text-4xl md:text-5xl font-bold ${impact.color} mb-3`}>{impact.value}</div>
              <p className="text-muted-foreground font-medium">{impact.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-16 max-w-4xl mx-auto bg-gradient-to-r from-primary/5 to-primary-light/5 rounded-2xl p-8 border border-primary/20">
          <div className="text-center">
            <p className="text-xl text-foreground font-semibold mb-2">Juntos, estamos construindo um futuro mais sustentável</p>
            <p className="text-muted-foreground">Cada embalagem reutilizada é um passo em direção a um planeta mais limpo</p>
          </div>
        </div>
      </div>
    </section>
  );
};
