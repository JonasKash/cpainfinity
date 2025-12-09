import mentorPhoto from "@/assets/mentor-photo.png";
import guilhermeProfile from "@/assets/guilherme-profile.jpg";
import mentorResult1 from "@/assets/mentor-result-1.jpg";
import mentorResult2 from "@/assets/mentor-result-2.jpg";
import mentorResult3 from "@/assets/mentor-result-3.jpg";
import mentorResult4 from "@/assets/mentor-result-4.jpg";
import mentorResult5 from "@/assets/mentor-result-5.jpg";
import { Instagram } from "lucide-react";

const mentorResults = [mentorResult1, mentorResult2, mentorResult3, mentorResult4, mentorResult5, mentorResult1];

const AboutSection = () => {
  return (
    <section className="relative bg-background py-16 md:py-24">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center max-w-5xl mx-auto">
          {/* Left side - Photo */}
          <div className="relative">
            <div className="relative z-10 rounded-lg overflow-hidden max-w-md mx-auto">
              <img 
                src={mentorPhoto} 
                alt="Guilherme Reis - GuiChina" 
                className="w-full h-auto object-cover"
              />
              {/* Fade effect on edges */}
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60" />
              <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-transparent to-transparent" />
            </div>
          </div>

          {/* Right side - Content */}
          <div>
            {/* Label */}
            <p className="text-primary font-semibold italic text-lg mb-2">
              Quem sou eu?
            </p>

            {/* Title */}
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6">Guilherme Reis ''​<span className="text-primary">​Gui</span>​China''
            </h2>

            {/* Paragraphs */}
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>Aqui é o Guilherme Reis, o <span className="text-foreground font-semibold">TerrorDosChina</span>.</p>
              
              <p>Há 3 anos eu vivo exclusivamente de fazer as casas chinesas me pagarem <span className="text-foreground font-semibold">R$7k a R$11k por operação</span>. Sem apostar um real. Sem aparecer. Sem cliente chorando no suporte.</p>

              <p className="text-foreground font-medium">
                Não vim aqui pra te vender sonho.<br />
                Nem falar que vai ficar rico sem fazer nada.
              </p>
              
              <p>
                Vim pra te entregar a operação que já tá rodando, já tá lucrando e só falta você no comando.
              </p>

              <p>
                Se você quer parar de brincar de ganhar dinheiro na internet e começar a receber das plataformas de verdade…
              </p>

              <p className="text-foreground font-bold">
                A porta tá aberta.<br />
                Mas só pra quem joga pesado.
              </p>
            </div>

            {/* Instagram Results Frame */}
            <div className="mt-8 bg-card/50 border border-border/50 rounded-2xl p-4 max-w-sm">
              {/* Header */}
              <div className="flex items-center justify-between mb-4">
                <a 
                  href="https://www.instagram.com/guilherme_reiz22/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 hover:opacity-80 transition-opacity"
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary via-red-500 to-orange-500 p-[2px]">
                    <img 
                      src={guilhermeProfile} 
                      alt="Guilherme Reis" 
                      className="w-full h-full rounded-full object-cover"
                    />
                  </div>
                  <span className="text-foreground font-semibold text-sm">Guilherme Reis</span>
                </a>
              </div>

              {/* Instagram Grid - Placeholder for now */}
              <div className="grid grid-cols-3 gap-1 mb-4">
                {mentorResults.map((img, i) => (
                  <div key={i} className="aspect-square rounded-sm overflow-hidden">
                    <img 
                      src={img} 
                      alt={`Resultado do mentor ${i + 1}`}
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                ))}
              </div>

              {/* Link to Instagram Highlights */}
              <a 
                href="https://www.instagram.com/stories/highlights/18052687361341591/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 w-full py-2.5 bg-gradient-to-r from-primary to-red-600 text-white rounded-lg font-semibold text-sm hover:opacity-90 transition-opacity"
              >
                <Instagram className="w-4 h-4" />
                Ver Destaques no Instagram
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;