import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { MessageCircle, X, Send, ExternalLink } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";

interface Message {
  text: string;
  isBot: boolean;
}

export const ChatAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      text: "Olá! Sou a Raquel, assistente virtual da CicloPack. Como posso ajudá-lo hoje? 🌱",
      isBot: true,
    },
  ]);
  const [inputValue, setInputValue] = useState("");

  const quickResponses: { [key: string]: string } = {
    parceiro:
      'Para se tornar parceiro, clique no botão "Quero Ser Parceiro" no topo da página e preencha o formulário. Nossa equipe entrará em contato em até 24 horas!',
    assinatura:
      "Oferecemos planos mensais flexíveis baseados no volume de entregas. Os planos incluem: fornecimento de embalagens, logística reversa, higienização profissional e rastreamento digital. Entre em contato para um orçamento personalizado!",
    funciona:
      "O sistema é simples: 1) Você assina o plano, 2) Fornecemos as embalagens, 3) Seus clientes recebem e devolvem as embalagens, 4) Coletamos, higienizamos e devolvemos para o ciclo. Tudo rastreável!",
    custo: "O investimento varia conforme o volume de entregas. Em média, nossos parceiros economizam 30-40% em comparação com embalagens descartáveis a longo prazo. Entre em contato para um orçamento!",
    whatsapp: "Claro! Você pode falar diretamente conosco pelo WhatsApp clicando no botão abaixo.",
  };

  const handleSend = () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = { text: inputValue, isBot: false };
    setMessages((prev) => [...prev, userMessage]);

    setTimeout(() => {
      let botResponse = "Desculpe, não entendi. Posso ajudar com informações sobre se tornar parceiro, assinaturas, como funciona o sistema ou custos. Digite uma dessas palavras-chave!";

      const lowerInput = inputValue.toLowerCase();
      if (lowerInput.includes("parceiro") || lowerInput.includes("cadastro")) {
        botResponse = quickResponses.parceiro;
      } else if (lowerInput.includes("assinatura") || lowerInput.includes("plano")) {
        botResponse = quickResponses.assinatura;
      } else if (lowerInput.includes("funciona") || lowerInput.includes("como")) {
        botResponse = quickResponses.funciona;
      } else if (lowerInput.includes("custo") || lowerInput.includes("preço") || lowerInput.includes("valor")) {
        botResponse = quickResponses.custo;
      } else if (lowerInput.includes("whatsapp") || lowerInput.includes("contato")) {
        botResponse = quickResponses.whatsapp;
      }

      setMessages((prev) => [...prev, { text: botResponse, isBot: true }]);
    }, 500);

    setInputValue("");
  };

  const openWhatsApp = () => {
    window.open("https://wa.me/5511987654321?text=Olá! Gostaria de saber mais sobre a CicloPack.", "_blank");
  };

  return (
    <>
      {!isOpen && (
        <Button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 rounded-full w-16 h-16 shadow-lg hover:scale-110 transition-all z-50"
          variant="hero"
          size="icon"
        >
          <MessageCircle className="w-7 h-7" />
        </Button>
      )}

      {isOpen && (
        <Card className="fixed bottom-6 right-6 w-[380px] h-[550px] shadow-2xl flex flex-col z-50 border-2 border-primary/20">
          <div className="bg-gradient-to-r from-primary to-primary-light text-primary-foreground p-4 flex items-center justify-between rounded-t-lg">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary-foreground/20 flex items-center justify-center font-bold">R</div>
              <div>
                <div className="font-bold">Raquel</div>
                <div className="text-xs opacity-90">Assistente CicloPack</div>
              </div>
            </div>
            <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)} className="text-primary-foreground hover:bg-primary-foreground/20">
              <X className="w-5 h-5" />
            </Button>
          </div>

          <ScrollArea className="flex-1 p-4">
            <div className="space-y-4">
              {messages.map((msg, index) => (
                <div key={index} className={`flex ${msg.isBot ? "justify-start" : "justify-end"}`}>
                  <div
                    className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                      msg.isBot ? "bg-muted text-foreground" : "bg-primary text-primary-foreground"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>

          <div className="p-4 border-t border-border">
            <Button variant="outline" size="sm" className="w-full mb-3" onClick={openWhatsApp}>
              <ExternalLink className="w-4 h-4 mr-2" />
              Falar no WhatsApp
            </Button>

            <div className="flex gap-2">
              <Input
                placeholder="Digite sua dúvida..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
              />
              <Button onClick={handleSend} size="icon" variant="hero">
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </Card>
      )}
    </>
  );
};
