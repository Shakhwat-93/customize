"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { X, Check, ArrowUpRight, Sparkles, Eye, Sliders } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Product, getTierForQuantity } from "@/data/products";
import LogoMockupPreview from "./LogoMockupPreview";

interface BulkEstimatorModalProps {
  product: Product | null;
  onClose: () => void;
  onRequestQuote: (productName: string, quantity: number) => void;
}

export default function BulkEstimatorModal({
  product,
  onClose,
  onRequestQuote,
}: BulkEstimatorModalProps) {
  const [quantity, setQuantity] = useState(500);
  const [viewMode, setViewMode] = useState<"studio" | "logo">("studio");

  useEffect(() => {
    if (product) {
      setQuantity(
        Math.max(product.moq, product.pricingTiers[1]?.minQty ?? product.moq)
      );
      setViewMode("studio");
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [product, onClose]);

  const activeTier = product ? getTierForQuantity(product, quantity) : null;
  const estimatedTotal = activeTier ? quantity * activeTier.unitPrice : 0;
  const maxSlider = product
    ? Math.min(product.maxQty, product.pricingTiers[2].minQty * 2)
    : 5000;

  return (
    <AnimatePresence>
      {product && activeTier && (
        <motion.div
          key="bulk-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-brand-obsidian/65 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            key="bulk-modal-panel"
            initial={{ opacity: 0, scale: 0.96, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 18 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-product-title"
            className="relative w-full max-w-4xl bg-white rounded-t-[26px] sm:rounded-[28px] shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-12 max-h-[92dvh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white/90 hover:bg-brand-obsidian hover:text-white border border-slate-200 flex items-center justify-center transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Left Image / Live Logo Mockup Switcher & Specs */}
            <div className="md:col-span-5 bg-brand-mist p-5 sm:p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="inline-block px-3 py-1 rounded-full bg-brand-obsidian text-brand-lime text-[10px] font-bold uppercase tracking-wider">
                    {product.category}
                  </span>

                  {/* Mode Switcher */}
                  <div className="inline-flex items-center bg-white rounded-full p-0.5 border border-slate-200 shadow-sm">
                    <button
                      type="button"
                      onClick={() => setViewMode("studio")}
                      className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider inline-flex items-center gap-1 transition-colors ${
                        viewMode === "studio"
                          ? "bg-brand-obsidian text-white"
                          : "text-slate-600 hover:text-brand-obsidian"
                      }`}
                    >
                      <Eye className="w-3 h-3" />
                      <span>Photo</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode("logo")}
                      className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider inline-flex items-center gap-1 transition-colors ${
                        viewMode === "logo"
                          ? "bg-brand-lime text-brand-obsidian"
                          : "text-slate-600 hover:text-brand-obsidian"
                      }`}
                    >
                      <Sliders className="w-3 h-3" />
                      <span>Logo Preview</span>
                    </button>
                  </div>
                </div>

                {viewMode === "logo" ? (
                  <LogoMockupPreview
                    productImage={product.image}
                    productName={product.name}
                    compact
                  />
                ) : (
                  <div className="relative aspect-square rounded-2xl overflow-hidden bg-white shadow-sm group">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      sizes="400px"
                      className="object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => setViewMode("logo")}
                      className="absolute bottom-3 left-1/2 -translate-x-1/2 px-3.5 py-1.5 rounded-full bg-brand-obsidian/85 hover:bg-brand-obsidian text-brand-lime text-[10px] font-bold uppercase tracking-wider inline-flex items-center gap-1.5 backdrop-blur-md shadow-md transition-transform hover:scale-105 whitespace-nowrap"
                    >
                      <Sparkles className="w-3 h-3" />
                      <span>Try Your Logo On This</span>
                    </button>
                  </div>
                )}
              </div>

              <div className="mt-5 space-y-2 text-xs text-slate-600">
                <p className="font-bold text-brand-obsidian">Material</p>
                <p>{product.material}</p>
                <p className="font-bold text-brand-obsidian pt-2">
                  Customization
                </p>
                <ul className="space-y-1">
                  {product.customizationOptions.map((opt) => (
                    <li key={opt} className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-brand-sky shrink-0" />
                      <span>{opt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Interactive MOQ / Max Tier Calculator */}
            <div className="md:col-span-7 p-5 sm:p-6 md:p-8 flex flex-col justify-between">
              <div>
                <h3
                  id="modal-product-title"
                  className="text-xl sm:text-2xl font-bold text-brand-obsidian tracking-tight pr-8"
                >
                  {product.name}
                </h3>
                <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                  {product.description}
                </p>

                {/* Tier Cards */}
                <div className="mt-5 sm:mt-6 grid grid-cols-3 gap-2 sm:gap-2.5">
                  {product.pricingTiers.map((tier) => {
                    const isSelected = activeTier.label === tier.label;
                    return (
                      <button
                        key={tier.label}
                        type="button"
                        onClick={() => setQuantity(tier.minQty)}
                        className={`rounded-2xl p-2.5 sm:p-3 text-left border transition-all ${
                          isSelected
                            ? "bg-brand-lime border-brand-obsidian/20 shadow-sm"
                            : "bg-slate-50 border-slate-200/80 hover:border-slate-300"
                        }`}
                      >
                        <p className="text-[9.5px] sm:text-[10px] font-bold uppercase tracking-wider text-brand-obsidian/70 truncate">
                          {tier.label}
                        </p>
                        <p className="text-base sm:text-lg font-bold text-brand-obsidian mt-0.5 whitespace-nowrap">
                          ${tier.unitPrice.toFixed(2)}
                        </p>
                        <p className="text-[10px] text-brand-obsidian/70 mt-0.5 whitespace-nowrap">
                          {tier.minQty.toLocaleString()}+ pcs
                        </p>
                      </button>
                    );
                  })}
                </div>

                {/* Interactive Quantity Control */}
                <div className="mt-5 sm:mt-6 p-4 rounded-2xl bg-[#F8FAFC] border border-slate-200/80">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4 mb-3">
                    <label
                      htmlFor="qty-input"
                      className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-slate-500"
                    >
                      Quantity ({product.moq.toLocaleString()} –{" "}
                      {product.maxQty.toLocaleString()})
                    </label>
                    <input
                      id="qty-input"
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
                      className="w-full sm:w-28 px-3 py-2 sm:py-1.5 rounded-xl border border-slate-300 bg-white text-base sm:text-sm font-bold text-left sm:text-right text-brand-obsidian focus:outline-none focus:ring-2 focus:ring-brand-sky"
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
                  />

                  <div className="mt-4 pt-4 border-t border-slate-200 flex items-center justify-between">
                    <div>
                      <p className="text-[11px] font-medium text-slate-500">
                        Active Tier:{" "}
                        <strong className="text-brand-obsidian">
                          {activeTier.label}
                        </strong>
                      </p>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        Unit estimate:{" "}
                        <strong className="text-brand-azure">
                          ${activeTier.unitPrice.toFixed(2)}
                        </strong>
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-[11px] font-medium text-slate-500">
                        Estimated Subtotal
                      </p>
                      <p className="text-2xl font-bold text-brand-obsidian tracking-tight">
                        $
                        {estimatedTotal.toLocaleString("en-US", {
                          maximumFractionDigits: 0,
                        })}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 space-y-2.5">
                <div className="flex flex-col sm:flex-row items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onRequestQuote(product.name, quantity);
                    }}
                    className="w-full sm:flex-1 py-3.5 px-6 rounded-full bg-brand-obsidian hover:bg-brand-azure text-white text-xs font-bold uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    <Sparkles className="w-4 h-4 text-brand-lime" />
                    <span>
                      Request Quote ({quantity.toLocaleString()} pcs)
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-brand-lime" />
                  </button>

                  <Link
                    href={`/products/${product.slug}`}
                    onClick={onClose}
                    className="w-full sm:w-auto py-3.5 px-5 rounded-full bg-brand-mist hover:bg-slate-200 text-brand-obsidian text-xs font-bold uppercase tracking-wider inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                  >
                    <span>Full Page</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
                <p className="text-[10px] text-slate-400 text-center">
                  Indicative pricing only. Final quote depends on print method,
                  packaging, and artwork complexity.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
