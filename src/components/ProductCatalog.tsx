"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Layers, Clock, Package, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { Product, ProductCategory, PRODUCTS } from "@/data/products";

interface ProductCatalogProps {
  onSelectProduct: (product: Product) => void;
  onOpenQuote: (productName: string) => void;
}

const CATEGORIES: ProductCategory[] = ["All", "Apparel", "Bags", "Hospitality"];

export default function ProductCatalog({
  onSelectProduct,
  onOpenQuote,
}: ProductCatalogProps) {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>("All");

  const filtered =
    activeCategory === "All"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

  return (
    <section id="products" className="w-full py-14 sm:py-20 px-4 sm:px-6 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto">
        {/* Header Row */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6 mb-9 sm:mb-12"
        >
          <div>
            <div className="flex items-center gap-2 text-[11px] font-bold tracking-[0.14em] uppercase text-slate-500 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-sky" />
              <span>Custom Product Catalog</span>
            </div>
            <h2 className="text-[28px] leading-[1.15] sm:text-4xl md:text-5xl font-medium tracking-[-0.03em] text-brand-obsidian">
              Ready for your logo.
              <br />
              <span className="text-slate-400">Built for bulk pricing.</span>
            </h2>
          </div>

          {/* Filter Pills — scrollable strip on small phones */}
          <div className="flex items-center gap-1.5 sm:gap-2 bg-white p-1.5 rounded-full border border-slate-200/80 shadow-sm max-w-full overflow-x-auto no-scrollbar">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-4 sm:px-5 py-2 rounded-full text-xs font-bold tracking-wide transition-all whitespace-nowrap shrink-0 ${
                  activeCategory === cat
                    ? "bg-brand-obsidian text-brand-lime shadow-sm"
                    : "text-slate-600 hover:text-brand-obsidian"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        {/* 3x3 Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {filtered.map((product, index) => {
            const bestPrice =
              product.pricingTiers[product.pricingTiers.length - 1].unitPrice;
            const starterPrice = product.pricingTiers[0].unitPrice;

            return (
              <motion.article
                key={product.id}
                layout
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.42,
                  delay: (index % 3) * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group bg-white rounded-3xl border border-slate-200/80 overflow-hidden hover:shadow-[0_24px_60px_-24px_rgba(15,17,20,0.16)] transition-all duration-300 flex flex-col"
              >
                {/* Product Image Stage */}
                <Link
                  href={`/products/${product.slug}`}
                  className="relative aspect-[4/3.6] w-full bg-brand-mist overflow-hidden block text-left"
                >
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  {/* Top Badges */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-[10px] font-bold uppercase tracking-wider text-brand-obsidian shadow-sm">
                      {product.category}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-brand-obsidian text-brand-lime text-[10px] font-bold uppercase tracking-wider">
                      MOQ {product.moq.toLocaleString()}
                    </span>
                  </div>

                  {/* Subtle Hover Pill */}
                  <span className="absolute bottom-3.5 right-3.5 px-3 py-1.5 rounded-full bg-brand-obsidian/85 text-white text-[10px] font-bold uppercase tracking-wider inline-flex items-center gap-1 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all backdrop-blur-sm">
                    <Sparkles className="w-3 h-3 text-brand-lime" />
                    <span>Logo Studio</span>
                  </span>
                </Link>

                {/* Card Body */}
                <div className="p-5 sm:p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <Link
                        href={`/products/${product.slug}`}
                        className="text-lg font-bold text-brand-obsidian hover:text-brand-azure transition-colors tracking-tight"
                      >
                        {product.name}
                      </Link>
                      <span className="text-right shrink-0">
                        <span className="block text-sm font-bold text-brand-azure">
                          ${bestPrice.toFixed(2)}–${starterPrice.toFixed(2)}
                        </span>
                        <span className="block text-[10px] text-slate-400 font-medium">
                          per unit
                        </span>
                      </span>
                    </div>

                    <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                      {product.tagline}
                    </p>

                    {/* Specs Strip */}
                    <div className="mt-5 grid grid-cols-2 gap-2.5 text-xs">
                      <div className="rounded-xl bg-slate-50 border border-slate-100 px-3 py-2 flex items-center gap-2 text-slate-700">
                        <Package className="w-3.5 h-3.5 text-brand-sky shrink-0" />
                        <span className="truncate font-medium">
                          Max {product.maxQty.toLocaleString()}
                        </span>
                      </div>
                      <div className="rounded-xl bg-slate-50 border border-slate-100 px-3 py-2 flex items-center gap-2 text-slate-700">
                        <Clock className="w-3.5 h-3.5 text-brand-sky shrink-0" />
                        <span className="truncate font-medium">
                          {product.leadTime}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Card Actions */}
                  <div className="mt-5 sm:mt-6 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="flex-1 min-h-[42px] py-2.5 px-3 rounded-full bg-brand-mist hover:bg-slate-200 text-brand-obsidian text-[11px] sm:text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                    >
                      <Layers className="w-3.5 h-3.5 shrink-0" />
                      <span>Bulk Tiers</span>
                    </button>
                    <Link
                      href={`/products/${product.slug}`}
                      className="flex-1 min-h-[42px] py-2.5 px-3 rounded-full bg-brand-obsidian hover:bg-brand-azure text-white text-[11px] sm:text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                    >
                      <span>Customize</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-brand-lime shrink-0" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => onOpenQuote(product.name)}
                      title={`Quick quote for ${product.name}`}
                      aria-label={`Quick quote for ${product.name}`}
                      className="w-10 h-10 rounded-full bg-brand-lime hover:bg-brand-lime-hover text-brand-obsidian flex items-center justify-center shrink-0 transition-colors"
                    >
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
