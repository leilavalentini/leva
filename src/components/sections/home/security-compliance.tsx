import Container from "@/components/container";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AnimateOnView } from "@/components/ui/motion/animate-on-view";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const SecurityCompliance = () => {
  const features = [
    {
      title: "Tu marca se ve distinta en cada aplicación.",
      description: "Sin un manual, cada persona interpreta tu marca a su manera.",
      highlighted: false,
    },
    {
      title: "Tu logo lo hizo una IA, pero nadie decidió qué tiene que comunicar.",
      description: "Una pieza sin estrategia se ve bien sola y mal junto a las demás.",
      highlighted: true,
    },
    {
      title: "Tu web se ve bien, pero no responde al propósito o a la identidad de tu marca.",
      description: "Un diseño lindo no es lo mismo que una web que trabaja para tu negocio.",
      highlighted: false,
    },
  ];

  return (
    <section className="md:pt-20 xl:pt-32 pt-12 md:pb-20 xl:pb-32 pb-12" id="security-compliance">
      <Container className="md:space-y-10 xl:space-y-2xl space-y-8">
        {/* Section Title */}
        <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between md:gap-8 gap-4">
          <div className="flex-1 max-w-[683px]">
            <AnimateOnView
              once
              blur
              className="flex items-center gap-2 md:mb-4 mb-1.5"
            >
              <Badge>
                El problema
              </Badge>
            </AnimateOnView>

            <AnimateOnView
              once
              blur
              delay={0.1}
              className="h2"
            >
              <h2>Los clientes no confían en una marca que cambia cada vez que la ven.</h2>
            </AnimateOnView>
          </div>

          <AnimateOnView
            once
            delay={0.3}
          >
            <Button asChild>
              <Link to="/contact">
                Llamada de 30 minutos
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
          </AnimateOnView>
        </div>

        {/* Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20 md:mb-[120px]">
          {features.map((feature, index) => (
            <AnimateOnView
              key={index}
              once
              delay={index * 0.1}
            >

              <Card className={`h-full p-[30px] hover:scale-[0.9] hover:bg-revio-light-pink transition-all ${feature.highlighted ? "bg-revio-light-pink" : ""}`}>
                <CardContent className="flex flex-col justify-between gap-y-[100px] h-full">
                  <h3 className="h5 max-w-[235px]">
                    {feature.title}
                  </h3>
                  <p className="text-card-foreground">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            </AnimateOnView>
          ))}
        </div>

        {/* Bottom Banner */}
        <AnimateOnView
          once
          delay={0.3}
          className="p-[27px] bg-revio-light-green flex flex-col md:flex-row items-center justify-center gap-3"
        >
          <p className="text-foreground text-lg text-center md:text-left max-w-[400px] md:max-w-full">
            En Leva no vas a encontrar piezas de diseño aisladas, sino sistemas de marca con coherencia y estrategia.
          </p>
          <Button className="bg-foreground text-background hover:bg-foreground/90" asChild>
            <Link to="/#modelo">
              Ver cómo trabajamos
              <ArrowRight className="w-5 h-5" />
            </Link>
          </Button>
        </AnimateOnView>
      </Container>
    </section>
  );
};

export default SecurityCompliance;

