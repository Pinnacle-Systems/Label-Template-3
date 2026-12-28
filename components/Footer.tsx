"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Mail,
  Phone,
  MapPin,
  MessageCircle,
  Tag,
} from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { products } from "@/lib/products";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative bg-navy text-white overflow-hidden border-t-[3px] border-navy">
      {/* Top colorful stripe */}
      <div className="grid grid-cols-6 h-2.5 w-full">
        <div className="bg-electric" />
        <div className="bg-orange" />
        <div className="bg-yellow" />
        <div className="bg-pink" />
        <div className="bg-green" />
        <div className="bg-purple" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        {/* Large creative closing headline */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 pb-12 border-b border-white/15 flex flex-col lg:flex-row lg:items-end justify-between gap-8"
        >
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-yellow text-navy font-ui text-xs font-extrabold uppercase tracking-wider mb-5">
              <span className="w-2 h-2 rounded-full bg-pink" />
              Made to be stitched, stuck &amp; remembered
            </span>
            <h2 className="font-display font-bold text-4xl sm:text-6xl lg:text-7xl leading-[0.98] tracking-tight">
              BIG ENERGY IN{" "}
              <span className="text-yellow">EVERY</span>{" "}
              <span className="text-pink">SMALL</span>{" "}
              <span className="text-green">DETAIL.</span>
            </h2>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/quote"
              className="inline-flex items-center gap-2 px-6 py-4 rounded-full bg-orange text-white font-ui text-sm sm:text-base font-extrabold border-2 border-white/20 hover:bg-yellow hover:text-navy transition-colors"
            >
              Start Your Project
              <ArrowUpRight className="w-5 h-5" />
            </Link>
            <a
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-4 rounded-full bg-green text-navy font-ui text-sm sm:text-base font-extrabold hover:bg-white transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp Us
            </a>
          </div>
        </motion.div>

        {/* Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          {/* Brand */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <div className="w-11 h-11 rounded-xl bg-electric border-2 border-white/30 flex items-center justify-center">
                <Tag className="w-5 h-5 text-white -rotate-12" />
              </div>
              <span className="font-display font-bold text-2xl tracking-tight">
                Thread<span className="text-orange">Pop</span>
              </span>
            </Link>
            <p className="text-white/75 text-sm sm:text-base leading-relaxed max-w-sm">
              {siteConfig.description}
            </p>
            <div className="flex flex-wrap gap-2.5 pt-1">
              {[
                { label: "Instagram", href: siteConfig.social.instagram, bg: "#FF4FA3" },
                { label: "LinkedIn", href: siteConfig.social.linkedin, bg: "#315BFF" },
                { label: "Pinterest", href: siteConfig.social.pinterest, bg: "#FF6838" },
                { label: "Behance", href: siteConfig.social.behance, bg: "#8257E5" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-1.5 rounded-full font-ui text-xs font-bold text-white border border-white/20 hover:scale-105 transition-transform"
                  style={{ backgroundColor: s.bg }}
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          {/* Product links */}
          <div className="lg:col-span-3">
            <h3 className="font-display font-bold text-base uppercase tracking-wider text-yellow mb-4">
              Products
            </h3>
            <ul className="space-y-2.5 text-sm">
              {products.slice(0, 8).map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/products/${p.slug}`}
                    className="text-white/75 hover:text-yellow transition-colors inline-flex items-center gap-2"
                  >
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: p.accentColor }}
                    />
                    {p.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/products"
                  className="text-white font-bold hover:text-green inline-flex items-center gap-1 pt-1"
                >
                  View All 10 Categories
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Company links */}
          <div className="lg:col-span-2">
            <h3 className="font-display font-bold text-base uppercase tracking-wider text-pink mb-4">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { label: "Home", href: "/" },
                { label: "About Studio", href: "/about" },
                { label: "Industries", href: "/industries" },
                { label: "Customization", href: "/customization" },
                { label: "Get a Quote", href: "/quote" },
                { label: "Contact", href: "/contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/75 hover:text-pink transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-display font-bold text-base uppercase tracking-wider text-green mb-4">
              Get in Touch
            </h3>
            <div className="space-y-3 text-sm text-white/80">
              <a
                href={`mailto:${siteConfig.email}`}
                className="flex items-start gap-3 hover:text-yellow transition-colors"
              >
                <Mail className="w-4 h-4 text-yellow shrink-0 mt-0.5" />
                <span>{siteConfig.email}</span>
              </a>
              <a
                href={`tel:${siteConfig.phone.replace(/[^+\d]/g, "")}`}
                className="flex items-start gap-3 hover:text-pink transition-colors"
              >
                <Phone className="w-4 h-4 text-pink shrink-0 mt-0.5" />
                <span>{siteConfig.phone}</span>
              </a>
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-green shrink-0 mt-0.5" />
                <span>{siteConfig.address}</span>
              </div>
              <a
                href={siteConfig.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-green font-bold hover:underline pt-1"
              >
                <MessageCircle className="w-4 h-4" />
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
          <p>
            © {year} {siteConfig.name}. All rights reserved. Placeholder contact
            details editable in <code className="text-yellow">lib/site-config.ts</code>.
          </p>
          <p className="font-ui font-semibold">
            Crafted for creative fashion &amp; apparel brands worldwide.
          </p>
        </div>
      </div>
    </footer>
  );
}
