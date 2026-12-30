"use client";

import React from "react";
import Image from "next/image";
import { BarChart3, Lightbulb, Palette } from "lucide-react";
import { motion } from "framer-motion";

export default function AboutBento() {
  return (
    <section id="about" className="w-full py-14 sm:py-20 md:py-28 px-4 sm:px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        {/* Eyebrow */}
        <div className="flex items-center justify-center gap-2 text-[11px] font-bold tracking-[0.14em] uppercase text-slate-500 mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-brand-obsidian" />
          <span>About Us</span>
        </div>

        {/* Iconic Inline-Badge Editorial Headline matching reference template */}
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="text-center text-[26px] sm:text-4xl md:text-[50px] font-medium tracking-[-0.03em] leading-[1.22] sm:leading-[1.18] text-brand-obsidian max-w-4xl mx-auto"
        >
          A bulk manufacturing partner
          <br className="hidden sm:block" />{" "}
          dedicated to building{" "}
          <span className="inline-flex align-middle items-center justify-center w-7 h-7 sm:w-9 sm:h-9 md:w-11 md:h-11 rounded-full bg-[#38BDF8]/20 text-brand-sky mx-0.5 sm:mx-1">
            <Palette className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
          </span>{" "}
          sharper
          <br className="hidden sm:block" />{" "}
          <span className="text-slate-400">and</span>{" "}
          <span className="inline-flex align-middle items-center justify-center w-7 h-7 sm:w-9 sm:h-9 md:w-11 md:h-11 rounded-full bg-brand-lime text-brand-obsidian mx-0.5 sm:mx-1">
            <Lightbulb className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6" />
          </span>{" "}
          <span className="text-slate-400">stronger custom brands</span>
        </motion.h2>

        {/* 3-Column Bento Grid matching reference layout */}
        <div className="mt-10 sm:mt-14 grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {/* Card 1: Editorial Blue Portrait Card with Floating White Stat Box */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative rounded-3xl overflow-hidden min-h-[320px] sm:min-h-[370px] bg-brand-sky p-4 sm:p-5 flex flex-col justify-between group"
          >
            <Image
              src="/images/about-founder-card.jpg"
              alt="Custom apparel quality"
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/15" />

            <div className="relative z-10 flex items-center justify-between">
              <span className="text-white font-extrabold tracking-widest text-xs uppercase drop-shadow">
                CANVAS BAG
              </span>
              <span className="w-9 h-9 rounded-xl bg-white text-brand-obsidian flex items-center justify-center shadow-sm">
                <BarChart3 className="w-4 h-4" />
              </span>
            </div>

            <div className="relative z-10 bg-white rounded-2xl p-5 shadow-lg">
              <p className="text-4xl font-semibold tracking-tight text-brand-obsidian">
                9+
              </p>
              <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                Core custom product lines tailored for logos, colors, and
                high-volume packaging.
              </p>
            </div>
          </motion.div>

          {/* Card 2: Soft Mist Quality Metric + Testimonial Quote */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="rounded-3xl bg-brand-mist p-6 sm:p-7 flex flex-col justify-between min-h-[290px] sm:min-h-[370px]"
          >
            <div>
              <p className="text-xs font-medium text-slate-500">
                Quality-checked before dispatch
              </p>
              <p className="text-4xl sm:text-5xl font-semibold tracking-tight text-brand-obsidian mt-2.5 sm:mt-3">
                100%
              </p>
            </div>

            <div className="mt-8 sm:mt-12">
              <div className="flex items-center -space-x-2 mb-4">
                {["NB", "BH", "VE", "KC"].map((initials, idx) => (
                  <div
                    key={initials}
                    className={`w-9 h-9 rounded-full border-2 border-brand-mist flex items-center justify-center text-[10px] font-bold ${
                      idx === 0
                        ? "bg-brand-sky text-white"
                        : idx === 1
                        ? "bg-brand-obsidian text-brand-lime"
                        : idx === 2
                        ? "bg-brand-lime text-brand-obsidian"
                        : "bg-slate-700 text-white"
                    }`}
                  >
                    {initials}
                  </div>
                ))}
              </div>
              <p className="text-sm text-brand-obsidian leading-relaxed font-medium">
                “From stitching density to exact logo placement, every bulk
                shipment from Canvas Bag arrives retail-ready and consistent.”
              </p>
            </div>
          </motion.div>

          {/* Card 3: Stacked Electric Lime Card + Obsidian Range Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="flex flex-col gap-4 sm:gap-5 min-h-[290px] sm:min-h-[370px]"
          >
            <div className="flex-1 rounded-3xl bg-brand-lime p-6 sm:p-7 flex flex-col justify-between gap-6">
              <div>
                <p className="text-xs font-semibold text-brand-obsidian/70">
                  Units Produced Annually
                </p>
                <p className="text-4xl sm:text-5xl font-semibold tracking-tight text-brand-obsidian mt-2.5 sm:mt-3">
                  520k+
                </p>
              </div>
              <p className="text-xs font-medium text-brand-obsidian/80 leading-relaxed max-w-[240px]">
                Scaled across apparel, insulated delivery fleets, hospitality
                teams, and custom bags.
              </p>
            </div>

            <div className="rounded-3xl bg-brand-obsidian px-5 sm:px-7 py-5 sm:py-6 flex items-center justify-between gap-3 text-white">
              <div>
                <p className="text-xs text-white/60 font-medium">
                  Flexible Bulk Range
                </p>
                <p className="text-[11px] text-brand-lime mt-0.5 font-semibold uppercase tracking-wider">
                  Min to Max Qty
                </p>
              </div>
              <p className="text-2xl sm:text-3xl font-semibold tracking-tight whitespace-nowrap">
                50–100k
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
