import settlements from "@/assets/lottie/settled.json";
import Container from "@/components/container";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { AnimateOnView } from "@/components/ui/motion/animate-on-view";
import { StaggerContainer } from "@/components/ui/motion/stagger";
import Lottie from "@/components/lottie-animation";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const CoreFeatures = () => {

  return (
    <section className="md:pt-20 xl:pt-32 pt-12 md:pb-20 xl:pb-32 pb-12" id="core-features">
      <Container className="md:space-y-10 xl:space-y-2xl space-y-8">
        {/* Section Title */}
        <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between md:gap-8 gap-4">
          <div className="flex-1 max-w-[683px]">
            <AnimateOnView
              once
              blur
              className="md:mb-4 mb-1.5"
            >
              <Badge>
                Empieza aquí
              </Badge>
            </AnimateOnView>

            <AnimateOnView
              once
              blur
              delay={0.2}
              className="h2 md:mb-6 mb-3"
            >
              <h2>Empieza por saber dónde se fragmenta tu marca</h2>
            </AnimateOnView>

            <AnimateOnView
              once
              delay={0.3}
              className="text-lg"
            >
              Revisamos tu marca en cada punto de contacto y te mostramos, pieza por pieza, dónde se contradice y qué arreglar primero.
            </AnimateOnView>
          </div>

          <AnimateOnView
            once
            delay={0.4}
          >
            <Button asChild>
              <Link to="/audit-marca">
                Auditar mi marca
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
          </AnimateOnView>
        </div>

        <div>
          {/* Big Card */}
          <AnimateOnView
            once
            y={40}
            delay={0.5}
            className="rounded-2xl md:rounded-4xl p-6 md:p-12 lg:p-16 mb-4 overflow-hidden bg-black md:min-h-[597px] relative grid"
          >
            <div className="flex flex-col justify-between items-start h-full max-w-[427px]">
              <StaggerContainer>
                <AnimateOnView
                  once
                  blur
                  delay={0.3}
                >
                  <h4 className="h4 text-white mb-3 max-w-[400px]">
                    Brand Consistency Audit
                  </h4>
                </AnimateOnView>
                <AnimateOnView
                  once
                  delay={0.4}
                  blur
                >
                  <p className="text-muted mb-8 leading-relaxed">
                    [PRECIO] · entrega en [PLAZO]
                  </p>
                </AnimateOnView>
              </StaggerContainer>
              <AnimateOnView
                once
                delay={0.5}
              >
                <Button asChild>
                  <Link to="/audit-marca">
                    Ver qué incluye
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </Button>
              </AnimateOnView>
            </div>
            <AnimateOnView
              once
              delay={0.6}
              className="max-w-[300px] md:max-w-[414px] w-full aspect-[414/309] md:absolute right-10 bottom-10 mt-10 md:mt-0">
              <div className="w-full h-full bg-white rounded-2xl p-6 md:p-8 flex flex-col justify-center"><h3 className="h5 mb-4">Qué recibes</h3><ul className="space-y-3">{["Puntuación de consistencia por dimensión", "Hallazgos con captura, pieza por pieza", "Prioridades: qué arreglar primero", "3 recomendaciones estratégicas"].map(item => <li key={item} className="flex gap-2"><span className="text-primary">✓</span>{item}</li>)}</ul></div>
            </AnimateOnView>
          </AnimateOnView>

          {/* Small Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4">

            <AnimateOnView
              once
              y={40}
              delay={0.6}
              className="lg:col-span-7 col-span-1"
            >
              <Card className="h-full">
                <CardHeader className="flex justify-center items-center md:py-16 py-4 md:px-8 px-4">
                  <ul className="max-w-[298px] w-full space-y-4">{["Entrega en plazo", "5 hallazgos verificables", "Se descuenta del primer mes"].map(item => <li key={item} className="flex items-center gap-3"><span className="text-primary text-xl">✓</span>{item}</li>)}</ul>
                </CardHeader>
                <CardContent className="mt-6 p-2 max-w-[420px]">
                  <h3 className="h5 mb-2">
                    Garantías
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Entrega en plazo o es gratis · 5 hallazgos verificables o no pagas · Se descuenta de tu primer mes.
                  </p>
                </CardContent>
              </Card>
            </AnimateOnView>

            <AnimateOnView
              once
              y={40}
              delay={0.7}
              className="lg:col-span-5 col-span-1"
            >
              <Card className="h-full p-0">
                <CardHeader className="flex justify-center items-center">
                  <div aria-hidden="true">
                    <Lottie
                      animationData={settlements}
                      loop={true}
                    />
                  </div>
                </CardHeader>
                <CardContent className="pt-6 pb-10 px-6 max-w-[420px]">
                  <h3 className="h5 mb-2">
                    ¿Tu web tiene tráfico pero no convierte?
                  </h3>

                  <p className="text-muted-foreground leading-relaxed">
                    El CRO Audit te dice qué arreglar primero. Desde 450 €, en 72 h.
                  </p>
                  <Link to="/cro-audit" className="inline-block mt-4 font-medium">Ver CRO Audit →</Link>
                </CardContent>
              </Card>
            </AnimateOnView>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default CoreFeatures;

