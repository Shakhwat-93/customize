"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Product } from "@/data/products";

interface HeroArcCarouselProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
}

export default function HeroArcCarousel({
  products,
  onSelectProduct,
}: HeroArcCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(3);
  const [viewportWidth, setViewportWidth] = useState(1280);

  useEffect(() => {
    const updateWidth = () => setViewportWidth(window.innerWidth);
    updateWidth();
    window.addEventListener("resize", updateWidth, { passive: true });
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  // Responsive card offsets: 3 cards on mobile, 5 on tablet, 7 on desktop
  const visibleOffsets =
    viewportWidth < 640
      ? [-1, 0, 1]
      : viewportWidth < 1024
      ? [-2, -1, 0, 1, 2]
      : [-3, -2, -1, 0, 1, 2, 3];

  const getWrappedIndex = (index: number) => {
    const len = products.length;
    return ((index % len) + len) % len;
  };

  const stepCarousel = (delta: number) => {
    setActiveIndex((prev) => getWrappedIndex(prev + delta));
  };

  return (
    <div className="relative w-full pt-8 pb-4 select-none overflow-hidden">
      <div className="arc-perspective mx-auto max-w-[1380px] px-4 relative">
        {/* Left / Right Subtle Navigation Buttons */}
        <button
          type="button"
          onClick={() => stepCarousel(-1)}
          aria-label="Previous product"
          className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-30 w-9 h-9 rounded-full bg-brand-obsidian/45 hover:bg-brand-obsidian/75 text-white backdrop-blur-md border border-white/20 flex items-center justify-center transition-all active:scale-95"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button
          type="button"
          onClick={() => stepCarousel(1)}
          aria-label="Next product"
          className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-30 w-9 h-9 rounded-full bg-brand-obsidian/45 hover:bg-brand-obsidian/75 text-white backdrop-blur-md border border-white/20 flex items-center justify-center transition-all active:scale-95"
        >
          <ChevronRight className="w-4 h-4" />
        </button>

        <div className="arc-stage relative flex items-center justify-center h-[215px] sm:h-[250px] md:h-[280px]">
          {visibleOffsets.map((offset) => {
            const product = products[getWrappedIndex(activeIndex + offset)];
            const abs = Math.abs(offset);

            // Responsive curved arc geometry
            const spacingFactor =
              viewportWidth < 640 ? 0.72 : viewportWidth < 1024 ? 0.86 : 1;
            const baseStep = abs === 3 ? 158 : abs === 2 ? 168 : 180;
            const translateX = offset * baseStep * spacingFactor;
            const translateY = Math.pow(abs, 1.85) * 8;
            const rotateY = offset * -14;
            const scale = 1 - abs * 0.065;
            const zIndex = 20 - abs;
            const opacity = abs === 3 ? 0.85 : 1;

            const isCenter = offset === 0;
            const isDark = product.featuredAccent === "dark";
            const isLime = product.featuredAccent === "lime";

            return (
              <motion.button
                key={`${product.id}-${offset}`}
                type="button"
                onClick={() => {
                  if (isCenter) {
                    onSelectProduct(product);
                  } else {
                    setActiveIndex(getWrappedIndex(activeIndex + offset));
                  }
                }}
                initial={false}
                animate={{
                  x: translateX,
                  y: translateY,
                  rotateY,
                  scale,
                  opacity,
                }}
                transition={{ type: "spring", stiffness: 220, damping: 28 }}
                style={{ zIndex }}
                className={`absolute w-[142px] sm:w-[164px] md:w-[184px] aspect-[4/4.4] rounded-2xl p-2.5 text-left transition-shadow cursor-pointer flex flex-col justify-between overflow-hidden ${
                  isDark
                    ? "bg-brand-obsidian text-white shadow-[0_24px_48px_rgba(6,28,54,0.34)] border border-white/10"
                    : isLime
                    ? "bg-gradient-to-br from-brand-lime via-[#E2FF84] to-[#C8F542] text-brand-obsidian shadow-[0_24px_48px_rgba(6,28,54,0.22)] border border-white/70"
                    : "bg-white/95 backdrop-blur-md text-brand-obsidian shadow-[0_24px_48px_rgba(6,28,54,0.22)] border border-white"
                } ${isCenter ? "ring-2 ring-brand-lime/90" : ""}`}
              >
                {/* Card Top Meta */}
                <div className="flex items-start justify-between gap-1.5 z-10">
                  <span
                    className={`text-[10px] font-bold uppercase tracking-[0.06em] px-2 py-0.5 rounded-full ${
                      isDark
                        ? "bg-white/12 text-brand-lime"
                        : isLime
                        ? "bg-brand-obsidian text-brand-lime"
                        : "bg-brand-sky/10 text-brand-azure"
                    }`}
                  >
                    MOQ {product.moq}
                  </span>
                  <span
                    className={`w-5 h-5 rounded-full flex items-center justify-center ${
                      isDark
                        ? "bg-brand-lime text-brand-obsidian"
                        : "bg-brand-obsidian/10 text-brand-obsidian"
                    }`}
                  >
                    <ArrowUpRight className="w-3 h-3" />
                  </span>
                </div>

                {/* Product Cutout Image */}
                <div className="relative flex-1 my-1.5 rounded-xl overflow-hidden bg-brand-mist/80">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="200px"
                    className="object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>

                {/* Card Footer Title */}
                <div className="z-10">
                  <p className="text-[12px] sm:text-[13px] font-bold leading-tight truncate">
                    {product.shortName}
                  </p>
                  <p
                    className={`text-[10px] font-medium mt-0.5 ${
                      isDark ? "text-white/65" : "text-brand-obsidian/65"
                    }`}
                  >
                    From $
                    {product.pricingTiers[
                      product.pricingTiers.length - 1
                    ].unitPrice.toFixed(2)}
                    /unit
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Subtle dot pagination */}
      <div className="flex items-center justify-center gap-1.5 mt-2">
        {products.map((p, idx) => (
          <button
            key={p.id}
            type="button"
            aria-label={`Preview ${p.name}`}
            onClick={() => setActiveIndex(idx)}
            className={`h-1.5 rounded-full transition-all ${
              idx === activeIndex
                ? "w-6 bg-brand-lime"
                : "w-1.5 bg-white/50 hover:bg-white/80"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
