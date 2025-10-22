import teamImage from "@/assets/team-sustainable.jpg";

export const AboutSection = () => {
  return (
    <section id="about" className="py-20 bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1">
            <img
              src={teamImage}
              alt="Equipe CicloPack trabalhando com embalagens sustentáveis"
              className="rounded-2xl shadow-2xl border border-border w-full h-auto"
            />
          </div>

          <div className="order-1 md:order-2">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Quem Somos</h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              A <span className="font-semibold text-primary">CicloPack</span> é uma empresa de embalagens retornáveis e rastreáveis que ajuda o setor de
              alimentação a reduzir o uso de plástico descartável.
            </p>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Oferecemos um sistema completo de abastecimento, coleta, higienização e rastreamento digital, tornando a economia circular uma realidade para
              restaurantes, marmitarias e empresas de delivery.
            </p>
            <div className="grid grid-cols-2 gap-6 mt-8">
              <div className="border-l-4 border-primary pl-4">
                <div className="text-2xl font-bold text-primary mb-1">100%</div>
                <div className="text-sm text-muted-foreground">Rastreável</div>
              </div>
              <div className="border-l-4 border-primary pl-4">
                <div className="text-2xl font-bold text-primary mb-1">Zero</div>
                <div className="text-sm text-muted-foreground">Desperdício</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
