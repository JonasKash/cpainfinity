import Logo from "@/components/Logo";
import { GradientButton } from "@/components/ui/gradient-button";
import MarqueeBanner from "@/components/MarqueeBanner";
import BenefitsSection from "@/components/BenefitsSection";
import MethodSection from "@/components/MethodSection";
import ExclusiveBenefitsSection from "@/components/ExclusiveBenefitsSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import AboutSection from "@/components/AboutSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";
import heroBg from "@/assets/hero-bg.png";
import { FadeIn } from "@/hooks/use-fade-in";

const Index = () => {
  const playSwoosh = () => {
    const audio = new Audio('/sounds/swoosh.mp3');
    audio.volume = 0.5;
    audio.play().catch(() => {});
  };

  return <div className="min-h-screen bg-black">
      {/* Hero Section */}
      <section className="min-h-screen relative overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-no-repeat"
          style={{ 
            backgroundImage: `url(${heroBg})`, 
            backgroundPosition: 'right center',
            backgroundSize: 'auto 100%'
          }}
        />
        {/* Fade overlays for smooth blending */}
        <div className="absolute inset-0 bg-black/50 md:bg-transparent" /> {/* Mobile darkening */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 via-30% to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black via-black/70 to-transparent" />
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/50 to-transparent" />
        {/* Content */}
        <div className="container mx-auto px-6 py-12 min-h-screen flex items-center relative z-10">
          <div className="max-w-xl">
            {/* Logo */}
            <div className="mb-10">
              <Logo />
            </div>

            {/* Headline */}
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-6 leading-tight">
              <span className="text-primary">CPA INFINITO</span>{" "}
              DA CHINA
            </h1>

            {/* Description */}
            <p className="text-muted-foreground text-base md:text-lg mb-8 leading-relaxed">
              As plataformas pagam <span className="text-primary font-semibold">R$2.000 a R$5.500</span> por operação só para receberem depositantes novos. Você não aposta, não arrisca e nem coloca um real do seu bolso.
              <br /><br />
              <span className="text-foreground font-bold">O dinheiro mais limpo, previsível e silencioso do digital hoje.</span>
            </p>

            {/* CTA Button */}
            <a href="#benefits" onClick={playSwoosh}>
              <GradientButton className="w-full max-w-md">
                SABER MAIS
              </GradientButton>
            </a>
          </div>
        </div>
      </section>

      {/* Marquee Banner */}
      <FadeIn className="my-12">
        <MarqueeBanner />
      </FadeIn>

      {/* Benefits Section */}
      <FadeIn className="py-12">
        <BenefitsSection />
      </FadeIn>

      {/* Method Section */}
      <FadeIn className="py-12">
        <MethodSection />
      </FadeIn>

      {/* Exclusive Benefits Section */}
      <FadeIn className="py-12">
        <ExclusiveBenefitsSection />
      </FadeIn>

      {/* Testimonials Section */}
      <FadeIn className="py-12">
        <TestimonialsSection />
      </FadeIn>

      {/* About Section */}
      <FadeIn className="py-12">
        <AboutSection />
      </FadeIn>

      {/* CTA Section */}
      <FadeIn className="py-12">
        <CTASection />
      </FadeIn>


      {/* Footer */}
      <FadeIn>
        <Footer />
      </FadeIn>
    </div>;
};
export default Index;