import Container from "@/components/container";
import { Badge } from "@/components/ui/badge";
import { AnimateOnView } from "@/components/ui/motion/animate-on-view";
import PricingPlans from "@/components/sections/pricing/pricing-plans";
const Plans = () => <section id="planes" className="md:pt-20 xl:pt-32 pt-12">
  <Container className="md:space-y-10 space-y-8 mb-10"><AnimateOnView className="max-w-[683px]"><Badge className="mb-4">Planes mensuales</Badge><h2 className="h2 mb-6">Tu sistema de marca, cada mes</h2><p className="text-lg">Los primeros 3 meses construyen tu sistema mínimo. Después, mes a mes, lo sostenemos y lo escalamos de acuerdo al crecimiento de tu negocio.</p></AnimateOnView></Container>
  <PricingPlans />
  <Container><AnimateOnView className="text-center text-muted-foreground mb-12">Sin video. Pausa o cancela cuando quieras después del mínimo de 3 meses.</AnimateOnView></Container>
</section>;
export default Plans;
