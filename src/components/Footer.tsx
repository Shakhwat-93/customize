import React from "react";
import Link from "next/link";
import { PRODUCTS } from "@/data/products";

export default function Footer() {
  return (
    <footer className="w-full bg-white pt-12 sm:pt-14 pb-8 sm:pb-10 px-4 sm:px-6 border-t border-slate-100">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-10 pb-10 sm:pb-12 border-b border-slate-100">
          <div className="md:col-span-5">
            <Link href="/" className="inline-flex items-center gap-2.5 group">
              <div className="w-9 h-9 rounded-xl bg-brand-obsidian flex items-center justify-center transition-transform group-hover:scale-105">
                <svg
                  width="18"
                  height="18"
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
                  <circle cx="12" cy="14.5" r="2.2" fill="#1487D8" />
                </svg>
              </div>
              <span className="font-bold text-lg tracking-tight text-brand-obsidian">
                Canvas Bag
              </span>
            </Link>
            <p className="mt-4 text-sm text-slate-600 max-w-sm leading-relaxed">
              Custom bulk manufacturing for apparel, bags, and hospitality
              merchandise — built around your logo, colorways, and volume tiers.
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-400 mb-4">
              Custom Products
            </p>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm text-slate-600">
              {PRODUCTS.map((p) => (
                <li key={p.id}>
                  <Link
                    href={`/products/${p.slug}`}
                    className="hover:text-brand-obsidian transition-colors"
                  >
                    {p.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-400 mb-4">
              Quick Links
            </p>
            <ul className="space-y-2.5 text-sm text-slate-600">
              <li>
                <Link href="/#home" className="hover:text-brand-obsidian">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/#about" className="hover:text-brand-obsidian">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/#process" className="hover:text-brand-obsidian">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="/#quote" className="hover:text-brand-obsidian">
                  Request a Quote
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Canvas Bag. All rights reserved.</p>
          <p>Custom Bulk Production · Minimum & Maximum Volume Tiers</p>
        </div>
      </div>
    </footer>
  );
}
