import Container from "@/components/container";
import { Badge } from "@/components/ui/badge";
import { AnimateOnView } from "@/components/ui/motion/animate-on-view";
import { StaggerContainer } from "@/components/ui/motion/stagger";
import TestimonialCard from "@/components/ui/testimonial-card";
import { Card } from "@/components/ui/card";

const Testimonials = () => {
  return (
    <section className="md:pt-20 xl:pt-32 pt-12 md:pb-20 xl:pb-32 pb-12" id="casos">
      <Container className="md:space-y-10 xl:space-y-2xl space-y-8">
        {/* Section Header */}
        <StaggerContainer
          className="max-w-[683px]"
        >
          <AnimateOnView
            once
            blur
            className="flex items-center gap-2 md:mb-4 mb-1.5">
            <Badge>
              Casos
            </Badge>
          </AnimateOnView>
          <AnimateOnView
            once
            blur
            delay={0.1}
          >
            <h2 className="h3">
              El sistema, funcionando
            </h2>
          </AnimateOnView>
        </StaggerContainer>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-12 gap-4">
          <TestimonialCard
            className="col-span-12 sm:col-span-6 lg:col-span-5 sm:order-1 lg:order-1"
            caseTitle="RenovaVita — Centro de salud · Mendoza. Del audit a la web completa. [DATO]"
            text="“[CITA DEL CLIENTE]”" author="[Nombre]" designation="[Cargo] · RenovaVita"
          />
          <Card className="col-span-12 sm:col-span-6 lg:col-span-3 sm:order-2 lg:order-2 min-h-[240px] bg-[#F4F4F7] flex items-center justify-center text-center text-muted-foreground">RenovaVita · Antes / Después</Card>
          <TestimonialCard
            className="col-span-12 sm:col-span-6 lg:col-span-4 sm:order-4 lg:order-3"
            caseTitle="Fuerteventura Surfskate — CRO Audit. [DATO]"
            text="“[CITA DEL CLIENTE]”" author="[Nombre]" designation="Fuerteventura Surfskate"
          />
          <Card className="col-span-12 sm:col-span-6 lg:col-span-3 sm:order-3 lg:order-4 min-h-[240px] bg-[#F4F4F7] flex items-center justify-center text-center text-muted-foreground">Dashboard CRO · Surfskate</Card>
        </div>
      </Container>
    </section>
  );
};

export default Testimonials;

