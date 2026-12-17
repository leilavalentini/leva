import Container from "@/components/container";
import Layout from "@/components/layout";
import SEO from "@/components/seo";
import PricingPlans, { StudioPlan } from "@/components/sections/pricing/pricing-plans";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import FeatureCard from "@/components/ui/feature-card";
import { Image as ImageIcon, Megaphone, MessageCircle, Palette, PenTool, Type } from "lucide-react";
import { AnimateOnView } from "@/components/ui/motion/animate-on-view";
import { StaggerContainer } from "@/components/ui/motion/stagger";
import { ArrowRight, Check } from "lucide-react";
import { Link } from "react-router-dom";

const brandChecks = ["Puntuación de consistencia por dimensión", "Hallazgos con captura, pieza por pieza", "Prioridades: qué arreglar primero", "3 recomendaciones estratégicas", "Un link abrible, no un PDF."];
const croChecks = ["Victorias rápidas en la primera pantalla", "Puntuaciones por área", "Top 10 priorizado por impacto", "Un link abrible, no un PDF."];
const croPlans: StudioPlan[] = [
  { name: "Nivel 1", description: "[NOMBRE] · Diagnóstico", price: "450 €", features: ["Entrega en 72 h", "Puntuación UX y conversión", "Top 10 de problemas priorizados", "Victorias rápidas primero"], buttonText: "Elegir nivel 1", buttonLink: "/contact" },
  { name: "Nivel 2", description: "[NOMBRE] · + Arquitectura", price: "600 €", features: ["Todo el nivel 1", "Arquitectura de conversión recomendada"], highlighted: true, buttonText: "Elegir nivel 2", buttonLink: "/contact" },
  { name: "Nivel 3", description: "[NOMBRE] · + Benchmark", price: "700 €", features: ["Todo el nivel 2", "Comparación con tu competencia", "Dirección de arte"], buttonText: "Elegir nivel 3", buttonLink: "/contact" },
];
const brandFit = [
  { title: "Tienes", items: ["Una marca activa con web y redes", "Piezas hechas por distintas personas o herramientas", "La sensación de que tu marca no se ve profesional"] },
  { title: "Qué hago", items: ["Reviso cada punto de contacto público", "Comparo logo, color, tipografía, tono, mensaje e imagen", "Priorizo y recomiendo con criterio estratégico"] },
  { title: "No incluye", items: ["Rediseño de piezas", "Creación de logo o manual", "Implementación: eso es el plan mensual"] },
];
const croFit = [
  { title: "Tienes", items: ["Una web con tráfico", "Pocas consultas, ventas o reservas", "Dudas sobre qué cambiar primero"] },
  { title: "Qué hago", items: ["Analizo UX, estructura y conversión", "Priorizo por impacto y esfuerzo", "Te entrego qué arreglar y en qué orden"] },
  { title: "No incluye", items: ["Rediseño ni mockups: diagnostica, no rediseña", "Implementación: eso es Web Growth", "Copywriting"] },
];
const brandSteps = [
  { title: "1 Completas un formulario", text: "Tu web y tus redes, y si quieres un PDF tuyo. Un minuto." },
  { title: "2 Analizamos tu marca", text: "Captura y revisión de cada punto de contacto." },
  { title: "3 Recibes tu dashboard", text: "En [PLAZO], con los hallazgos y las prioridades." },
  { title: "4 Decides el siguiente paso", text: "Si sigues con Leva, el audit se descuenta de tu primer mes." },
];
const croSteps = [
  { title: "1 Eliges el nivel", text: "Y nos pasas la URL." },
  { title: "2 Analizamos tu web", text: "Revisión de UX, estructura y conversión." },
  { title: "3 Recibes tu dashboard", text: "En 72 h, con las victorias rápidas primero." },
  { title: "4 Decides el siguiente paso", text: "Si sigues con Leva, se descuenta de tu primer mes." },
];
const sectionStyle = "md:pt-20 xl:pt-32 pt-12 md:pb-20 xl:pb-32 pb-12";
const Header = ({ badge, title }: { badge: string; title: string }) => <StaggerContainer className="max-w-[683px] mb-10"><AnimateOnView blur className="mb-4"><Badge>{badge}</Badge></AnimateOnView><AnimateOnView blur delay={0.1}><h2 className="h2">{title}</h2></AnimateOnView></StaggerContainer>;

const AuditPage = ({ cro = false }: { cro?: boolean }) => {
  const badge = cro ? "CRO Audit" : "Brand Consistency Audit";
  const heading = cro ? "Descubre por qué tu web no convierte y qué arreglar primero." : "Descubre dónde se fragmenta tu marca, pieza por pieza.";
  const description = cro ? "Un diagnóstico de conversión con hallazgos verificables y prioridades claras. Empezamos por las victorias rápidas." : "Revisamos tu marca en cada punto de contacto y te entregamos un diagnóstico claro: qué se contradice, qué cuesta reconocerte y qué arreglar primero.";
  const primaryLabel = cro ? "Auditar mi web" : "Auditar mi marca";
  const sample = cro ? "Dashboard CRO · Fuerteventura Surfskate" : "Dashboard del audit de marca · [MUESTRA]";
  return <>
    <SEO title={`${badge} — Leva`} description={description} canonicalUrl={cro ? "/cro-audit" : "/audit-marca"} />
    <Layout cta={{ heading: cro ? "Descubre qué frena tu web." : "Empieza por saber dónde se fragmenta tu marca.", primaryLabel, primaryLink: "/contact", secondaryText: cro ? "¿El problema empieza antes, en tu marca? Mira el Brand Consistency Audit →" : "¿Tu web no convierte? Mira el CRO Audit →", secondaryLink: cro ? "/audit-marca" : "/cro-audit" }}>
      <section className="relative bg-black overflow-hidden banner-top-padding md:pb-20 lg:pb-24 pb-[60px]">
        <Container className="relative z-10">
          <StaggerContainer className="flex justify-center mb-4 md:mb-8"><AnimateOnView><Badge variant="color">{badge}</Badge></AnimateOnView></StaggerContainer>
          <AnimateOnView blur delay={0.2} className="text-center max-w-3xl mx-auto lg:mb-10 md:mb-8 mb-4"><h1 className="h1 text-white">{heading}</h1></AnimateOnView>
          <AnimateOnView delay={0.3} className="text-center max-w-3xl mx-auto text-lg text-muted mb-8"><p>{description}</p><p className="text-white mt-6">{cro ? "Desde 450 € · entrega en 72 h" : "[PRECIO] · entrega en [PLAZO]"}</p></AnimateOnView>
          <StaggerContainer className="flex flex-col sm:flex-row items-center justify-center gap-4"><AnimateOnView delay={0.4}><Button asChild><Link to="/contact">{primaryLabel}<ArrowRight className="w-5 h-5" /></Link></Button></AnimateOnView><AnimateOnView delay={0.5}><Button variant="outline" asChild><Link to={`${cro ? "/cro-audit" : "/audit-marca"}#muestra`}>Ver un audit real</Link></Button></AnimateOnView></StaggerContainer>
        </Container>
      </section>
      {cro ? <section className="md:pt-20 xl:pt-32 pt-12"><Container><Header badge="CRO Audit" title="Elige el nivel" /></Container><PricingPlans plans={croPlans} /><Container><p className="text-center text-muted-foreground mb-12">Niveles a confirmar.</p></Container></section> : <section className={sectionStyle}><Container><Header badge="Qué revisamos" title="Qué revisamos" /><div className="grid grid-cols-1 xs:grid-cols-2 md:grid-cols-3 gap-4">{["Logo", "Color", "Tipografía", "Tono", "Mensaje", "Imagen"].map((title, i) => <AnimateOnView key={title} y={40} delay={i * 0.1}><FeatureCard title={title} icon={[PenTool, Palette, Type, MessageCircle, Megaphone, ImageIcon][i]} description="En web, redes, LinkedIn, presentaciones y email." /></AnimateOnView>)}</div></Container></section>}
      <section id="muestra" className={sectionStyle}>
        <Container><Header badge="Qué recibes" title="Qué recibes" />
          <AnimateOnView y={40} className="rounded-2xl md:rounded-4xl p-6 md:p-12 lg:p-16 overflow-hidden bg-black md:min-h-[597px] relative grid">
            <div className="flex flex-col md:flex-row items-center justify-between gap-10">
              <div className="w-full md:w-1/2 aspect-[414/309] rounded-2xl bg-[#F4F4F7] flex items-center justify-center p-8 text-center text-muted-foreground">{sample}</div>
              <div className="w-full md:w-1/2 max-w-[414px] rounded-2xl bg-white p-6 md:p-8"><h3 className="h5 mb-6">{badge}</h3><ul className="space-y-4">{(cro ? croChecks : brandChecks).map(item => <li key={item} className="flex items-start gap-3"><Check className="w-5 h-5 text-primary shrink-0 mt-1" /><span>{item}</span></li>)}</ul></div>
            </div>
          </AnimateOnView>
        </Container>
      </section>
      <section className={sectionStyle}><Container><Header badge="¿Es para ti?" title="¿Es para ti?" /><div className="grid grid-cols-1 md:grid-cols-3 gap-6">{(cro ? croFit : brandFit).map((item, i) => <AnimateOnView key={item.title} delay={i * 0.1}><Card className={`h-full p-[30px] hover:scale-[0.9] hover:bg-revio-light-pink transition-all ${i === 1 ? "bg-revio-light-pink" : ""}`}><CardContent className="flex flex-col justify-between gap-y-[100px] h-full"><h3 className="h5 max-w-[235px]">{item.title}</h3><ul className="space-y-4">{item.items.map(text => <li key={text}>{text}</li>)}</ul></CardContent></Card></AnimateOnView>)}</div></Container></section>
      <section className="md:pt-20 xl:pt-32 pt-12 bg-black md:pb-20 xl:pb-32 pb-12"><Container className="flex flex-col md:flex-row justify-between md:gap-10 xl:gap-2xl gap-8"><StaggerContainer className="flex flex-col lg:max-w-[507px]"><AnimateOnView blur className="mb-4"><Badge variant="secondary">Cómo funciona</Badge></AnimateOnView><AnimateOnView blur delay={0.2} className="mb-6"><h2 className="h2 text-white">Cómo funciona</h2></AnimateOnView><StaggerContainer className="flex flex-col md:gap-6 gap-4 mb-10 max-w-[459px]">{(cro ? croSteps : brandSteps).map((step, i) => <AnimateOnView key={step.title} blur delay={0.3 + i * 0.1} className="flex gap-4"><Check className="w-6 h-6 text-white shrink-0 mt-1" /><div><h3 className="text-lg text-white mb-2">{step.title}</h3><p className="text-muted">{step.text}</p></div></AnimateOnView>)}</StaggerContainer><AnimateOnView><Button asChild><Link to="/contact">{primaryLabel}<ArrowRight className="w-5 h-5" /></Link></Button></AnimateOnView></StaggerContainer><AnimateOnView delay={0.6} className="w-full md:max-w-[434px] aspect-[434/645] bg-[#F4F4F7] rounded-3xl flex items-center justify-center text-center text-muted-foreground p-8">{sample}</AnimateOnView></Container></section>
      <section className={sectionStyle}><Container><AnimateOnView delay={0.3} className="p-[27px] bg-revio-light-green flex flex-col md:flex-row items-center justify-center gap-3"><p className="text-foreground text-lg text-center md:text-left">{cro ? "72 h o es gratis" : "Entrega en plazo o es gratis"} · 5 hallazgos verificables o no pagas · Se descuenta de tu primer mes si sigues con Leva</p><Button className="bg-foreground text-background hover:bg-foreground/90" asChild><Link to="/#planes">Ver planes<ArrowRight className="w-5 h-5" /></Link></Button></AnimateOnView></Container></section>
    </Layout>
  </>;
};
export default AuditPage;
