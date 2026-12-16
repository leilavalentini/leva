import Container from "@/components/container";
import Layout from "@/components/layout";
import LegalHero from "@/components/sections/legal/hero";
import SEO from "@/components/seo";
import { appConfig } from "@/utils/app-config";

const TermsAndConditionPage = () => {

    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": `Términos y condiciones | ${appConfig.name}`,
        "description": `${appConfig.description}`,
        "url": `${appConfig.url}/terms-&-condition`
    };

    return (
        <>
            <SEO
                title={`Términos y condiciones | ${appConfig.name}`}
                description={appConfig.description}
                canonicalUrl={`/terms-&-condition`}
                ogType="website"
                jsonLd={jsonLd}
            />
            <Layout>
                <LegalHero
                    title={`Términos y condiciones`}
                    description={`Términos y condiciones | Leva - Legal`}
                />
                <section>

                    <Container className="flex flex-col lg:flex-row justify-center md:gap-10 gap-6 py-[60px]">
                        {/* Main Content Column */}
                        <article className="max-w-[1030px] prose prose-lg">
                            <p className="lead text-xl text-muted-foreground mb-8">[TÉRMINOS Y CONDICIONES]</p>
                        </article>
                    </Container>
                </section>
            </Layout>
        </>
    )
}

export default TermsAndConditionPage;