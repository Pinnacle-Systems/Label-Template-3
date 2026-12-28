import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import ProductShowcase from "@/components/ProductShowcase";
import InteractiveProducts from "@/components/InteractiveProducts";
import BrandImpact from "@/components/BrandImpact";
import WhyChooseUs from "@/components/WhyChooseUs";
import ManufacturingProcess from "@/components/ManufacturingProcess";
import Gallery from "@/components/Gallery";
import Industries from "@/components/Industries";
import CTASection from "@/components/CTASection";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";

export default function HomePage() {
  return (
    <>
      {/* Section 3: Hero */}
      <Hero />

      {/* Section 4: Moving Product Marquee */}
      <Marquee
        bgColor="#FFD84D"
        textColor="#191D35"
        accentColor="#FF4FA3"
        direction="left"
      />

      {/* Section 5: Asymmetrical Product Showcase */}
      <ProductShowcase />

      {/* Section 6: Interactive Product Experience */}
      <InteractiveProducts />

      {/* Secondary vibrant marquee divider */}
      <Marquee
        bgColor="#191D35"
        textColor="#FFFFFF"
        accentColor="#8BCF63"
        direction="right"
        size="md"
        items={[
          "CUSTOM FOILS",
          "PANTONE THREADS",
          "ECO COTTON",
          "ULTRA-HD DAMASK",
          "DIE-CUT TAGS",
          "HOLOGRAPHIC STICKERS",
        ]}
      />

      {/* Section 7: Brand Impact & Stats */}
      <BrandImpact />

      {/* Section 8: Why Choose Us */}
      <WhyChooseUs />

      {/* Section 9: Manufacturing Process Timeline */}
      <ManufacturingProcess />

      {/* Section 10: Editorial Masonry Gallery */}
      <Gallery />

      {/* Section 11: Industries */}
      <Industries />

      {/* Section 12: Creative CTA */}
      <CTASection />

      {/* Section 13: Testimonials Carousel (Editable Placeholders) */}
      <Testimonials />

      {/* Section 14: FAQ Accordion */}
      <FAQ />
    </>
  );
}
