"use client";

import React from "react";
import { ShieldCheck, Sparkles, Globe2, PackageCheck } from "lucide-react";
import { CLIENT_LOGOS } from "@/data/products";

const icons = [ShieldCheck, Sparkles, Globe2, PackageCheck];

export default function LogoMarquee() {
  const repeated = [...CLIENT_LOGOS, ...CLIENT_LOGOS];

  return (
    <div className="w-full py-7 sm:py-10 overflow-hidden bg-white border-b border-slate-100">
      <div className="flex items-center whitespace-nowrap animate-marquee">
        {repeated.map((logo, idx) => {
          const Icon = icons[idx % icons.length];
          return (
            <div
              key={`${logo}-${idx}`}
              className="mx-6 sm:mx-10 flex items-center gap-2 sm:gap-2.5 text-slate-400 hover:text-brand-obsidian transition-colors"
            >
              <span className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-slate-100 flex items-center justify-center text-slate-500">
                <Icon className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
              </span>
              <span className="text-xs sm:text-sm font-bold tracking-[0.14em] uppercase">
                {logo}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
