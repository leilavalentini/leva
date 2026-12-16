import Container from "@/components/container";
import Layout from "@/components/layout";
import LegalHero from "@/components/sections/legal/hero";
import SEO from "@/components/seo";
import { appConfig } from "@/utils/app-config";

const PrivacyPolicyPage = () => {

    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": `Privacidad | ${appConfig.name}`,
        "description": `${appConfig.description}`,
        "url": `${appConfig.url}/privacy-policy`
    };

    return (
        <>
            <SEO
                title={`Privacidad | ${appConfig.name}`}
                description={`${appConfig.description}`}
                canonicalUrl={`/privacy-policy`}
                ogType="website"
                jsonLd={jsonLd}
            />
            <Layout>
                <LegalHero
                    title={`Privacidad`}
                    description={`Privacidad | Leva - Legal`}
                />
                <section>
                    <Container className="flex flex-col lg:flex-row justify-center md:gap-10 gap-6 py-[60px]">
                        {/* Main Content Column */}
                        <article className="max-w-[1030px] prose prose-lg">
                            <p className="lead text-xl text-muted-foreground mb-8">[POLÍTICA DE PRIVACIDAD]</p>
                        </article>
                    </Container>
                </section>
            </Layout>
        </>
    )
}

export default PrivacyPolicyPage;