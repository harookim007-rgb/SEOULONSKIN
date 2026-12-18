import Navigation from "@/components/Navigation";
import BeautyConsultation from "@/components/BeautyConsultation";
import HomeBlocks from "@/components/home/HomeBlocks";
import BrandStage from "@/components/home/BrandStage";
import Footer from "@/components/Footer";
import FloatingButtons from "@/components/FloatingButtons";
import SEO from "@/components/SEO";
import { useSiteSettings } from "@/hooks/useSiteSettings";
import { useDesign } from "@/hooks/useDesign";
import { STORE_TITLE } from "@/lib/shop";

const Index = () => {
  const { metaTitle, metaDescription, ogImage } = useSiteSettings();
  const { home } = useDesign();
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "SEOUL ON SKIN",
      url: "https://youthroom.shop",
      logo: "https://youthroom.shop/logo.png",
      sameAs: [],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "SEOUL ON SKIN",
      url: "https://youthroom.shop",
      potentialAction: {
        "@type": "SearchAction",
        target: "https://youthroom.shop/products?q={search_term_string}",
        "query-input": "required name=search_term_string",
      },
    },
  ];

  return (
    <div
      className="min-h-[100dvh] overflow-x-hidden relative"
      style={{
        background:
          "linear-gradient(180deg, hsl(var(--sky-soft)) 0%, hsl(var(--background)) 28%, hsl(var(--background)) 70%, hsl(var(--primary-soft)) 100%)",
      }}
    >
      <SEO
        title={metaTitle || STORE_TITLE}
        description={metaDescription || "SEOUL ON SKIN — Seoul's beauty, on your skin. A K-Beauty cosmetic shop selling curated Korean skincare, makeup, hair and body care at honest prices, shipped worldwide."}
        path="/"
        image={ogImage || undefined}
        jsonLd={jsonLd}
      />
      <Navigation />
      <BrandStage />
      <HomeBlocks blocks={home.blocks} />

      <Footer />
      <BeautyConsultation mode="modal" />
      <FloatingButtons />
    </div>
  );
};

export default Index;
