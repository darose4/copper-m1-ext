import { HeroSection } from "@/components/copper/hero-section";
import { PlusSection } from "@/components/copper/plus-section";
import { PrivacySection } from "@/components/copper/privacy-section";
import { ProductsSection } from "@/components/copper/products-section";
import { ShowcaseSection } from "@/components/copper/showcase-section";
import { SiteFooter } from "@/components/copper/site-footer";
import { SiteHeader } from "@/components/copper/site-header";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <HeroSection />
        <ProductsSection />
        <ShowcaseSection />
        <PlusSection />
        <PrivacySection />
      </main>
      <SiteFooter />
    </>
  );
}
