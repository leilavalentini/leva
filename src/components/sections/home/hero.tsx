import { Button } from "@/components/ui/button";
import { AnimateOnView } from "@/components/ui/motion/animate-on-view";
import { StaggerContainer } from "@/components/ui/motion/stagger";
import { useIsMobile } from "@/hooks/use-mobile";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Container from "../../container";
import { Badge } from "../../ui/badge";

const Hero = ({ heroRef }: {
  heroRef?: React.RefObject<HTMLElement> | null
}) => {
  const isMobile = useIsMobile();
  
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
        {/* 3D Visual Composition */}
        <div className="relative flex justify-between xl:gap-10 gap-4 flex-wrap lg:flex-nowrap mt-[50px] xl:mt-24 max-w-[904px] mx-auto">
          {/* Credit Card - Left */}
          <div className="relative z-10 w-full sm:w-[395px]">
            <AnimateOnView
              delay={0.6}
              className={`relative sm:max-w-[395px] w-full aspect-[395/257] ${isMobile ? '' : 'animate-float'}`}
              style={{ perspective: "1000px" }}
            >
              <div className="w-full h-full rounded-2xl bg-[#F4F4F7] p-8 flex flex-col justify-between text-black">
                <span className="text-sm">Logo</span>
                <span className="self-center border-2 border-black rounded-full px-8 py-3 text-3xl font-bold">marca</span>
                <span className="text-sm text-muted-foreground">Lo hizo: una IA</span>
              </div>
            </AnimateOnView>
          </div>

          {/* Dashboard Widget - Right */}
          <div className="relative z-10 w-full sm:w-[307px]">
            <AnimateOnView
              delay={0.7}
              className={`relative sm:max-w-[307px] w-full aspect-[307/137] ${isMobile ? '' : 'animate-float-slow'}`}
            >
              <div className="w-full h-full rounded-xl bg-[#F4F4F7] p-5 flex flex-col justify-between text-black">
                <span className="text-xs uppercase tracking-widest">Web</span>
                <span className="text-3xl italic font-serif">Marca</span>
                <span className="text-xs text-muted-foreground">Lo hizo: una plantilla de Wix</span>
              </div>
            </AnimateOnView>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Hero;
