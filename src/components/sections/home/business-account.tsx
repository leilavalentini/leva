import insights from "@/assets/lottie/insights.json";
import settled from "@/assets/lottie/settled.json";
import sheild from "@/assets/lottie/sheild.json";
import Container from "@/components/container";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AnimateOnView } from "@/components/ui/motion/animate-on-view";
import { StaggerContainer } from "@/components/ui/motion/stagger";
import { AnimatePresence, motion } from "framer-motion";
import Lottie from "@/components/lottie-animation";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

const BusinessAccount = () => {
  const [activeTab, setActiveTab] = useState(0);

  const tabs = [
    {
      icon: "/images/icons/bank.svg",
      title: "Diagnosticar",
      badge: "Paso 01",
      heading: "Primero, saber dónde se fragmenta tu marca",
      description: "Auditamos tu marca y tu web punto por punto, con hallazgos verificables.",
      lottie: insights,
      image: "/animations/leva-diagnostico.svg",
      link: "/audit-marca",
    },
    {
      icon: "/images/icons/growth-arrow.svg",
      title: "Construir",
      badge: "Paso 02",
      heading: "Construimos tu sistema mínimo",
      description: "Estrategia, manual y aplicaciones clave: lo mínimo que funciona, en los primeros 3 meses.",
      lottie: sheild,
      link: "/#planes",
    },
    {
      icon: "/images/icons/globe.svg",
      title: "Sostener",
      badge: "Paso 03",
      heading: "Lo sostenemos y lo escalamos, mes a mes",
      description: "Cada mes aplicamos, ajustamos y hacemos crecer el sistema con tu negocio.",
      lottie: settled,
      link: "/#planes",
    },
  ];

  return (
    <section className="md:pt-20 xl:pt-32 pt-12 md:pb-20 xl:pb-32 pb-12" id="modelo">
      <Container className="space-y-2xl">
        <StaggerContainer className="max-w-[683px]">
          <AnimateOnView blur className="mb-4"><Badge>Cómo funciona</Badge></AnimateOnView>
          <AnimateOnView blur delay={0.1}><h2 className="h2 mb-6">Ayudamos a las marcas que todavía no tienen su estrategia y ecosistema definido.</h2></AnimateOnView>
          <AnimateOnView delay={0.2}><p className="text-lg">Estrategia y aplicaciones conectadas en un solo sistema que crece con tu negocio.</p></AnimateOnView>
        </StaggerContainer>
        {/* Top Tabs Section */}
        <div className="flex justify-center w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="w-full grid grid-cols-1 md:grid-cols-3 gap-2 p-1 bg-[#F5F5F7] rounded-[16px]"
          >
            {tabs.map((tab, index) => {
              const isActive = activeTab === index;
              return (
                <button
                  key={index}
                  onClick={() => setActiveTab(index)}
                  aria-pressed={isActive}
                  className={`
                    flex items-center gap-4 p-[10px] rounded-[12px] transition-all duration-300 w-full justify-start
                    ${isActive
                      ? "bg-white shadow-sm text-foreground"
                      : "bg-transparent text-muted-foreground hover:bg-white/50"
                    }
                  `}
                >
                  <div className="shrink-0 w-10 h-10">
                    <img
                      src={tab.icon}
                      alt=""
                      width="40"
                      height="40"
                      loading="lazy" />
                  </div>
                  <span className="font-medium">{tab.title}</span>
                </button>
              );
            })}
          </motion.div>
        </div>

        {/* Main Content Section */}
        <div className="flex flex-col md:flex-row justify-between md:items-center gap-12 lg:gap-16">
          {/* Left Side - Text Content */}
          <div className="flex flex-col md:max-w-[366px]">
            <AnimatePresence mode="wait">
              <StaggerContainer
                key={activeTab}
                className="flex flex-col"
              >
                <AnimateOnView
                  once
                  blur
                  className="md:mb-4 mb-1.5">
                  <Badge variant="default" className="text-sm">
                    {tabs[activeTab].badge}
                  </Badge>
                </AnimateOnView>

                <AnimateOnView
                  once
                  blur
                  delay={0.2}
                >
                  <h2 className="h4 md:mb-5 mb-3">
                    {tabs[activeTab].heading}
                  </h2>
                </AnimateOnView>

                <AnimateOnView
                  once
                  blur
                  delay={0.4}
                >
                  <p className="text-lg md:mb-10 mb-4">
                    {tabs[activeTab].description}
                  </p>
                </AnimateOnView>

                <AnimateOnView
                  once
                  delay={0.6}
                >
                  <Button asChild>
                    <Link to={tabs[activeTab].link}>
                      {activeTab === 0 ? "Auditar mi marca" : "Ver planes"}
                      <ArrowRight className="w-5 h-5" />
                    </Link>
                  </Button>
                </AnimateOnView>
              </StaggerContainer>
            </AnimatePresence>
          </div>

          {/* Right Side - Card Illustration */}
          <div className="relative flex items-center justify-center md:min-h-[524px] p-4 max-w-[691px] w-full bg-card rounded-4xl">

            {/* Prominent Black Card - Foreground */}
            <AnimatePresence mode="wait">
              <div key={activeTab} aria-hidden="true">
                {tabs[activeTab].image ? <img src={tabs[activeTab].image} alt="Diagnóstico de consistencia: las dimensiones de la marca se alinean" className="w-full h-auto" width="1264" height="1047" /> : <Lottie key={activeTab} animationData={tabs[activeTab].lottie} loop={true} />}
              </div>
            </AnimatePresence>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default BusinessAccount;

