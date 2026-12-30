"use client";

import React from "react";
import { UploadCloud, Layers, Factory, Truck } from "lucide-react";
import { motion } from "framer-motion";

const STEPS = [
  {
    num: "01",
    title: "Share Your Brand Brief",
    desc: "Pick your product, upload your logo or tech pack, and choose your target quantity within our flexible MOQ-to-Max range.",
    icon: UploadCloud,
    accent: "bg-brand-sky/12 text-brand-sky",
  },
  {
    num: "02",
    title: "Digital Proof & Sample",
    desc: "We prepare an exact mockup with your Pantone colors, print placement, and fabric weight before bulk production begins.",
    icon: Layers,
    accent: "bg-brand-lime text-brand-obsidian",
  },
  {
    num: "03",
    title: "Precision Bulk Production",
    desc: "Every batch runs through dedicated stitching, printing, embroidery, and multi-point quality control checks.",
    icon: Factory,
    accent: "bg-brand-obsidian text-brand-lime",
  },
  {
    num: "04",
    title: "Packed & Dispatched",
    desc: "Individually folded, labeled, and carton-packed orders delivered cleanly on schedule to your destination.",
    icon: Truck,
    accent: "bg-brand-sky/12 text-brand-sky",
  },
];

export default function ProcessSection() {
  return (
    <section id="process" className="w-full py-14 sm:py-20 px-4 sm:px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto mb-10 sm:mb-14"
        >
          <div className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.14em] uppercase text-slate-500 mb-3 sm:mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-obsidian" />
            <span>How Bulk Ordering Works</span>
          </div>
          <h2 className="text-[28px] leading-[1.15] sm:text-4xl md:text-5xl font-medium tracking-[-0.03em] text-brand-obsidian">
            From raw concept to{" "}
            <span className="text-brand-sky">retail-ready bulk.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {STEPS.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="rounded-3xl bg-[#F8FAFC] border border-slate-200/70 p-5 sm:p-7 flex flex-col justify-between hover:border-brand-sky/40 hover:-translate-y-0.5 transition-all"
              >
                <div className="flex items-center justify-between mb-6 sm:mb-10">
                  <span
                    className={`w-11 h-11 rounded-2xl flex items-center justify-center ${step.accent}`}
                  >
                    <Icon className="w-5 h-5" />
                  </span>
                  <span className="text-xs font-bold tracking-widest text-slate-400">
                    {step.num}
                  </span>
                </div>
                <div>
                  <h3 className="text-lg font-bold text-brand-obsidian tracking-tight">
                    {step.title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-2 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
