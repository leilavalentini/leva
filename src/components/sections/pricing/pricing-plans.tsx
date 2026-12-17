import Container from "@/components/container";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AnimateOnView } from "@/components/ui/motion/animate-on-view";
import { Badge } from "@/components/ui/badge";
import { ArrowRight, CircleCheck, CircleX } from "lucide-react";
import { Link } from "react-router-dom";

export interface StudioPlan {
  name: string; price: string; description: string; features: string[]; notIncluded?: string[]; highlighted?: boolean; buttonLink: string; buttonText?: string;
}
interface PricingPlansProps { isAnnual?: boolean; setIsAnnual?: (value: boolean) => void; plans?: StudioPlan[]; }
export const monthlyPlans: StudioPlan[] = [
 { name: "Web Growth", price: "desde [PRECIO]/mes", description: "[HORAS / MES]", features: ["Implementación del Top 10 del audit", "Iteraciones de conversión (CRO)", "Landings nuevas", "Branding aplicado a la web"], notIncluded: ["Estrategia de marca y manual", "Piezas para redes", "Video"], buttonLink: "/audit-marca" },
 { name: "Partner", price: "desde [PRECIO]/mes", description: "Marca + web + sesión estratégica mensual", features: ["Todo Web Growth y Brand Care", "Sesión estratégica mensual", "Prioridades definidas contigo"], notIncluded: ["Video"], highlighted: true, buttonLink: "/audit-marca" },
 { name: "Brand Care", price: "desde [PRECIO]/mes", description: "[HORAS / MES]", features: ["Comunicaciones y colaterales", "Branding aplicado", "Piezas para redes", "Mantenimiento del manual"], notIncluded: ["Implementación y CRO en la web", "Landings nuevas", "Video"], buttonLink: "/audit-marca" },
];

const PricingPlans = ({ plans = monthlyPlans }: PricingPlansProps) => {



  return (
    <section className="relative z-20 md:pb-20 xl:pb-32 pb-12">
      <Container>
        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {plans.map((plan, index) => (
            <AnimateOnView
              key={plan.name}
              once
              y={40}
              delay={index * 0.1}
            >
              <Card className={`h-full flex flex-col transition-all bg-white p-0 ${plan.highlighted ? "border-primary border-2 shadow-lg" : "md:border-0 border border-border"}`}>
                <CardHeader className="space-y-4 px-6 pt-6 pb-[30px]">
                  {plan.highlighted && <Badge className="w-fit">Recomendado</Badge>}
                  <CardTitle className="h4">{plan.name}</CardTitle>
                  <div className="space-y-3">
                    <p className="h4 text-foreground">{plan.price}</p>
                    <CardDescription className="">
                      {plan.description}
                    </CardDescription>
                  </div>
                </CardHeader>
                <CardContent className="bg-card p-6 flex-1 flex flex-col justify-between md:rounded-sm rounded">
                  <div className="mb-6">
                    <h3 className="text-lg font-medium mb-4">Incluye</h3>
                    <ul className="space-y-[14px] flex-1">
                      {plan.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-start gap-2.5">
                          <CircleCheck className="w-5 h-5 mt-1 text-[#16A34A] shrink-0" />
                          <span className="md:text-lg text-base text-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    {plan.notIncluded && plan.notIncluded.length > 0 && (
                      <>
                        <h3 className="text-lg font-medium mt-6 mb-4">No incluye</h3>
                        <ul className="space-y-[14px]">
                          {plan.notIncluded.map((item) => (
                            <li key={item} className="flex items-start gap-2.5">
                              <CircleX className="w-5 h-5 mt-1 text-[#E0245E] shrink-0" />
                              <span className="md:text-lg text-base text-muted-foreground">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </>
                    )}
                  </div>
                  <Button
                    variant={plan.highlighted ? "default" : "white"}
                    className="w-full"
                    asChild
                  >
                    <Link to={plan.buttonLink}>
                      {plan.buttonText || "Empezar con un audit"} <ArrowRight className="w-4 h-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </AnimateOnView>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default PricingPlans;

