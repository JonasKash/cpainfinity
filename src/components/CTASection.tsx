import { GradientButton } from "@/components/ui/gradient-button";
import { Check } from "lucide-react";

const offers = [
  {
    title: "Plano Start",
    price: "R$ 9,99",
    features: [
      "3 métodos atualizados e validados",
      "Lista diária de casas novas pagando alto",
      "Guia do Caixa Rápido",
    ],
    link: "https://www.ggcheckout.com/checkout/v2/Jkx80pKgg5xb7GxK3XyX",
  },
  {
    title: "Plano Premium",
    price: "R$ 67,00",
    features: [
      "Acervo de métodos diários",
      "Templates {CTRL} de operações que faturam muito",
      "Ferramentas e robôs privados",
      "Grupo de Networking",
      "30 minutos de call 1 pra 1 pra subir sua operação em uma hora",
      "Whatsapp para suporte",
      "Guia do Caixa Rápido",
    ],
    link: "https://www.ggcheckout.com/checkout/v2/YJewGgzrv5dFqLUPzsY8",
    highlighted: true,
  },
];

const CTASection = () => {
  return (
    <section className="relative bg-background py-24 md:py-32">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {offers.map((offer, index) => (
            <div
              key={index}
              className={`relative bg-card border rounded-2xl p-8 text-center transition-transform hover:scale-105 ${
                offer.highlighted
                  ? "border-primary shadow-[0_0_40px_rgba(220,38,38,0.3)]"
                  : "border-border/30"
              }`}
            >
              {offer.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-sm font-bold">
                  MAIS POPULAR
                </div>
              )}

              <h3 className="text-xl md:text-2xl font-bold text-foreground mb-4">
                {offer.title}
              </h3>

              <div className="mb-6">
                <p className="text-4xl md:text-5xl font-bold text-primary">
                  {offer.price}
                </p>
              </div>

              <ul className="space-y-3 mb-8 text-left">
                {offer.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-muted-foreground">
                    <Check className="w-5 h-5 text-primary flex-shrink-0" />
                    <span>
                      {feature.includes("{CTRL}") ? (
                        <>Templates <span className="font-bold text-foreground">CTRL+C / CTRL+V</span> de operações que faturam muito</>
                      ) : feature}
                    </span>
                  </li>
                ))}
              </ul>

              <a href={offer.link} target="_blank" rel="noopener noreferrer" onClick={() => {
                const audio = new Audio('/sounds/swoosh.mp3');
                audio.volume = 0.5;
                audio.play().catch(() => {});
              }}>
                <GradientButton className="w-full py-4">
                  ACESSO CPA INFINITO
                </GradientButton>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CTASection;
