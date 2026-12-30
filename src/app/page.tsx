"use client";

import React, { useState } from "react";
import HeroSection from "@/components/HeroSection";
import LogoMarquee from "@/components/LogoMarquee";
import AboutBento from "@/components/AboutBento";
import ProductCatalog from "@/components/ProductCatalog";
import ProcessSection from "@/components/ProcessSection";
import QuoteSection from "@/components/QuoteSection";
import Footer from "@/components/Footer";
import BulkEstimatorModal from "@/components/BulkEstimatorModal";
import { Product, PRODUCTS } from "@/data/products";

export default function HomePage() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [quoteProduct, setQuoteProduct] = useState<string>(PRODUCTS[0].name);
  const [quoteQty, setQuoteQty] = useState<number>(500);

  const scrollToQuote = (productName?: string, qty?: number) => {
    if (productName) setQuoteProduct(productName);
    if (qty) setQuoteQty(qty);
    const el = document.getElementById("quote");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <main className="min-h-screen bg-white">
      <HeroSection
        products={PRODUCTS}
        onOpenQuote={(name) => scrollToQuote(name)}
        onSelectProduct={(product) => setSelectedProduct(product)}
      />

      <LogoMarquee />

      <AboutBento />

      <ProductCatalog
        onSelectProduct={(product) => setSelectedProduct(product)}
        onOpenQuote={(name) => scrollToQuote(name)}
      />

      <ProcessSection />

      <QuoteSection
        preselectedProduct={quoteProduct}
        preselectedQty={quoteQty}
      />

      <Footer />

      <BulkEstimatorModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onRequestQuote={(name, qty) => scrollToQuote(name, qty)}
      />
    </main>
  );
}
