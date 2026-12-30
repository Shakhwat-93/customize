"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  FileCheck2,
  Mail,
  Upload,
  X,
} from "lucide-react";
import { motion } from "framer-motion";
import { PRODUCTS, getTierForQuantity } from "@/data/products";

interface QuoteSectionProps {
  preselectedProduct: string;
  preselectedQty: number;
  preselectedNotes?: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  quantity?: string;
  file?: string;
}

const ALLOWED_EXTENSIONS = [".png", ".jpg", ".jpeg", ".svg", ".pdf", ".ai"];
const MAX_FILE_BYTES = 10 * 1024 * 1024; // 10MB

export default function QuoteSection({
  preselectedProduct,
  preselectedQty,
  preselectedNotes,
}: QuoteSectionProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [selectedProduct, setSelectedProduct] = useState(
    preselectedProduct || PRODUCTS[0].name
  );
  const [quantity, setQuantity] = useState<string>(
    String(preselectedQty || 500)
  );
  const [notes, setNotes] = useState(preselectedNotes || "");
  const [attachedFile, setAttachedFile] = useState<File | null>(null);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (preselectedProduct) setSelectedProduct(preselectedProduct);
    if (preselectedQty) setQuantity(String(preselectedQty));
  }, [preselectedProduct, preselectedQty]);

  useEffect(() => {
    if (preselectedNotes) setNotes(preselectedNotes);
  }, [preselectedNotes]);

  const activeProduct = useMemo(
    () => PRODUCTS.find((p) => p.name === selectedProduct) ?? PRODUCTS[0],
    [selectedProduct]
  );

  const numericQty = parseInt(quantity, 10);
  const isValidQtyNumber = !Number.isNaN(numericQty) && numericQty > 0;
  const activeTier = isValidQtyNumber
    ? getTierForQuantity(activeProduct, numericQty)
    : activeProduct.pricingTiers[0];

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (fullName.trim().length < 2) {
      next.fullName = "Please enter your full name (at least 2 characters).";
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.trim())) {
      next.email = "Please enter a valid work email address.";
    }
    if (
      !isValidQtyNumber ||
      numericQty < activeProduct.moq ||
      numericQty > activeProduct.maxQty
    ) {
      next.quantity = `Quantity for ${activeProduct.shortName} must be between ${activeProduct.moq.toLocaleString()} and ${activeProduct.maxQty.toLocaleString()} pcs.`;
    }
    if (attachedFile && attachedFile.size > MAX_FILE_BYTES) {
      next.file = "Artwork file must be 10 MB or smaller.";
    }
    return next;
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const lower = file.name.toLowerCase();
    const validExt = ALLOWED_EXTENSIONS.some((ext) => lower.endsWith(ext));
    if (!validExt) {
      setErrors((prev) => ({
        ...prev,
        file: "Unsupported file format. Please upload AI, PDF, PNG, JPG, or SVG.",
      }));
      return;
    }
    if (file.size > MAX_FILE_BYTES) {
      setErrors((prev) => ({
        ...prev,
        file: "File exceeds the 10 MB limit.",
      }));
      return;
    }

    setErrors((prev) => ({ ...prev, file: undefined }));
    setAttachedFile(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    // Structured RFQ payload ready to connect to your backend API or email endpoint
    const rfqPayload = {
      fullName: fullName.trim(),
      email: email.trim(),
      company: company.trim() || null,
      product: activeProduct.name,
      productSlug: activeProduct.slug,
      quantity: numericQty,
      estimatedTier: activeTier.label,
      indicativeUnitPrice: activeTier.unitPrice,
      notes: notes.trim(),
      artworkFileName: attachedFile?.name ?? null,
    };

    // Simulate clean async handoff (replace with fetch('/api/rfq', { method: 'POST', ... }))
    await new Promise((resolve) => setTimeout(resolve, 450));
    void rfqPayload;

    const refCode = `CB-${Math.floor(100000 + Math.random() * 900000)}`;
    setSubmittedRef(refCode);
    setIsSubmitting(false);
  };

  const resetForm = () => {
    setSubmittedRef(null);
    setErrors({});
  };

  return (
    <section id="quote" className="w-full px-2.5 sm:px-5 pb-6 sm:pb-8 pt-4 sm:pt-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-[1440px] mx-auto rounded-[22px] sm:rounded-[28px] md:rounded-[36px] bg-gradient-to-br from-[#0A6BB8] via-[#107ED2] to-[#064E8A] p-5 sm:p-8 md:p-16 text-white shadow-2xl overflow-hidden relative"
      >
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-center relative z-10">
          {/* Left Copy */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-sm text-[11px] font-bold uppercase tracking-wider text-brand-lime mb-4 sm:mb-6">
              <span>Bulk RFQ · Fast Response</span>
            </div>
            <h2 className="text-[28px] sm:text-4xl md:text-5xl font-medium tracking-[-0.03em] leading-[1.12]">
              Ready to brand your next bulk order?
            </h2>
            <p className="mt-5 text-sm sm:text-base text-white/85 leading-relaxed">
              Tell us which product, target quantity, and customization method
              you need. Our production desk sends a tailored pricing breakdown
              and digital proof timeline within 24 hours.
            </p>

            {/* Live Pricing Preview Pill */}
            <div className="mt-7 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 p-4 text-xs">
              <div className="flex items-center justify-between text-white/75">
                <span>Selected Product</span>
                <span className="font-bold text-white">
                  {activeProduct.shortName}
                </span>
              </div>
              <div className="flex items-center justify-between text-white/75 mt-1.5">
                <span>Allowed Volume</span>
                <span className="font-semibold text-white">
                  {activeProduct.moq.toLocaleString()} –{" "}
                  {activeProduct.maxQty.toLocaleString()} pcs
                </span>
              </div>
              <div className="flex items-center justify-between text-white/75 mt-1.5 pt-2 border-t border-white/15">
                <span>Indicative Tier ({activeTier.label})</span>
                <span className="font-bold text-brand-lime">
                  ${activeTier.unitPrice.toFixed(2)}/unit
                </span>
              </div>
            </div>

            <div className="mt-7 flex items-center gap-3 text-sm text-white/90">
              <span className="w-10 h-10 rounded-full bg-white/15 flex items-center justify-center">
                <Mail className="w-4 h-4 text-brand-lime" />
              </span>
              <div>
                <p className="text-xs text-white/60">Direct Wholesale Desk</p>
                <p className="font-semibold">hello@canvasbag.co</p>
              </div>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-7 bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-8 text-brand-obsidian shadow-xl">
            {submittedRef ? (
              <div className="py-10 text-center">
                <div className="w-14 h-14 rounded-full bg-brand-lime flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-7 h-7 text-brand-obsidian" />
                </div>
                <span className="inline-block px-3 py-1 rounded-full bg-slate-100 text-[11px] font-bold uppercase tracking-wider text-slate-600 mb-3">
                  Reference #{submittedRef}
                </span>
                <h3 className="text-2xl font-bold tracking-tight">
                  Quote Request Received
                </h3>
                <p className="text-sm text-slate-600 mt-2 max-w-md mx-auto">
                  Thanks, <strong>{fullName}</strong>! We have logged your
                  inquiry for{" "}
                  <strong>
                    {numericQty.toLocaleString()} × {activeProduct.name}
                  </strong>{" "}
                  ({activeTier.label} tier) and will follow up at{" "}
                  <strong>{email}</strong> within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={resetForm}
                  className="mt-6 px-6 py-2.5 rounded-full bg-brand-obsidian hover:bg-brand-azure text-white text-xs font-bold uppercase tracking-wider transition-colors"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="rfq-name"
                      className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5"
                    >
                      Full Name *
                    </label>
                    <input
                      id="rfq-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => {
                        setFullName(e.target.value);
                        if (errors.fullName)
                          setErrors((p) => ({ ...p, fullName: undefined }));
                      }}
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={
                        errors.fullName ? "rfq-name-error" : undefined
                      }
                      placeholder="Alex Mercer"
                      className={`w-full px-4 py-3 rounded-xl bg-slate-50 border text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-brand-sky ${
                        errors.fullName
                          ? "border-red-400 bg-red-50/40"
                          : "border-slate-200"
                      }`}
                    />
                    {errors.fullName && (
                      <p
                        id="rfq-name-error"
                        className="mt-1.5 text-xs font-medium text-red-600 flex items-center gap-1"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="rfq-email"
                      className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5"
                    >
                      Work Email *
                    </label>
                    <input
                      id="rfq-email"
                      type="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email)
                          setErrors((p) => ({ ...p, email: undefined }));
                      }}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={
                        errors.email ? "rfq-email-error" : undefined
                      }
                      placeholder="alex@company.com"
                      className={`w-full px-4 py-3 rounded-xl bg-slate-50 border text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-brand-sky ${
                        errors.email
                          ? "border-red-400 bg-red-50/40"
                          : "border-slate-200"
                      }`}
                    />
                    {errors.email && (
                      <p
                        id="rfq-email-error"
                        className="mt-1.5 text-xs font-medium text-red-600 flex items-center gap-1"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="rfq-company"
                    className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5"
                  >
                    Company / Brand Name
                  </label>
                  <input
                    id="rfq-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Northline Hospitality Group"
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-brand-sky"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="rfq-product"
                      className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5"
                    >
                      Product *
                    </label>
                    <select
                      id="rfq-product"
                      value={selectedProduct}
                      onChange={(e) => {
                        setSelectedProduct(e.target.value);
                        setErrors((p) => ({ ...p, quantity: undefined }));
                      }}
                      className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-brand-sky"
                    >
                      {PRODUCTS.map((p) => (
                        <option key={p.id} value={p.name}>
                          {p.name} (MOQ {p.moq})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="rfq-qty"
                      className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5"
                    >
                      Estimated Quantity *
                    </label>
                    <input
                      id="rfq-qty"
                      type="number"
                      min={activeProduct.moq}
                      max={activeProduct.maxQty}
                      value={quantity}
                      onChange={(e) => {
                        setQuantity(e.target.value);
                        if (errors.quantity)
                          setErrors((p) => ({ ...p, quantity: undefined }));
                      }}
                      aria-invalid={Boolean(errors.quantity)}
                      aria-describedby={
                        errors.quantity ? "rfq-qty-error" : undefined
                      }
                      className={`w-full px-4 py-3 rounded-xl bg-slate-50 border text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-brand-sky ${
                        errors.quantity
                          ? "border-red-400 bg-red-50/40"
                          : "border-slate-200"
                      }`}
                    />
                    {errors.quantity && (
                      <p
                        id="rfq-qty-error"
                        className="mt-1.5 text-xs font-medium text-red-600 flex items-center gap-1"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.quantity}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="rfq-notes"
                    className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5"
                  >
                    Logo & Branding Notes
                  </label>
                  <textarea
                    id="rfq-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Colorways, logo placement (front/back/sleeve), embroidery or screen print, packaging needs..."
                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-brand-sky resize-none"
                  />
                </div>

                {/* File Upload with Validation */}
                <div>
                  {attachedFile ? (
                    <div className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl border border-brand-sky/30 bg-brand-sky/5 text-xs">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <FileCheck2 className="w-4 h-4 text-brand-sky shrink-0" />
                        <span className="font-semibold text-brand-obsidian truncate">
                          {attachedFile.name}
                        </span>
                        <span className="text-slate-400 shrink-0">
                          ({(attachedFile.size / 1024).toFixed(0)} KB)
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setAttachedFile(null);
                          if (fileInputRef.current)
                            fileInputRef.current.value = "";
                        }}
                        aria-label="Remove attached file"
                        className="p-1 rounded-full hover:bg-slate-200 text-slate-500 transition-colors"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ) : (
                    <label className="flex items-center gap-3 px-4 py-3 rounded-xl border border-dashed border-slate-300 bg-slate-50/60 hover:bg-slate-50 cursor-pointer text-xs text-slate-600 transition-colors">
                      <Upload className="w-4 h-4 text-brand-sky shrink-0" />
                      <span>
                        Attach logo artwork or tech pack (AI, PDF, PNG, SVG ·
                        max 10 MB)
                      </span>
                      <input
                        ref={fileInputRef}
                        type="file"
                        onChange={handleFileChange}
                        className="hidden"
                        accept=".png,.jpg,.jpeg,.svg,.pdf,.ai"
                      />
                    </label>
                  )}
                  {errors.file && (
                    <p className="mt-1.5 text-xs font-medium text-red-600 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{errors.file}</span>
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full min-h-[48px] py-3.5 px-6 rounded-full bg-brand-lime hover:bg-brand-lime-hover disabled:opacity-65 text-brand-obsidian text-xs font-bold uppercase tracking-[0.08em] inline-flex items-center justify-center gap-2 transition-all shadow-md active:scale-[0.99]"
                >
                  <span>
                    {isSubmitting
                      ? "Submitting Bulk RFQ..."
                      : "Request Bulk Pricing"}
                  </span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
