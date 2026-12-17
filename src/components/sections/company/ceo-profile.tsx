import Container from "@/components/container";
import { Badge } from "@/components/ui/badge";
import { AnimateOnView } from "@/components/ui/motion/animate-on-view";
import { StaggerContainer } from "@/components/ui/motion/stagger";

const CEOProfile = () => {
    return (
        <section className="md:pt-20 xl:pt-32 pt-12 md:pb-20 xl:pb-32 pb-12">
            <Container className="flex sm:flex-row flex-col gap-10 md:gap-20 justify-center sm:items-start items-center">
                {/* Left Column - CEO Image */}
                <AnimateOnView delay={0.2} className="w-full max-w-[444px]">
                    <div className="w-full aspect-[444/513] max-w-[444px] mx-auto lg:mx-0 rounded-3xl overflow-hidden relative group bg-gradient-to-br from-primary/20 to-primary/5">
                        <img src="/images/leva/leila-valentini.webp" alt="Leila Valentini, fundadora de Leva" className="w-full h-full object-cover" width="1000" height="1250" loading="lazy" />
                    </div>
                </AnimateOnView>

                {/* Right Column - CEO Information */}
                <StaggerContainer className="max-w-[507px] w-full sm:text-left text-center">
                    <AnimateOnView blur>
                        <Badge className="mb-[14px]">
                            Sobre Leila
                        </Badge>
                    </AnimateOnView>

                    <AnimateOnView blur delay={0.1}>
                        <h2 className="h5 text-foreground mb-4">
                            Leila Valentini
                        </h2>
                    </AnimateOnView>

                    <AnimateOnView delay={0.2} className="w-full max-w-[444px]">
                        <div className="space-y-4 md:mb-[30px] mb-6">
                            <p className="text-lg">Fundadora · Brand &amp; digital designer</p>
                            <p>Brand &amp; digital designer con más de 10 años trabajando para marcas en Europa. Uno estrategia de marca y UX/UI para que tu marca se vea igual en todas partes y tu web trabaje para tu negocio.</p>
                            <ul className="space-y-3"><li>+10 años en Europa</li><li>Brand design + UX/UI</li><li>Estrategia, no solo ejecución</li></ul>
                        </div>

                    </AnimateOnView>
                </StaggerContainer>
            </Container>
        </section>
    );
};

export default CEOProfile;

