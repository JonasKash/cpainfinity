import { TrendingUp, UserCog, Gamepad2 } from "lucide-react";
import { GradientButton } from "@/components/ui/gradient-button";
const exclusiveBenefits = [{
  icon: TrendingUp,
  title: "Geração de CPA em",
  highlight: "Tempo Real",
  description: "Aprenda a gerar CPA constante, com todas as etapas sendo mostradas em detalhes para maximizar seus ganhos."
}, {
  icon: UserCog,
  title: "Aprendizado",
  highlight: "Prático e Direto",
  description: "Compreenda quando e como executar cada ação, desde o cadastro até o saque dos ganhos."
}, {
  icon: Gamepad2,
  title: "Comunidade",
  highlight: "Ativa",
  suffix: "de iGamers",
  description: "Participe de um grupo exclusivo no WhatsApp para alunos, onde você poderá trocar ideias e experiências com outros participantes."
}];
const ExclusiveBenefitsSection = () => {
  return <section className="relative bg-background py-16 md:py-24">
      <div className="container mx-auto px-6">
        {/* Title */}
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground text-center mb-12">
          Benefícios Exclusivos ao Entrar no<br />
          Método CPA Infinity:
        </h2>

        {/* Cards Grid */}
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto mb-12">
          {exclusiveBenefits.map((item, index) => <div key={index} className="bg-card border border-border/30 rounded-lg p-8 text-center">
              {/* Icon */}
              <div className="flex justify-center mb-6">
                <item.icon className="w-16 h-16 text-primary" strokeWidth={1.5} />
              </div>

              {/* Title */}
              <h3 className="text-lg md:text-xl font-bold text-foreground mb-4">
                {item.title}{" "}
                <span className="text-primary">{item.highlight}</span>
                {item.suffix && ` ${item.suffix}`}:
              </h3>

              {/* Description */}
              <p className="text-muted-foreground text-sm leading-relaxed">
                {item.description}
              </p>
            </div>)}
        </div>

        {/* CTA Button */}
        <div className="flex justify-center">
          <a href="#cta" onClick={() => {
            const audio = new Audio('/sounds/swoosh.mp3');
            audio.volume = 0.5;
            audio.play().catch(() => {});
          }}>
            <GradientButton className="px-16">
              ACESSO CPA INFINITO
            </GradientButton>
          </a>
        </div>
      </div>
    </section>;
};
export default ExclusiveBenefitsSection;