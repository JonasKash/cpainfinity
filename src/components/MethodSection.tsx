import methodImage from "@/assets/method-image.png";

const MethodSection = () => {
  return <section className="relative bg-background py-16 md:py-24">
      <div className="container mx-auto px-6">
        {/* Main Card with red border */}
        <div className="border border-primary/50 rounded-lg p-8 md:p-12 bg-card/30">
          <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* Left side - Image with fade-in border */}
            <div className="relative">
              <div className="relative z-10 rounded-2xl overflow-hidden">
                {/* Black fade-in border effect */}
                <div className="absolute inset-0 rounded-2xl pointer-events-none z-20 bg-[radial-gradient(ellipse_at_center,_transparent_50%,_hsl(var(--background))_100%)]" />
                <img 
                  src={methodImage} 
                  alt="Método CPA - Resultados" 
                  className="w-full h-auto rounded-2xl relative z-10"
                />
              </div>
            </div>

            {/* Right side - Content */}
            <div>
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-6 leading-tight">
                Entenda Como Funciona o{" "}
                <span className="text-primary">Método Infinity CPA</span>
              </h2>

              <div className="space-y-6">
                <div>
                  <p className="text-foreground font-semibold mb-2">
                    Métodos 100% atualizados para pegar os CPAs mais gordos do mercado
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    Casas novas todos os dias, <span className="text-foreground font-bold">CPAs de R$ 7.000 a R$ 11.000</span> sendo fechados ao vivo. Você recebe a lista quente na hora que ela nasce.
                  </p>
                </div>

                <div>
                  <p className="text-foreground font-semibold mb-2">
                    Operações quase totalmente automatizadas
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    Scripts, robôs e funis prontos que captam, qualificam e entregam depositantes.
                  </p>
                </div>

                <div>
                  <p className="text-foreground font-semibold mb-2">
                    Casas chinesas com lucro previsível
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    Só casas quentes, CPA alto.<br />
                    Algumas pagam adiantado em 24h.<br />
                    Outras fecham contrato mensal fixo.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom glow effect */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-32 blur-3xl bg-black/10" />
    </section>;
};
export default MethodSection;