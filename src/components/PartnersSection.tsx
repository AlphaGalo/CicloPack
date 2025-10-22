import { Building2, Star } from "lucide-react";

export const PartnersSection = () => {
  const partners = [
    {
      name: "Sabor Natural",
      type: "Restaurante Vegetariano",
      location: "São Paulo, SP",
      rating: 4.8,
    },
    {
      name: "Marmitas do Chef",
      type: "Marmitaria Gourmet",
      location: "Rio de Janeiro, RJ",
      rating: 4.9,
    },
    {
      name: "Delivery Express",
      type: "Plataforma de Entregas",
      location: "Belo Horizonte, MG",
      rating: 4.7,
    },
    {
      name: "Cantina Italiana",
      type: "Restaurante",
      location: "Curitiba, PR",
      rating: 4.8,
    },
    {
      name: "Sushi Premium",
      type: "Restaurante Japonês",
      location: "Porto Alegre, RS",
      rating: 4.9,
    },
    {
      name: "Fit Food",
      type: "Alimentação Saudável",
      location: "Brasília, DF",
      rating: 4.6,
    },
  ];

  return (
    <section id="partners" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Nossos Parceiros</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Empresas que já fazem parte da revolução sustentável no delivery</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {partners.map((partner, index) => (
            <div
              key={index}
              className="bg-card rounded-2xl p-6 border border-border shadow-sm hover:shadow-lg hover:border-primary/50 transition-all"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Building2 className="w-7 h-7 text-primary" />
                </div>
                <div className="flex items-center gap-1 bg-primary/10 px-3 py-1 rounded-full">
                  <Star className="w-4 h-4 text-primary fill-primary" />
                  <span className="text-sm font-semibold text-primary">{partner.rating}</span>
                </div>
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">{partner.name}</h3>
              <p className="text-sm text-muted-foreground mb-1">{partner.type}</p>
              <p className="text-sm text-muted-foreground">{partner.location}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
