import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/config/site";
import type { LandingContent } from "@/domain/types";
import { getLandingContentUseCase } from "@/infrastructure/container";
import { Footer } from "@/presentation/components/layout/Footer";
import { Navbar } from "@/presentation/components/layout/Navbar";
import { Audience } from "@/presentation/sections/Audience";
import { Contact } from "@/presentation/sections/Contact";
import { FaqList } from "@/presentation/sections/FaqList";
import { Features } from "@/presentation/sections/Features";
import { FinalCta } from "@/presentation/sections/FinalCta";
import { Hero } from "@/presentation/sections/Hero";
import { Pricing } from "@/presentation/sections/Pricing";
import { ProductShowcase } from "@/presentation/sections/ProductShowcase";
import { Steps } from "@/presentation/sections/Steps";

/** Datos estructurados para que los buscadores entiendan el producto, sus precios y las preguntas. */
function structuredData({ plans, faqs }: LandingContent) {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: SITE_NAME,
        url: SITE_URL,
        description: SITE_DESCRIPTION,
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        offers: plans.map((plan) => ({ "@type": "Offer", name: plan.name, price: plan.monthlyPrice ?? 0, priceCurrency: "EUR" })),
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: { "@type": "Answer", text: faq.answer },
        })),
      },
    ],
  };
}

export default async function Home() {
  const content = await getLandingContentUseCase.execute();

  return (
    <>
      <a href="#content" className="sr-only z-50 rounded-full bg-ink px-5 py-3 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
        Skip to content
      </a>
      <Navbar links={content.navigation} />
      <main id="content">
        <Hero />
        <Audience audiences={content.audiences} />
        <Features features={content.features} />
        <ProductShowcase views={content.views} />
        <Steps steps={content.steps} />
        <Pricing plans={content.plans} limits={content.planLimits} />
        <FaqList faqs={content.faqs} />
        <FinalCta />
        <Contact />
      </main>
      <Footer columns={content.footer} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData(content)).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
