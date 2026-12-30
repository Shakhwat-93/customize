"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Clock,
  Layers,
  Package,
  ShieldCheck,
  Sparkles,
  Tag,
} from "lucide-react";
import { motion } from "framer-motion";
import { Product, PRODUCTS, getTierForQuantity } from "@/data/products";
import LogoMockupPreview from "./LogoMockupPreview";
import QuoteSection from "./QuoteSection";
import Footer from "./Footer";

interface ProductDetailClientProps {
  product: Product;
}

export default function ProductDetailClient({
  product,
}: ProductDetailClientProps) {
  const defaultQty = Math.max(
    product.moq,
    product.pricingTiers[1]?.minQty ?? product.moq
  );
  const [quantity, setQuantity] = useState<number>(defaultQty);
  const [selectedMethods, setSelectedMethods] = useState<string[]>([
    product.customizationOptions[0],
  ]);

  const activeTier = getTierForQuantity(product, quantity);
  const starterTier = product.pricingTiers[0];
  const savingsPct = Math.round(
    ((starterTier.unitPrice - activeTier.unitPrice) / starterTier.unitPrice) *
      100
  );
  const estimatedTotal = quantity * activeTier.unitPrice;
  const maxSlider = Math.min(product.maxQty, product.pricingTiers[2].minQty * 2);

  const relatedProducts = PRODUCTS.filter((p) => p.id !== product.id)
    .sort((a, b) => {
      if (a.category === product.category && b.category !== product.category) {
        return -1;
      }
      if (b.category === product.category && a.category !== product.category) {
        return 1;
      }
      return 0;
    })
    .slice(0, 3);

  const toggleMethod = (opt: string) => {
    setSelectedMethods((prev) =>
      prev.includes(opt)
        ? prev.length > 1
          ? prev.filter((item) => item !== opt)
          : prev
        : [...prev, opt]
    );
  };

  const scrollToQuote = () => {
    const el = document.getElementById("quote");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Sticky Minimal Top Bar */}
      <header className="sticky top-0 z-40 w-full bg-white/90 backdrop-blur-xl border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-4">
          <div className="flex items-center gap-2.5 sm:gap-4 min-w-0">
            <Link
              href="/#products"
              aria-label="Back to catalog"
              className="sm:hidden w-8 h-8 rounded-full bg-brand-mist text-brand-obsidian flex items-center justify-center shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
            </Link>
            <Link
              href="/"
              className="flex items-center gap-2 sm:gap-2.5 group shrink-0"
            >
              <div className="w-8 h-8 rounded-xl bg-brand-obsidian flex items-center justify-center shadow-sm transition-transform group-hover:scale-105">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M7 9V7a5 5 0 0 1 10 0v2"
                    stroke="#FFFFFF"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                  <rect
                    x="4"
                    y="8.5"
                    width="16"
                    height="12"
                    rx="3.5"
                    fill="#FFFFFF"
                  />
                  <circle cx="12" cy="14.5" r="2.2" fill="#D8FF5E" />
                </svg>
              </div>
              <span className="font-bold text-sm sm:text-base tracking-tight text-brand-obsidian">
                Canvas Bag
              </span>
            </Link>

            <span className="hidden sm:inline text-slate-300">/</span>

            <Link
              href="/#products"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-brand-obsidian transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All Products</span>
            </Link>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <span className="hidden md:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-mist text-xs font-semibold text-brand-obsidian">
              <Tag className="w-3.5 h-3.5 text-brand-sky" />
              {product.shortName} · From $
              {product.pricingTiers[
                product.pricingTiers.length - 1
              ].unitPrice.toFixed(2)}
            </span>
            <button
              type="button"
              onClick={scrollToQuote}
              className="px-3.5 sm:px-4 py-2 rounded-full bg-brand-lime hover:bg-brand-lime-hover text-brand-obsidian text-[10.5px] sm:text-[11px] font-bold tracking-[0.06em] uppercase transition-all shadow-sm active:scale-[0.98] whitespace-nowrap"
            >
              Bulk Quote
            </button>
          </div>
        </div>
      </header>

      {/* Main Product Configurator & Live Logo Mockup */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-5 sm:pt-8 pb-12 sm:pb-16">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs font-medium text-slate-500 mb-6"
        >
          <Link href="/" className="hover:text-brand-obsidian transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link
            href="/#products"
            className="hover:text-brand-obsidian transition-colors"
          >
            Products
          </Link>
          <span>/</span>
          <span className="text-brand-obsidian font-semibold">
            {product.name}
          </span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Live Logo Mockup Studio */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 lg:sticky lg:top-24"
          >
            <LogoMockupPreview
              productImage={product.image}
              productName={product.name}
            />
          </motion.div>

          {/* Right Column: Specs, Bulk Tier Calculator & Customization */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 space-y-6"
          >
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-3">
                <span className="px-3 py-1 rounded-full bg-brand-obsidian text-brand-lime text-[10px] font-bold uppercase tracking-wider">
                  {product.category}
                </span>
                <span className="px-3 py-1 rounded-full bg-brand-sky/10 text-brand-azure text-[10px] font-bold uppercase tracking-wider">
                  MOQ {product.moq.toLocaleString()} pcs
                </span>
                <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-[10px] font-bold uppercase tracking-wider">
                  Lead time {product.leadTime}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.03em] text-brand-obsidian leading-[1.08]">
                {product.name}
              </h1>
              <p className="mt-3 text-base text-slate-600 leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Key Specs Bento Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200/80 p-4">
                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  <Package className="w-3.5 h-3.5 text-brand-sky" />
                  <span>Capacity</span>
                </div>
                <p className="text-sm font-bold text-brand-obsidian mt-1.5">
                  {product.moq.toLocaleString()} –{" "}
                  {product.maxQty.toLocaleString()} pcs
                </p>
              </div>
              <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200/80 p-4">
                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  <Clock className="w-3.5 h-3.5 text-brand-sky" />
                  <span>Production</span>
                </div>
                <p className="text-sm font-bold text-brand-obsidian mt-1.5">
                  {product.leadTime}
                </p>
              </div>
              <div className="rounded-2xl bg-[#F8FAFC] border border-slate-200/80 p-4">
                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  <ShieldCheck className="w-3.5 h-3.5 text-brand-sky" />
                  <span>QC Standard</span>
                </div>
                <p className="text-sm font-bold text-brand-obsidian mt-1.5">
                  100% Pre-Dispatch
                </p>
              </div>
            </div>

            {/* Material Specification */}
            <div className="rounded-2xl bg-brand-mist/70 border border-slate-200/60 p-4 flex items-start gap-3">
              <span className="w-9 h-9 rounded-xl bg-white text-brand-sky flex items-center justify-center shrink-0 shadow-sm">
                <Layers className="w-4 h-4" />
              </span>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                  Material Specification
                </p>
                <p className="text-sm font-semibold text-brand-obsidian mt-0.5">
                  {product.material}
                </p>
              </div>
            </div>

            {/* Bulk Pricing Tier Calculator */}
            <div className="rounded-2xl sm:rounded-3xl bg-white border border-slate-200 p-4 sm:p-6 shadow-sm space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-brand-obsidian">
                  Bulk Volume Pricing Tiers
                </h2>
                {savingsPct > 0 && (
                  <span className="px-2.5 py-1 rounded-full bg-brand-lime text-brand-obsidian text-[11px] font-bold">
                    Save {savingsPct}% vs Starter
                  </span>
                )}
              </div>

              <div className="grid grid-cols-3 gap-2 sm:gap-3">
                {product.pricingTiers.map((tier) => {
                  const isSelected = activeTier.label === tier.label;
                  return (
                    <button
                      key={tier.label}
                      type="button"
                      onClick={() => setQuantity(tier.minQty)}
                      className={`rounded-2xl p-2.5 sm:p-3.5 text-left border transition-all ${
                        isSelected
                          ? "bg-brand-lime border-brand-obsidian/20 shadow-sm"
                          : "bg-slate-50 border-slate-200/80 hover:border-slate-300"
                      }`}
                    >
                      <p className="text-[9.5px] sm:text-[10px] font-bold uppercase tracking-wider text-brand-obsidian/70 truncate">
                        {tier.label}
                      </p>
                      <p className="text-base sm:text-xl font-bold text-brand-obsidian mt-1 whitespace-nowrap">
                        ${tier.unitPrice.toFixed(2)}
                      </p>
                      <p className="text-[10px] sm:text-[11px] text-brand-obsidian/70 mt-0.5 whitespace-nowrap">
                        {tier.minQty.toLocaleString()}+ pcs
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Quantity Slider & Numeric Input */}
              <div className="p-3.5 sm:p-4 rounded-2xl bg-[#F8FAFC] border border-slate-200/80">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4 mb-3">
                  <label
                    htmlFor="detail-qty-input"
                    className="text-xs font-bold uppercase tracking-wider text-slate-500"
                  >
                    Order Quantity
                  </label>
                  <input
                    id="detail-qty-input"
                    type="number"
                    min={product.moq}
                    max={product.maxQty}
                    value={quantity}
                    onChange={(e) => {
                      const val = parseInt(e.target.value, 10);
                      if (!Number.isNaN(val)) {
                        setQuantity(
                          Math.max(product.moq, Math.min(product.maxQty, val))
                        );
                      }
                    }}
                    className="w-full sm:w-32 px-3 py-2 sm:py-1.5 rounded-xl border border-slate-300 bg-white text-base sm:text-sm font-bold text-left sm:text-right text-brand-obsidian focus:outline-none focus:ring-2 focus:ring-brand-sky"
                  />
                </div>

                <input
                  type="range"
                  min={product.moq}
                  max={maxSlider}
                  step={product.moq >= 100 ? 50 : 25}
                  value={Math.min(quantity, maxSlider)}
                  onChange={(e) => setQuantity(parseInt(e.target.value, 10))}
                  className="w-full accent-brand-sky cursor-pointer"
                  aria-label="Order quantity slider"
                />

                <div className="mt-4 pt-4 border-t border-slate-200 flex items-center justify-between">
                  <div>
                    <p className="text-xs text-slate-500">
                      Active Tier:{" "}
                      <strong className="text-brand-obsidian">
                        {activeTier.label}
                      </strong>
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Unit Price:{" "}
                      <strong className="text-brand-azure">
                        ${activeTier.unitPrice.toFixed(2)}/unit
                      </strong>
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-slate-500">Estimated Subtotal</p>
                    <p className="text-2xl sm:text-3xl font-bold text-brand-obsidian tracking-tight">
                      $
                      {estimatedTotal.toLocaleString("en-US", {
                        maximumFractionDigits: 0,
                      })}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Customization Methods */}
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                Select Customization Options
              </p>
              <div className="flex flex-wrap gap-2">
                {product.customizationOptions.map((opt) => {
                  const selected = selectedMethods.includes(opt);
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => toggleMethod(opt)}
                      className={`px-4 py-2 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 border transition-all ${
                        selected
                          ? "bg-brand-obsidian text-white border-brand-obsidian shadow-sm"
                          : "bg-white text-slate-700 border-slate-200 hover:border-slate-300"
                      }`}
                    >
                      <Check
                        className={`w-3.5 h-3.5 ${
                          selected ? "text-brand-lime" : "text-slate-300"
                        }`}
                      />
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Primary CTA */}
            <div className="pt-2">
              <button
                type="button"
                onClick={scrollToQuote}
                className="w-full py-4 px-6 rounded-full bg-brand-lime hover:bg-brand-lime-hover text-brand-obsidian text-xs font-bold uppercase tracking-[0.08em] inline-flex items-center justify-center gap-2.5 shadow-lg transition-all active:scale-[0.99]"
              >
                <Sparkles className="w-4 h-4" />
                <span>
                  Request Bulk Quote for {quantity.toLocaleString()} ×{" "}
                  {product.shortName}
                </span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
              <p className="text-[11px] text-slate-400 text-center mt-2.5">
                Includes free digital artwork proof before bulk production.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Related Products */}
        <section className="mt-24 pt-14 border-t border-slate-100">
          <div className="flex items-end justify-between gap-4 mb-8">
            <div>
              <div className="flex items-center gap-2 text-[11px] font-bold tracking-[0.14em] uppercase text-slate-500 mb-2">
                <span className="w-1.5 h-1.5 rounded-full bg-brand-sky" />
                <span>Explore More</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-brand-obsidian">
                Pair with other custom merch
              </h2>
            </div>
            <Link
              href="/#products"
              className="text-xs font-bold uppercase tracking-wider text-brand-azure hover:text-brand-obsidian inline-flex items-center gap-1 transition-colors"
            >
              <span>Full Catalog</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {relatedProducts.map((item) => {
              const lowest =
                item.pricingTiers[item.pricingTiers.length - 1].unitPrice;
              return (
                <Link
                  key={item.id}
                  href={`/products/${item.slug}`}
                  className="group bg-white rounded-3xl border border-slate-200/80 overflow-hidden hover:shadow-lg transition-all flex flex-col"
                >
                  <div className="relative aspect-[4/3.4] bg-brand-mist overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-brand-obsidian text-brand-lime text-[10px] font-bold uppercase tracking-wider">
                      MOQ {item.moq}
                    </span>
                  </div>
                  <div className="p-5 flex items-center justify-between gap-3">
                    <div>
                      <h3 className="font-bold text-brand-obsidian group-hover:text-brand-azure transition-colors">
                        {item.name}
                      </h3>
                      <p className="text-xs text-slate-500 mt-0.5">
                        From ${lowest.toFixed(2)}/unit · {item.leadTime}
                      </p>
                    </div>
                    <span className="w-8 h-8 rounded-full bg-brand-mist group-hover:bg-brand-lime flex items-center justify-center transition-colors shrink-0">
                      <ArrowUpRight className="w-4 h-4 text-brand-obsidian" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      </main>

      {/* Pre-filled Bulk RFQ Form */}
      <QuoteSection
        preselectedProduct={product.name}
        preselectedQty={quantity}
        preselectedNotes={
          selectedMethods.length > 0
            ? `Preferred customization: ${selectedMethods.join(", ")}.`
            : undefined
        }
      />

      <Footer />
    </div>
  );
}
