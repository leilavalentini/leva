import { Button } from "@/components/ui/button";
import { AnimateOnView } from "@/components/ui/motion/animate-on-view";
import { StaggerContainer } from "@/components/ui/motion/stagger";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Container from "../../container";

const Hero = ({ heroRef }: {
  heroRef?: React.RefObject<HTMLElement> | null
}) => {
  
  return (
    <section ref={heroRef} className="relative min-h-screen bg-black overflow-hidden banner-top-padding md:pb-20 lg:pb-24 pb-[60px]">
      <Container className="relative z-10">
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
              <Link to="/contact">
                Llamada de 30 minutos
                <ArrowRight className="w-5 h-5 ml-1" />
              </Link>
            </Button>
          </AnimateOnView>
          <AnimateOnView delay={0.5}>
            <Button variant="outlineLight" asChild>
              <Link to="/audit-marca">
                Auditar mi marca
              </Link>
            </Button>
          </AnimateOnView>
        </StaggerContainer>
      </Container>
    </section>
  );
};

export default Hero;
