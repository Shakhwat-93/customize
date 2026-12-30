"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronDown, Menu, X, ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { PRODUCTS } from "@/data/products";

interface NavbarProps {
  onOpenQuote: (productName?: string) => void;
}

const NAV_LINKS = [
  { href: "#home", label: "Home" },
  { href: "#products", label: "Products" },
  { href: "#about", label: "About Us" },
  { href: "#process", label: "How It Works", hasChevron: true },
];

export default function Navbar({ onOpenQuote }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showSticky, setShowSticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowSticky(window.scrollY > 560);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKey);
    };
  }, [mobileOpen]);

  return (
    <>
      {/* In-Hero Transparent Header */}
      <header className="relative z-30 w-full px-4 sm:px-6 md:px-12 pt-4 sm:pt-6 pb-3 sm:pb-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Brand Logo */}
          <a href="#home" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-white/95 flex items-center justify-center shadow-sm transition-transform group-hover:scale-105">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M7 9V7a5 5 0 0 1 10 0v2"
                  stroke="#0F1114"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
                <rect
                  x="4"
                  y="8.5"
                  width="16"
                  height="12"
                  rx="3.5"
                  fill="#0F1114"
                />
                <circle cx="12" cy="14.5" r="2.2" fill="#D8FF5E" />
              </svg>
            </div>
            <span className="text-white font-semibold tracking-tight text-lg">
              Canvas Bag
            </span>
          </a>

          {/* Desktop Nav Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-8 text-[12px] font-semibold tracking-[0.08em] uppercase text-white/90"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="inline-flex items-center gap-1 hover:text-brand-lime transition-colors"
              >
                <span>{link.label}</span>
                {link.hasChevron && (
                  <ChevronDown className="w-3.5 h-3.5 opacity-80" />
                )}
              </a>
            ))}
          </nav>

          {/* Right CTA Pill */}
          <div className="hidden md:flex items-center">
            <button
              type="button"
              onClick={() => onOpenQuote()}
              className="px-5 py-2.5 rounded-full bg-brand-lime hover:bg-brand-lime-hover text-brand-obsidian text-[11px] font-bold tracking-[0.07em] uppercase transition-all shadow-sm hover:shadow-md active:scale-[0.98]"
            >
              Get a Quote
            </button>
          </div>

          {/* Mobile Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="md:hidden p-2.5 rounded-full bg-white/15 hover:bg-white/25 text-white backdrop-blur-sm transition-colors"
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Sticky Mini-Header (appears after scrolling past hero) */}
      <AnimatePresence>
        {showSticky && (
          <motion.div
            key="sticky-mini-header"
            initial={{ y: -80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -80, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed top-3 inset-x-0 z-40 px-4 pointer-events-none"
          >
            <div className="max-w-5xl mx-auto rounded-full bg-white/92 backdrop-blur-xl border border-slate-200/80 shadow-[0_14px_40px_-12px_rgba(15,17,20,0.18)] px-3 sm:px-6 h-13 sm:h-14 py-2 flex items-center justify-between gap-2 pointer-events-auto">
              <a href="#home" className="flex items-center gap-2 group shrink-0">
                <div className="w-8 h-8 rounded-xl bg-brand-obsidian flex items-center justify-center transition-transform group-hover:scale-105">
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
                <span className="text-brand-obsidian font-bold tracking-tight text-sm sm:text-base">
                  Canvas Bag
                </span>
              </a>

              <nav
                aria-label="Sticky Navigation"
                className="hidden md:flex items-center gap-6 text-[11px] font-bold tracking-[0.08em] uppercase text-slate-600"
              >
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="hover:text-brand-obsidian transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>

              <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => onOpenQuote()}
                  className="px-3.5 sm:px-4 py-2 rounded-full bg-brand-lime hover:bg-brand-lime-hover text-brand-obsidian text-[10.5px] sm:text-[11px] font-bold tracking-[0.06em] uppercase transition-all shadow-sm active:scale-[0.98] whitespace-nowrap"
                >
                  Get a Quote
                </button>
                <button
                  type="button"
                  onClick={() => setMobileOpen(true)}
                  className="md:hidden w-9 h-9 rounded-full bg-brand-mist text-brand-obsidian hover:bg-slate-200 flex items-center justify-center transition-colors"
                  aria-label="Open navigation menu"
                >
                  <Menu className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Slide-Over Mobile Hamburger Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 z-50 md:hidden bg-brand-obsidian/60 backdrop-blur-sm flex justify-end"
          >
            <motion.aside
              key="mobile-drawer-panel"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              aria-label="Mobile Menu"
              className="w-[84%] max-w-xs h-full bg-brand-obsidian text-white p-6 flex flex-col justify-between shadow-2xl overflow-y-auto"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-white/10">
                  <span className="font-bold text-base tracking-tight">
                    Canvas Bag
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <nav className="mt-6 flex flex-col gap-1">
                  {NAV_LINKS.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="px-3 py-3 rounded-xl text-sm font-semibold tracking-wide uppercase text-white/90 hover:bg-white/10 hover:text-brand-lime transition-colors"
                    >
                      {link.label}
                    </a>
                  ))}
                </nav>

                {/* Quick Product Pages */}
                <div className="mt-6 pt-6 border-t border-white/10">
                  <p className="px-3 text-[10px] font-bold uppercase tracking-[0.14em] text-white/45 mb-3">
                    Custom Lineup
                  </p>
                  <div className="grid grid-cols-1 gap-1">
                    {PRODUCTS.map((product) => (
                      <Link
                        key={product.id}
                        href={`/products/${product.slug}`}
                        onClick={() => setMobileOpen(false)}
                        className="px-3 py-2.5 rounded-xl text-xs font-medium text-white/80 hover:bg-white/10 hover:text-white flex items-center justify-between transition-colors"
                      >
                        <span>{product.name}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-brand-lime/80 shrink-0" />
                      </Link>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenQuote();
                  }}
                  className="w-full py-3.5 rounded-full bg-brand-lime hover:bg-brand-lime-hover text-brand-obsidian text-xs font-bold uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <span>Request Bulk Quote</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
