"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronDown,
  Menu,
  X,
  ArrowUpRight,
  Tag,
  Sparkles,
} from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { products } from "@/lib/products";

const hoverColors = [
  "#315BFF",
  "#FF6838",
  "#FF4FA3",
  "#8BCF63",
  "#8257E5",
  "#FFD84D",
];

export default function Header() {
  const pathname = usePathname();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setDropdownOpen(false);
  }, [pathname]);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md border-b-2 border-navy py-2.5"
          : "bg-white border-b-2 border-navy py-3.5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Animated Brand Logo */}
        <Link
          href="/"
          className="group flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-electric rounded-full"
        >
          <motion.div
            whileHover={{ rotate: -12, scale: 1.08 }}
            transition={{ type: "spring", stiffness: 400, damping: 16 }}
            className="w-10 h-10 rounded-xl bg-electric border-2 border-navy shadow-studio-sm flex items-center justify-center relative overflow-hidden"
          >
            <Tag className="w-5 h-5 text-white -rotate-12" />
            <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-yellow border border-navy" />
          </motion.div>
          <div className="flex flex-col leading-none">
            <span className="font-display font-bold text-xl sm:text-2xl tracking-tight text-navy flex items-center gap-1">
              Thread<span className="text-orange">Pop</span>
              <motion.span
                animate={{ rotate: [0, 15, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="inline-block w-2 h-2 rounded-full bg-pink mb-3"
              />
            </span>
            <span className="font-ui text-[10px] font-bold tracking-[0.16em] uppercase text-navy/60">
              Labels &amp; Tag Studio
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav
          className="hidden lg:flex items-center gap-1"
          aria-label="Primary navigation"
        >
          {siteConfig.nav.map((item, idx) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            const underlineColor = hoverColors[idx % hoverColors.length];

            if (item.hasDropdown) {
              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setDropdownOpen(true)}
                  onMouseLeave={() => setDropdownOpen(false)}
                >
                  <Link
                    href={item.href}
                    className="group relative inline-flex items-center gap-1.5 px-3.5 py-2 font-ui text-sm font-bold text-navy rounded-full hover:bg-cream transition-colors"
                  >
                    {item.label}
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        dropdownOpen ? "rotate-180 text-electric" : ""
                      }`}
                    />
                    <span
                      className="absolute left-3.5 right-3.5 bottom-1 h-[3px] rounded-full origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-200"
                      style={{
                        backgroundColor: underlineColor,
                        transform: isActive ? "scaleX(1)" : undefined,
                      }}
                    />
                  </Link>

                  <AnimatePresence>
                    {dropdownOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 12, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.97 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[640px]"
                      >
                        <div className="bg-white border-2 border-navy rounded-3xl shadow-studio-lg p-5">
                          <div className="flex items-center justify-between mb-3 pb-2.5 border-b-2 border-navy/10">
                            <span className="font-ui text-xs font-extrabold uppercase tracking-widest text-navy/60 inline-flex items-center gap-1.5">
                              <Sparkles className="w-3.5 h-3.5 text-orange" />
                              All 10 Label &amp; Branding Categories
                            </span>
                            <Link
                              href="/products"
                              className="font-ui text-xs font-extrabold text-electric hover:underline inline-flex items-center gap-1"
                            >
                              View All Products
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </Link>
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            {products.map((product) => (
                              <Link
                                key={product.slug}
                                href={`/products/${product.slug}`}
                                className="group/item flex items-center gap-3 p-2.5 rounded-2xl hover:bg-cream transition-colors border border-transparent hover:border-navy/15"
                              >
                                <span
                                  className="w-9 h-9 rounded-xl border-2 border-navy shrink-0 flex items-center justify-center font-display font-bold text-xs transition-transform group-hover/item:rotate-6 group-hover/item:scale-105"
                                  style={{
                                    backgroundColor: product.accentColor,
                                    color: product.textColor,
                                  }}
                                >
                                  {product.shortName.slice(0, 2).toUpperCase()}
                                </span>
                                <div className="min-w-0">
                                  <p className="font-display font-bold text-sm text-navy group-hover/item:text-electric transition-colors truncate">
                                    {product.name}
                                  </p>
                                  <p className="text-[11px] text-navy/60 truncate">
                                    MOQ {product.moq} • {product.leadTime}
                                  </p>
                                </div>
                              </Link>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <Link
                key={item.label}
                href={item.href}
                className="group relative inline-flex items-center px-3.5 py-2 font-ui text-sm font-bold text-navy rounded-full hover:bg-cream transition-colors"
              >
                {item.label}
                <span
                  className="absolute left-3.5 right-3.5 bottom-1 h-[3px] rounded-full origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-200"
                  style={{
                    backgroundColor: underlineColor,
                    transform: isActive ? "scaleX(1)" : undefined,
                  }}
                />
              </Link>
            );
          })}
        </nav>

        {/* Right CTA & Mobile Trigger */}
        <div className="flex items-center gap-3">
          <Link
            href="/quote"
            className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-orange text-white font-ui text-sm font-extrabold border-2 border-navy shadow-studio-sm hover:translate-x-[-2px] hover:translate-y-[-2px] hover:bg-electric transition-all active:translate-x-0 active:translate-y-0"
          >
            Get a Quote
            <ArrowUpRight className="w-4 h-4" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden w-11 h-11 rounded-xl bg-yellow border-2 border-navy shadow-studio-sm flex items-center justify-center text-navy active:translate-y-0.5"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden bg-cream border-t-2 border-navy"
          >
            <div className="px-5 py-6 space-y-2 max-h-[80vh] overflow-y-auto">
              {siteConfig.nav.map((item, idx) => {
                if (item.hasDropdown) {
                  return (
                    <div key={item.label} className="space-y-1">
                      <button
                        type="button"
                        onClick={() => setMobileProductsOpen((p) => !p)}
                        className="w-full flex items-center justify-between px-4 py-3 rounded-2xl bg-white border-2 border-navy font-display font-bold text-lg text-navy"
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={`w-5 h-5 transition-transform ${
                            mobileProductsOpen ? "rotate-180 text-electric" : ""
                          }`}
                        />
                      </button>
                      <AnimatePresence>
                        {mobileProductsOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden pl-2 pt-1 space-y-1.5"
                          >
                            <Link
                              href="/products"
                              className="block px-4 py-2 rounded-xl bg-yellow border-2 border-navy font-ui text-sm font-extrabold text-navy"
                            >
                              All Products Overview →
                            </Link>
                            <div className="grid grid-cols-2 gap-1.5">
                              {products.map((p) => (
                                <Link
                                  key={p.slug}
                                  href={`/products/${p.slug}`}
                                  className="px-3 py-2 rounded-xl bg-white border-2 border-navy/20 font-ui text-xs font-bold text-navy flex items-center gap-2"
                                >
                                  <span
                                    className="w-2.5 h-2.5 rounded-full shrink-0"
                                    style={{ backgroundColor: p.accentColor }}
                                  />
                                  <span className="truncate">{p.name}</span>
                                </Link>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                }

                return (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="flex items-center justify-between px-4 py-3 rounded-2xl bg-white border-2 border-navy font-display font-bold text-lg text-navy hover:bg-yellow transition-colors"
                  >
                    <span>{item.label}</span>
                    <span
                      className="w-3 h-3 rounded-full border border-navy"
                      style={{
                        backgroundColor: hoverColors[idx % hoverColors.length],
                      }}
                    />
                  </Link>
                );
              })}

              <div className="pt-3 flex flex-col gap-2.5">
                <Link
                  href="/quote"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-orange text-white font-ui text-base font-extrabold border-2 border-navy shadow-studio-sm"
                >
                  Get a Quote
                  <ArrowUpRight className="w-5 h-5" />
                </Link>
                <a
                  href={siteConfig.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-green text-navy font-ui text-sm font-extrabold border-2 border-navy"
                >
                  WhatsApp Enquiry
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
