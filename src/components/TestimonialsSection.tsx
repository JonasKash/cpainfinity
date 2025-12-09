import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { GradientButton } from "@/components/ui/gradient-button";
import { Check } from "lucide-react";
import testimonial1 from "@/assets/testimonial-1.png";
import testimonial2 from "@/assets/testimonial-2.png";
import testimonial3 from "@/assets/testimonial-3.png";
import testimonial4 from "@/assets/testimonial-4.png";

const testimonials = [
  {
    image: testimonial1,
    alt: "Resultados de aluno - Pix recebido Inter"
  },
  {
    image: testimonial2,
    alt: "Resultados de aluno - Pix recebido Bradesco"
  },
  {
    image: testimonial3,
    alt: "Resultados de aluno - Kevin Mentorado"
  },
  {
    image: testimonial4,
    alt: "Resultados de aluna - Isadora Aluna"
  }
];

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

const TestimonialsSection = () => {
  return (
    <section id="cta" className="relative bg-background py-16 md:py-24">
      <div className="container mx-auto px-6">
        {/* Offer Cards */}
        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-16">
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

        {/* Title */}
        <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground text-center mb-12 italic">
          Não acredite em mim, veja os<br />
          resultados dos próprios alunos:
        </h2>

        {/* Testimonials Carousel */}
        <div className="max-w-6xl mx-auto">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-4">
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={index} className="pl-4 basis-1/2 md:basis-1/4">
                  <div 
                    className="rounded-xl overflow-hidden border-2 border-primary/30 shadow-lg shadow-primary/10 hover:shadow-primary/20 transition-shadow aspect-square"
                  >
                    <img 
                      src={testimonial.image} 
                      alt={testimonial.alt}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden md:flex -left-12 bg-primary/20 border-primary/30 hover:bg-primary/40" />
            <CarouselNext className="hidden md:flex -right-12 bg-primary/20 border-primary/30 hover:bg-primary/40" />
          </Carousel>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
