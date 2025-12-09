import { Check } from "lucide-react";
import benefitsImage from "@/assets/benefits-image.png";

const benefits = [{
  title: "Casas novas pagam até R$ 11.000 por operação",
  description: <>Nossos Robôs identificam casas chinesas com menos de 48h de vida. É quando elas ficam desesperadas e liberam os <span className="text-foreground font-bold">CPAs mais altos do mercado</span>. Quem chega primeiro leva tudo.</>
}, {
  title: "Volume brutal com Qualidade cirúrgica",
  description: <>Não é sobre mandar 500 depositantes porcaria. É sobre entregar 80–150 depositantes <span className="text-foreground font-bold">QUALIFICADOS</span> por dia, que faz a casa babar e fechar com você contratos mensais.</>
}, {
  title: "O mercado é uma máquina de imprimir dinheiro",
  description: <>Todo dia nascem 3–7 casas novas na Ásia. Todo dia elas precisam de depositantes brasileiros. Todo dia elas pagam adiantado <span className="text-foreground font-bold">pra quem entrega.</span></>
}];
const BenefitsSection = () => {
  return <section id="benefits" className="relative bg-background py-16 md:py-24">
      {/* Decorative circle on left */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 w-[400px] h-[400px] border-[20px] border-primary/30 rounded-full opacity-60" />
      
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left side - Image with fade effect */}
          <div className="relative">
            <div className="relative z-10 rounded-2xl overflow-hidden">
              <div className="absolute inset-0 rounded-2xl pointer-events-none z-20 bg-[radial-gradient(ellipse_at_center,_transparent_40%,_hsl(var(--background))_100%)]" />
              <img 
                src={benefitsImage} 
                alt="Método CPA Infinity" 
                className="w-full h-auto rounded-2xl"
              />
            </div>
          </div>

          {/* Right side - Content */}
          <div>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-8 leading-tight">
              MOTIVO DO INFINITY CPA SER TÃO{" "}
              <span className="text-primary">LUCRATIVO</span>
            </h2>

            <div className="space-y-6">
              {benefits.map((benefit, index) => <div key={index} className="flex gap-4">
                  <div className="flex-shrink-0 w-6 h-6 mt-1">
                    <div className="w-6 h-6 border-2 border-primary flex items-center justify-center">
                      <Check className="w-4 h-4 text-primary" />
                    </div>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">
                    <span className="text-foreground font-semibold">{benefit.title}</span>{" "}
                    {benefit.description}
                  </p>
                </div>)}
            </div>
          </div>
        </div>
      </div>
    </section>;
};
export default BenefitsSection;