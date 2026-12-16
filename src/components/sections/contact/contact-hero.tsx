import Container from "@/components/container";
import { AnimateOnView } from "@/components/ui/motion/animate-on-view";
import { StaggerContainer } from "@/components/ui/motion/stagger";
import { Badge } from "../../ui/badge";

const ContactHero = () => {
    return (
        <section className="relative bg-black overflow-hidden banner-top-padding pb-[80px] md:pb-[100px] lg:pb-[160px] xl:pb-[180px]">
            <Container className="relative z-10">
                {/* Trust badges */}
                <StaggerContainer className="flex flex-wrap items-center justify-center gap-1 sm:gap-2 md:gap-4 xl:gap-6 mb-4 md:mb-8">
                    <AnimateOnView blur>
                        <Badge variant="color">Hablemos de tu marca</Badge>
                    </AnimateOnView>
                    <AnimateOnView blur delay={0.1}>
                        <Badge variant="color">
                            <span>Leva · Estrategia y sistemas de marca</span>
                        </Badge>
                    </AnimateOnView>
                </StaggerContainer>

                {/* Main headline */}
                <AnimateOnView blur className="text-center max-w-2xl mx-auto lg:mb-10 md:mb-8 mb-4" delay={0.2}>
                    <h1 className="h1 text-white">
                        Hablemos de tu marca
                    </h1>
                </AnimateOnView>
                <AnimateOnView delay={0.3} className="text-center text-lg text-muted max-w-2xl mx-auto">Agenda una llamada de 30 minutos (40 €, se descuenta si sigues con Leva) o escríbenos.</AnimateOnView>
            </Container>
        </section>
    );
};

export default ContactHero;

