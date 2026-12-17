import { Button } from "@/components/ui/button";
import { AnimateOnView } from "@/components/ui/motion/animate-on-view";
import { StaggerContainer } from "@/components/ui/motion/stagger";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Container from "../../container";

export interface CTAProps { heading?: string; primaryLabel?: string; primaryLink?: string; secondaryText?: string; secondaryLink?: string; }
const CTA = ({ heading = "Empieza por tu marca.", primaryLabel = "Llamada de 30 minutos", primaryLink = "/contact", secondaryText, secondaryLink }: CTAProps) => {

    return (
        <div className="bg-black text-white md:pt-20 xl:pt-24 pt-12 pb-8 overflow-hidden">
            <Container className="relative z-20">
                <StaggerContainer className="max-w-[721px] mx-auto text-center">
                    <AnimateOnView
                        once
                        blur
                        className="mb-6"
                    >
                        <h2
                            className="h1"
                        >{heading}</h2>
                    </AnimateOnView>

                    <AnimateOnView
                        once
                    >
                        <Button asChild>
                            <Link to={primaryLink}>
                                {primaryLabel}
                                <ArrowRight className="w-5 h-5" />
                            </Link>
                        </Button>
                        {primaryLabel.startsWith("Llamada") ? <Button asChild variant="outlineLight" className="sm:ml-4 mt-4 sm:mt-0"><Link to="/audit-marca">Auditar mi marca</Link></Button> : <Button asChild variant="outlineLight" className="sm:ml-4 mt-4 sm:mt-0"><Link to="/contact">Llamada de 30 minutos</Link></Button>}
                    </AnimateOnView>
                    {secondaryText && secondaryLink && <AnimateOnView className="mt-6"><Link to={secondaryLink} className="text-muted text-sm">{secondaryText}</Link></AnimateOnView>}
                </StaggerContainer>
            </Container>
        </div>
    );
};

export default CTA;

