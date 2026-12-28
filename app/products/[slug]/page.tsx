import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Sparkles,
  Layers,
  Scissors,
  Tag,
} from "lucide-react";
import { products, getProductBySlug } from "@/lib/products";
import CTASection from "@/components/CTASection";

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product Not Found" };
  return {
    title: `${product.name} — Custom Garment Branding`,
    description: product.heroDescription,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const related = products
    .filter((p) => p.slug !== product.slug)
    .slice(0, 3);

  return (
    <>
      {/* Colorful Product Hero */}
      <section
        className="relative py-14 sm:py-22 border-b-[3px] border-navy overflow-hidden"
        style={{ backgroundColor: product.accentColor, color: product.textColor }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-navy font-ui text-xs sm:text-sm font-extrabold border-2 border-navy shadow-studio-sm hover:bg-yellow transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            All Products
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span
                className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full font-ui text-xs font-extrabold uppercase tracking-wider border-2 border-navy"
                style={{
                  backgroundColor: product.badgeColor,
                  color: product.badgeTextColor,
                }}
              >
                <Sparkles className="w-3.5 h-3.5" />
                MOQ {product.moq} • Lead Time {product.leadTime}
              </span>

              <h1 className="font-display font-bold text-5xl sm:text-6xl lg:text-7xl leading-[0.95] tracking-tight">
                {product.name}
              </h1>

              <p className="font-display font-semibold text-xl sm:text-2xl opacity-95">
                {product.tagline}
              </p>

              <p className="text-base sm:text-lg leading-relaxed opacity-90 max-w-xl">
                {product.heroDescription}
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href={`/quote?product=${encodeURIComponent(product.name)}`}
                  className="inline-flex items-center gap-2 px-7 py-4 rounded-full bg-navy text-white font-ui text-sm sm:text-base font-extrabold border-2 border-navy shadow-studio hover:bg-yellow hover:text-navy transition-colors"
                >
                  Quote {product.shortName}
                  <ArrowUpRight className="w-5 h-5" />
                </Link>
                <Link
                  href="/customization"
                  className="inline-flex items-center gap-2 px-6 py-4 rounded-full bg-white text-navy font-ui text-sm sm:text-base font-extrabold border-2 border-navy shadow-studio-sm hover:bg-cream transition-colors"
                >
                  See Finishes
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full rounded-[2.5rem] overflow-hidden border-[3px] border-navy shadow-studio-lg bg-white">
                <Image
                  src={product.image}
                  alt={product.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* Highlight Specs Row */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-12">
            {product.highlights.map((h) => (
              <div
                key={h.label}
                className="rounded-2xl bg-white text-navy border-2 border-navy shadow-studio-sm p-4 sm:p-5"
              >
                <p className="font-ui text-xs font-bold uppercase tracking-wider text-navy/60">
                  {h.label}
                </p>
                <p className="font-display font-bold text-xl sm:text-2xl mt-1">
                  {h.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Deep Spec Cards */}
      <section className="py-16 sm:py-24 bg-cream border-b-[3px] border-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Materials */}
            <div className="rounded-[2rem] bg-white border-[3px] border-navy shadow-studio p-7 sm:p-8">
              <div className="flex items-center gap-3 mb-5">
                <span className="w-12 h-12 rounded-xl bg-electric text-white border-2 border-navy flex items-center justify-center">
                  <Layers className="w-6 h-6" />
                </span>
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-navy">
                  Material Options
                </h2>
              </div>
              <ul className="space-y-3">
                {product.materials.map((m) => (
                  <li key={m} className="flex items-center gap-3 text-navy/85 font-medium">
                    <CheckCircle2 className="w-5 h-5 text-electric shrink-0" />
                    {m}
                  </li>
                ))}
              </ul>
            </div>

            {/* Finishing */}
            <div className="rounded-[2rem] bg-white border-[3px] border-navy shadow-studio p-7 sm:p-8">
              <div className="flex items-center gap-3 mb-5">
                <span className="w-12 h-12 rounded-xl bg-orange text-white border-2 border-navy flex items-center justify-center">
                  <Scissors className="w-6 h-6" />
                </span>
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-navy">
                  Printing &amp; Finishing
                </h2>
              </div>
              <ul className="space-y-3">
                {product.finishing.map((f) => (
                  <li key={f} className="flex items-center gap-3 text-navy/85 font-medium">
                    <CheckCircle2 className="w-5 h-5 text-orange shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            {/* Applications */}
            <div className="rounded-[2rem] bg-white border-[3px] border-navy shadow-studio p-7 sm:p-8">
              <div className="flex items-center gap-3 mb-5">
                <span className="w-12 h-12 rounded-xl bg-pink text-white border-2 border-navy flex items-center justify-center">
                  <Tag className="w-6 h-6" />
                </span>
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-navy">
                  Ideal Applications
                </h2>
              </div>
              <ul className="space-y-3">
                {product.applications.map((a) => (
                  <li key={a} className="flex items-center gap-3 text-navy/85 font-medium">
                    <CheckCircle2 className="w-5 h-5 text-pink shrink-0" />
                    {a}
                  </li>
                ))}
              </ul>
            </div>

            {/* Customization */}
            <div className="rounded-[2rem] bg-white border-[3px] border-navy shadow-studio p-7 sm:p-8">
              <div className="flex items-center gap-3 mb-5">
                <span className="w-12 h-12 rounded-xl bg-green text-navy border-2 border-navy flex items-center justify-center">
                  <Sparkles className="w-6 h-6" />
                </span>
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-navy">
                  Customization Options
                </h2>
              </div>
              <ul className="space-y-3">
                {product.customization.map((c) => (
                  <li key={c} className="flex items-center gap-3 text-navy/85 font-medium">
                    <CheckCircle2 className="w-5 h-5 text-green shrink-0" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Product Gallery */}
      <section className="py-16 sm:py-24 bg-white border-b-[3px] border-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-navy mb-10">
            {product.name} <span className="text-electric">Gallery</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {product.galleryImages.map((img, i) => (
              <div
                key={i}
                className="relative aspect-[4/3] rounded-[2rem] overflow-hidden border-[3px] border-navy shadow-studio-sm bg-cream"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="py-16 sm:py-24 bg-cream border-b-[3px] border-navy">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4 mb-10">
            <h2 className="font-display font-bold text-3xl sm:text-5xl text-navy">
              Pair It With
            </h2>
            <Link
              href="/products"
              className="font-ui text-sm font-extrabold text-electric hover:underline inline-flex items-center gap-1"
            >
              View All <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((rel) => (
              <Link
                key={rel.slug}
                href={`/products/${rel.slug}`}
                className="group rounded-[2rem] border-[3px] border-navy shadow-studio p-5 flex flex-col justify-between transition-transform hover:-translate-y-1"
                style={{ backgroundColor: rel.accentColor, color: rel.textColor }}
              >
                <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden border-2 border-navy bg-white mb-4">
                  <Image
                    src={rel.image}
                    alt={rel.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <h3 className="font-display font-bold text-2xl">{rel.name}</h3>
                  <ArrowUpRight className="w-5 h-5 group-hover:rotate-45 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
