import Container from "@/components/container";
import Layout from "@/components/layout";
import LegalHero from "@/components/sections/legal/hero";
import SEO from "@/components/seo";
import { appConfig } from "@/utils/app-config";

const CookiePolicyPage = () => {

    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "name": `Cookies | ${appConfig.name}`,
        "description": `${appConfig.description}`,
        "url": `${appConfig.url}/cookie-policy`
    };

    return (
        <>
            <SEO
                title={`Cookies | ${appConfig.name}`}
                description={`${appConfig.description}`}
                canonicalUrl={`/cookie-policy`}
                ogType="website"
                jsonLd={jsonLd}
            />
            <Layout>
                <LegalHero
                    title={`Cookies`}
                    description={`${appConfig.description}`}
                />
                <section>
                    <Container className="flex flex-col lg:flex-row justify-center md:gap-10 gap-6 py-[60px]">
                        {/* Main Content Column */}
                        <article className="max-w-[1030px] prose prose-lg">
                            <p className="lead text-xl text-muted-foreground mb-8">[POLÍTICA DE COOKIES]</p>
                        </article>
                    </Container>
                </section>
            </Layout>
        </>
    )
}

export default CookiePolicyPage;