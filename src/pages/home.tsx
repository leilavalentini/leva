import Layout from "@/components/layout";
import Features from "@/components/sections/home/features";
import Hero from "@/components/sections/home/hero";
import SEO from "@/components/seo";
import { appConfig } from "@/utils/app-config";
import { lazy, Suspense, useRef } from "react";

// Lazy load below-the-fold components for code splitting
const Plans = lazy(() => import("@/components/sections/home/plans"));
const BusinessAccount = lazy(() => import("@/components/sections/home/business-account"));
const CoreFeatures = lazy(() => import("@/components/sections/home/core-features"));
const CEOProfile = lazy(() => import("@/components/sections/company/ceo-profile"));
const MobileApp = lazy(() => import("@/components/sections/home/mobile-app"));
const SecurityCompliance = lazy(() => import("@/components/sections/home/security-compliance"));
const Testimonials = lazy(() => import("@/components/sections/home/testimonials"));

const Home = () => {
  const heroRef = useRef<HTMLElement>(null);
  const metaTitle = "Leva — De marca fragmentada a marca reconocible";
  const metaDescription = "Leva diseña, ordena y mantiene tu marca y tu web como un solo sistema.";
  const jsonLd = { "@context": "https://schema.org", "@type": "ProfessionalService", name: appConfig.name, description: appConfig.description, url: appConfig.url };

  return (
    <>
      <SEO
        title={metaTitle}
        description={metaDescription}
        canonicalUrl="/"
        ogType="profile"
        jsonLd={jsonLd}
      />
      <Layout>
        <Hero heroRef={heroRef} />
        <Features heroRef={heroRef} />
        <Suspense fallback={null}>
          <SecurityCompliance />
          <BusinessAccount />
          <CoreFeatures />
          <Plans />
          <MobileApp />
          <Testimonials />
          <CEOProfile />
        </Suspense>
      </Layout>
    </>
  );
};

export default Home;
