"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight, Star } from "lucide-react";
import { motion } from "framer-motion";
import Navbar from "./Navbar";
import HeroArcCarousel from "./HeroArcCarousel";
import { Product } from "@/data/products";

interface HeroSectionProps {
  products: Product[];
  onOpenQuote: (productName?: string) => void;
  onSelectProduct: (product: Product) => void;
}

export default function HeroSection({
  products,
  onOpenQuote,
  onSelectProduct,
}: HeroSectionProps) {
  return (
    <section id="home" className="w-full px-2.5 sm:px-5 pt-2.5 sm:pt-3">
      <div className="relative max-w-[1440px] mx-auto rounded-[22px] sm:rounded-[28px] md:rounded-[36px] overflow-hidden shadow-[0_30px_80px_-20px_rgba(10,107,184,0.28)] min-h-[600px] sm:min-h-[690px] md:min-h-[760px] flex flex-col justify-between bg-brand-azure">
        {/* Sky-Blue Cloud Backdrop */}
        <Image
          src="/images/hero-sky-bg.jpg"
          alt="Blue sky backdrop"
          fill
          priority
          sizes="100vw"
          className="object-cover object-bottom"
        />
        {/* Subtle depth gradient for crisp white typography readability */}
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#06549B]/80 via-[#0F7BD0]/35 to-transparent pointer-events-none"
          aria-hidden="true"
        />

        {/* Top Navbar */}
        <Navbar onOpenQuote={onOpenQuote} />

        {/* Centered Headline Block */}
        <div className="relative z-20 max-w-4xl mx-auto px-4 sm:px-6 text-center mt-5 sm:mt-8 md:mt-12">
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-[32px] leading-[1.1] sm:text-5xl md:text-[66px] font-medium tracking-[-0.03em] sm:leading-[1.06] text-white"
          >
            Custom gear built for
            <br />
            <span className="font-semibold">bold brands at scale</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            className="mt-4 sm:mt-5 max-w-xl mx-auto text-[13px] sm:text-base text-white/90 leading-relaxed font-normal px-1"
          >
            From custom caps and jerseys to insulated delivery bags and canvas
            totes — manufactured to your logo, specs, and bulk quantity tiers.
          </motion.p>

          {/* Dual CTA Pills — stack cleanly on narrow phones, row on sm+ */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.18, ease: "easeOut" }}
            className="mt-6 sm:mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-3.5 max-w-xs sm:max-w-none mx-auto"
          >
            <a
              href="#products"
              className="px-6 py-3.5 rounded-full bg-[#094C86]/65 hover:bg-[#094C86]/85 backdrop-blur-md border border-white/25 text-white text-[11px] font-bold tracking-[0.08em] uppercase transition-all text-center"
            >
              View Catalog
            </a>
            <button
              type="button"
              onClick={() => onOpenQuote()}
              className="group pl-6 pr-2 py-2 rounded-full bg-brand-lime hover:bg-brand-lime-hover text-brand-obsidian text-[11px] font-bold tracking-[0.08em] uppercase inline-flex items-center justify-between sm:justify-center gap-3 shadow-lg transition-all active:scale-[0.98]"
            >
              <span>Request Bulk Quote</span>
              <span className="w-8 h-8 rounded-full bg-brand-obsidian text-brand-lime flex items-center justify-center transition-transform group-hover:rotate-12 shrink-0">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </button>
          </motion.div>
        </div>

        {/* 3D Curved Product Showcase Arc */}
        <div className="relative z-20 mt-3 sm:mt-4 md:mt-6">
          <HeroArcCarousel
            products={products}
            onSelectProduct={onSelectProduct}
          />

          {/* Rating Line */}
          <div className="pb-6 sm:pb-7 pt-2 px-4 flex flex-col items-center justify-center gap-1.5 text-center">
            <p className="text-[11px] sm:text-[12px] font-medium text-white drop-shadow-[0_1px_6px_rgba(6,44,82,0.45)]">
              Rated 4.9/5 by 1,200+ bulk buyers & brand partners
            </p>
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="w-3.5 h-3.5 fill-amber-400 text-amber-400 drop-shadow-sm"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
