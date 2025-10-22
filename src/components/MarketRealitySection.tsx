import { TrendingUp, Trash2 } from "lucide-react";

export const MarketRealitySection = () => {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">A Realidade do Mercado</h2>
          <p className="text-lg text-muted-foreground mb-12 max-w-2xl mx-auto">
            A entrega de alimentos cresce rapidamente, mas também aumenta o lixo plástico. O CicloPack nasceu para mudar isso.
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-card rounded-2xl p-8 shadow-lg border border-border hover:shadow-xl transition-all">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
                <TrendingUp className="w-8 h-8 text-primary" />
              </div>
              <div className="text-5xl font-bold text-primary mb-3">+24%</div>
              <p className="text-lg text-muted-foreground">Crescimento anual no mercado de delivery</p>
            </div>

            <div className="bg-card rounded-2xl p-8 shadow-lg border border-border hover:shadow-xl transition-all">
              <div className="w-16 h-16 rounded-full bg-destructive/10 flex items-center justify-center mx-auto mb-6">
                <Trash2 className="w-8 h-8 text-destructive" />
              </div>
              <div className="text-5xl font-bold text-destructive mb-3">+1M</div>
              <p className="text-lg text-muted-foreground">Embalagens plásticas descartadas por ano</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
