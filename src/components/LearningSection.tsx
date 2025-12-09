import { GradientButton } from "@/components/ui/gradient-button";
import { List, MapPin, Check } from "lucide-react";

const learnings = [{
  icon: <List className="w-12 h-12 text-primary" />,
  title: "O que você vai",
  highlight: "receber",
  items: [
    "Lista de Casas Chinesas que Pagam MUITO CPA",
    "Método atualizado de CPA Contribuição, CPA Depositante",
    "Método para receber CPA Antecipado das Casas",
    "Como levantar Caixa Rápido com CPA Baú"
  ]
}, {
  icon: <MapPin className="w-12 h-12 text-primary" />,
  title: "Mapeamento de",
  highlight: "Plataformas e Lucros",
  items: [
    "Lista privada (atualizada semanalmente) com as 7–12 casas que estão pagando acima de R$ 7.000 CPA hoje",
    "Como negociar direto com o gerente chinês e subir seu CPA em até 42% na segunda rodada",
    "O ranking de risco zero: quais plataformas pagam em 24-48h no Pix e quais você nunca toca",
    "Expectativa real de lucro dia a dia: R$ 8k–25k na primeira semana se seguir o script"
  ]
}];

const LearningSection = () => {
  return <section className="relative bg-background py-16 md:py-24">
      <div className="container mx-auto px-6">
        {/* Title */}
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground text-center mb-12 italic">
          O que você vai aprender com o Método?
        </h2>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto mb-12">
          {learnings.map((item, index) => <div key={index} className="bg-card border border-border/20 rounded-lg p-8">
              {/* Icon */}
              <div className="flex justify-center mb-6">
                {item.icon}
              </div>

              {/* Title */}
              <h3 className="text-xl md:text-2xl font-bold text-foreground mb-6 text-center">
                {item.title}{" "}
                <span className="text-primary">{item.highlight}</span>:
              </h3>

              {/* Items List */}
              <ul className="space-y-3">
                {item.items.map((listItem, idx) => (
                  <li key={idx} className="flex gap-3 text-muted-foreground leading-relaxed">
                    <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span>{listItem}</span>
                  </li>
                ))}
              </ul>
            </div>)}
        </div>

        {/* CTA Button */}
        <div className="flex justify-center">
          <a href="#cta">
            <GradientButton className="px-16">
              ACESSAR MENTORIA
            </GradientButton>
          </a>
        </div>
      </div>

      {/* Bottom glow effect */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-xl h-24 blur-3xl bg-black/20" />
    </section>;
};
export default LearningSection;