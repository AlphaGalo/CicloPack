import { Button } from "@/components/ui/button";
import { Leaf, Menu, X } from "lucide-react";
import { useState } from "react";
import { PartnerDialog } from "./PartnerDialog";

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isPartnerDialogOpen, setIsPartnerDialogOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsMenuOpen(false);
    }
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border shadow-sm">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => scrollToSection("hero")}>
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary-light flex items-center justify-center">
                <Leaf className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="text-xl md:text-2xl font-bold text-foreground">
                CicloPack <span className="text-primary">♻️</span>
              </span>
            </div>

            <nav className="hidden md:flex items-center gap-8">
              <button onClick={() => scrollToSection("about")} className="text-foreground hover:text-primary transition-colors font-medium">
                Quem Somos
              </button>
              <button onClick={() => scrollToSection("solution")} className="text-foreground hover:text-primary transition-colors font-medium">
                Solução
              </button>
              <button onClick={() => scrollToSection("how-it-works")} className="text-foreground hover:text-primary transition-colors font-medium">
                Como Funciona
              </button>
              <button onClick={() => scrollToSection("partners")} className="text-foreground hover:text-primary transition-colors font-medium">
                Parceiros
              </button>
              <button onClick={() => scrollToSection("contact")} className="text-foreground hover:text-primary transition-colors font-medium">
                Contato
              </button>
            </nav>

            <div className="hidden md:block">
              <Button variant="hero" size="lg" onClick={() => setIsPartnerDialogOpen(true)}>
                Quero Ser Parceiro
              </Button>
            </div>

            <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden border-t border-border bg-background/98 backdrop-blur-sm">
            <nav className="container mx-auto px-4 py-4 flex flex-col gap-3">
              <button onClick={() => scrollToSection("about")} className="text-left py-2 hover:text-primary transition-colors font-medium">
                Quem Somos
              </button>
              <button onClick={() => scrollToSection("solution")} className="text-left py-2 hover:text-primary transition-colors font-medium">
                Solução
              </button>
              <button onClick={() => scrollToSection("how-it-works")} className="text-left py-2 hover:text-primary transition-colors font-medium">
                Como Funciona
              </button>
              <button onClick={() => scrollToSection("partners")} className="text-left py-2 hover:text-primary transition-colors font-medium">
                Parceiros
              </button>
              <button onClick={() => scrollToSection("contact")} className="text-left py-2 hover:text-primary transition-colors font-medium">
                Contato
              </button>
              <Button variant="hero" size="lg" className="w-full mt-2" onClick={() => setIsPartnerDialogOpen(true)}>
                Quero Ser Parceiro
              </Button>
            </nav>
          </div>
        )}
      </header>

      <PartnerDialog open={isPartnerDialogOpen} onOpenChange={setIsPartnerDialogOpen} />
    </>
  );
};
