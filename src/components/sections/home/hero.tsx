import { Button } from "@/components/ui/button";
import { AnimateOnView } from "@/components/ui/motion/animate-on-view";
import { StaggerContainer } from "@/components/ui/motion/stagger";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Container from "../../container";
import { Badge } from "../../ui/badge";

const Hero = ({ heroRef }: {
  heroRef?: React.RefObject<HTMLElement> | null
}) => {
  
  return (
    <section ref={heroRef} className="relative min-h-screen bg-black overflow-hidden banner-top-padding md:pb-20 lg:pb-24 pb-[60px]">
      <Container className="relative z-10">
        <StaggerContainer className="flex flex-wrap items-center justify-center gap-1 sm:gap-2 md:gap-4 xl:gap-6 mb-4 md:mb-8">
          <AnimateOnView>
            <Badge variant="color">Brand design + UX/UI</Badge>
          </AnimateOnView>
          <AnimateOnView delay={0.1}>
            <Badge variant="color">
              <span>Sistemas de marca mínimos y escalables</span>
            </Badge>
          </AnimateOnView>
        </StaggerContainer>

        <AnimateOnView blur className="text-center max-w-3xl mx-auto lg:mb-10 md:mb-8 mb-4" delay={0.2}>
          <h1 className="h1 text-white">
            De marca fragmentada a marca reconocible.
          </h1>
        </AnimateOnView>

        <AnimateOnView blur delay={0.3} className="text-center max-w-3xl mx-auto mb-8">
          <p className="text-xl md:text-2xl text-white mb-4">No vendemos diseños aislados. Vendemos un sistema de marca mínimo y escalable.</p>
          <p className="text-lg text-muted">Leva diseña, ordena y mantiene tu marca y tu web como un solo sistema: empieza con lo mínimo que funciona y crece cuando tu negocio lo pide.</p>
        </AnimateOnView>
        <StaggerContainer className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <AnimateOnView delay={0.4}>
            <Button asChild>
              <Link to="/audit-marca">
                Auditar mi marca
                <ArrowRight className="w-5 h-5 ml-1" />
              </Link>
            </Button>
          </AnimateOnView>
          <AnimateOnView delay={0.5}>
            <Button variant="outline" asChild>
              <Link to="/#planes">
                Ver planes
              </Link>
            </Button>
          </AnimateOnView>
          <AnimateOnView delay={0.6}>
            <Button variant="link" asChild>
              <Link to="/contact">
                Llamada de 30 min · 40 €
              </Link>
            </Button>
          </AnimateOnView>
        </StaggerContainer>

        <AnimateOnView delay={0.7} className="text-center text-muted text-sm">RenovaVita · del audit a la web completa · [DATO]  ·  Fuerteventura Surfskate · CRO Audit · [DATO]</AnimateOnView>
        <div className="relative mx-auto mt-[50px] xl:mt-24 max-w-[760px] w-full">
          <AnimateOnView delay={0.6}>
            <img src="/animations/leva-sistema.svg" alt="Piezas sueltas que se ordenan en un sistema de marca" className="w-full h-auto" width="1200" height="800" loading="eager" />
          </AnimateOnView>
        </div>
      </Container>
    </section>
  );
};

export default Hero;
