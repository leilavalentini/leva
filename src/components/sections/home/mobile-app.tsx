import Container from "@/components/container";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AnimateOnView } from "@/components/ui/motion/animate-on-view";
import { StaggerContainer } from "@/components/ui/motion/stagger";
import { ArrowRight, Check } from "lucide-react";
import { Link } from "react-router-dom";

const MobileApp = () => {
  const features = [
    { title: "Sesión estratégica", description: "Definimos las prioridades del mes." },
    { title: "Backlog priorizado", description: "Ordenamos qué se hace primero y por qué." },
    { title: "Entregas", description: "Diseño aplicado, listo para usar." },
    { title: "Reporte", description: "Lo hecho y lo que sigue." },
  ];

  return (
    <section className="md:pt-20 xl:pt-32 pt-12 bg-black" id="mobile-app">
      <Container className="flex flex-col md:flex-row justify-between md:gap-10 xl:gap-2xl gap-8">
        <StaggerContainer
          className="flex flex-col lg:max-w-[507px] pg-[120px]"
        >
          {/* Badge */}
          <AnimateOnView
            once
            blur
            className="md:mb-4 mb-1.5"
          >
            <Badge variant="secondary">
              Un mes con Leva
            </Badge>
          </AnimateOnView>

          {/* Headline */}
          <AnimateOnView
            once
            blur
            delay={0.2}
            className="md:mb-6 mb-3"
          >
            <h2 className="h2 text-white">
              Cómo es un mes de trabajo
            </h2>
          </AnimateOnView>

          {/* Description */}
          <AnimateOnView
            once
            blur
            delay={0.4}
            className="md:mb-6 mb-3"
          >
            <p className="text-lg text-white">Tu tiempo: [X min por semana].</p>
          </AnimateOnView>

          {/* Features List */}
          <StaggerContainer
            className="flex flex-col md:gap-6 gap-4 md:mb-10 mb-8 max-w-[459px]"
          >
            {features.map((feature, index) => (
              <AnimateOnView
                once
                blur
                delay={0.5 + index * 0.1}
                key={feature.title}
                className="flex flex-col md:flex-row md:gap-2 lg:gap-4 gap-1"
              >
                <div className="flex-shrink-0 mt-1">
                  <Check className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg text-white mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-muted">
                    {feature.description}
                  </p>
                </div>
              </AnimateOnView>
            ))}
          </StaggerContainer>

          {/* CTA Button */}
          <AnimateOnView
            once
            delay={0.6}
            className="mb-6"
          >
            <Button asChild>
              <Link to="/#planes">
                Ver planes
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
          </AnimateOnView>
        </StaggerContainer>

        {/* Right Section - Smartphone Mockup */}
        <AnimateOnView
          once
          blur
          delay={0.6}
          className="flex justify-center lg:justify-end"
        >
          <div className="relative max-w-[434px] w-full sm:w-[434px] aspect-[434/645] rounded-3xl bg-[#F4F4F7] flex items-center justify-center p-8 text-center text-muted-foreground">Reporte mensual · [IMAGEN]</div>

        </AnimateOnView>
      </Container>
    </section>
  );
};

export default MobileApp;





