"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import {
  Upload,
  RotateCcw,
  Trash2,
  Move,
  Sparkles,
  ZoomIn,
  RotateCw,
  Blend,
} from "lucide-react";

interface LogoMockupPreviewProps {
  productImage: string;
  productName: string;
  compact?: boolean;
}

type BlendStyle = "normal" | "multiply" | "inverted";

const SAMPLE_LOGOS: { id: string; label: string; dataUri: string }[] = [
  {
    id: "northline",
    label: "Northline",
    dataUri:
      "data:image/svg+xml;utf8," +
      encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 90">
          <rect x="6" y="6" width="228" height="78" rx="14" fill="#0F1114"/>
          <circle cx="42" cy="45" r="16" fill="#D8FF5E"/>
          <path d="M35 45 L42 36 L49 45 L42 54 Z" fill="#0F1114"/>
          <text x="70" y="53" font-family="system-ui, -apple-system, sans-serif" font-weight="800" font-size="24" letter-spacing="3" fill="#FFFFFF">NORTHLINE</text>
        </svg>`
      ),
  },
  {
    id: "brewhaus",
    label: "Brewhaus",
    dataUri:
      "data:image/svg+xml;utf8," +
      encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 110">
          <circle cx="110" cy="55" r="48" fill="none" stroke="#0F1114" stroke-width="5"/>
          <circle cx="110" cy="55" r="40" fill="#1487D8" fill-opacity="0.14"/>
          <text x="110" y="52" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="800" font-size="20" letter-spacing="2" fill="#0F1114">BREWHAUS</text>
          <text x="110" y="72" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="700" font-size="10" letter-spacing="3" fill="#0A6BB8">EST. 2026</text>
        </svg>`
      ),
  },
  {
    id: "kinetic",
    label: "Kinetic Emblem",
    dataUri:
      "data:image/svg+xml;utf8," +
      encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 180 180">
          <rect x="14" y="14" width="152" height="152" rx="34" fill="#0F1114"/>
          <path d="M54 124 L90 48 L126 124 Z" fill="none" stroke="#D8FF5E" stroke-width="11" stroke-linejoin="round"/>
          <circle cx="90" cy="104" r="11" fill="#1487D8"/>
        </svg>`
      ),
  },
];

export default function LogoMockupPreview({
  productImage,
  productName,
  compact = false,
}: LogoMockupPreviewProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [logoSrc, setLogoSrc] = useState<string | null>(SAMPLE_LOGOS[0].dataUri);
  const [logoLabel, setLogoLabel] = useState<string>("Northline (Sample)");
  const [pos, setPos] = useState({ x: 50, y: 48 }); // percentage 0..100
  const [scale, setScale] = useState(30); // percentage width of stage
  const [rotation, setRotation] = useState(0);
  const [opacity, setOpacity] = useState(92);
  const [blendStyle, setBlendStyle] = useState<BlendStyle>("normal");
  const [isDragging, setIsDragging] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const dragOffsetRef = useRef({ dx: 0, dy: 0 });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUploadError(null);
    const file = e.target.files?.[0];
    if (!file) return;

    const validTypes = [
      "image/png",
      "image/svg+xml",
      "image/webp",
      "image/jpeg",
    ];
    if (!validTypes.includes(file.type)) {
      setUploadError("Please upload a PNG, SVG, WEBP, or JPG logo file.");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setUploadError("Logo file must be under 5 MB.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setLogoSrc(reader.result);
        setLogoLabel(file.name);
        setPos({ x: 50, y: 48 });
      }
    };
    reader.readAsDataURL(file);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!stageRef.current || !logoSrc) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    const rect = stageRef.current.getBoundingClientRect();
    const pointerX = ((e.clientX - rect.left) / rect.width) * 100;
    const pointerY = ((e.clientY - rect.top) / rect.height) * 100;
    dragOffsetRef.current = {
      dx: pointerX - pos.x,
      dy: pointerY - pos.y,
    };
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const pointerX = ((e.clientX - rect.left) / rect.width) * 100;
    const pointerY = ((e.clientY - rect.top) / rect.height) * 100;
    const nextX = Math.max(10, Math.min(90, pointerX - dragOffsetRef.current.dx));
    const nextY = Math.max(10, Math.min(90, pointerY - dragOffsetRef.current.dy));
    setPos({ x: nextX, y: nextY });
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isDragging) {
      try {
        e.currentTarget.releasePointerCapture(e.pointerId);
      } catch {
        // ignore if already released
      }
      setIsDragging(false);
    }
  };

  const resetPlacement = () => {
    setPos({ x: 50, y: 48 });
    setScale(30);
    setRotation(0);
    setOpacity(92);
    setBlendStyle("normal");
  };

  const blendFilterClass =
    blendStyle === "multiply"
      ? "mix-blend-multiply"
      : blendStyle === "inverted"
      ? "invert brightness-200"
      : "";

  return (
    <div className="flex flex-col gap-4">
      {/* Interactive Product Stage */}
      <div
        ref={stageRef}
        className={`relative w-full ${
          compact ? "aspect-square" : "aspect-[4/3.8]"
        } rounded-2xl overflow-hidden bg-brand-mist border border-slate-200/80 select-none shadow-inner`}
      >
        <Image
          src={productImage}
          alt={productName}
          fill
          sizes={compact ? "400px" : "(max-width: 1024px) 100vw, 50vw"}
          className="object-cover pointer-events-none"
          priority={!compact}
        />

        {/* Subtle Placement Guide Crosshair when dragging */}
        {isDragging && (
          <div
            className="absolute inset-0 pointer-events-none"
            aria-hidden="true"
          >
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-brand-sky/40 border-l border-dashed border-brand-sky/60" />
            <div className="absolute top-1/2 left-0 right-0 h-px bg-brand-sky/40 border-t border-dashed border-brand-sky/60" />
          </div>
        )}

        {/* Draggable Logo Overlay */}
        {logoSrc && (
          <div
            role="button"
            tabIndex={0}
            aria-label="Drag logo to reposition on product"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            style={{
              left: `${pos.x}%`,
              top: `${pos.y}%`,
              width: `${scale}%`,
              transform: `translate(-50%, -50%) rotate(${rotation}deg)`,
              opacity: opacity / 100,
            }}
            className={`absolute touch-none cursor-grab active:cursor-grabbing group/logo transition-shadow rounded-lg ${
              isDragging
                ? "ring-2 ring-brand-lime shadow-xl"
                : "hover:ring-2 hover:ring-brand-sky/75"
            }`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={logoSrc}
              alt="Custom logo preview"
              draggable={false}
              className={`w-full h-auto object-contain pointer-events-none drop-shadow-[0_2px_6px_rgba(0,0,0,0.2)] ${blendFilterClass}`}
            />
            <span
              className={`absolute -top-6 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full bg-brand-obsidian/85 text-brand-lime text-[9px] font-bold uppercase tracking-wider whitespace-nowrap inline-flex items-center gap-1 transition-opacity pointer-events-none ${
                isDragging ? "opacity-100" : "opacity-0 group-hover/logo:opacity-100"
              }`}
            >
              <Move className="w-2.5 h-2.5" />
              Drag to move
            </span>
          </div>
        )}

        {/* Top-left Live Badge */}
        <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-brand-obsidian/80 backdrop-blur-md text-white text-[10px] font-bold uppercase tracking-wider">
          <Sparkles className="w-3 h-3 text-brand-lime" />
          <span>Live Logo Mockup</span>
        </div>

        {/* Bottom hint */}
        {logoSrc && (
          <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between pointer-events-none">
            <span className="px-2.5 py-1 rounded-full bg-white/90 backdrop-blur-sm text-brand-obsidian text-[10px] font-semibold truncate max-w-[70%] shadow-sm">
              {logoLabel}
            </span>
            <span className="px-2 py-1 rounded-full bg-white/90 backdrop-blur-sm text-slate-600 text-[10px] font-semibold shadow-sm">
              {Math.round(pos.x)}%, {Math.round(pos.y)}%
            </span>
          </div>
        )}
      </div>

      {/* Controls Bar */}
      <div className="rounded-2xl bg-white border border-slate-200/80 p-4 space-y-3.5 shadow-sm">
        {/* Upload + Sample Switcher Row */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="px-3.5 py-2 rounded-full bg-brand-obsidian hover:bg-brand-azure text-white text-[11px] font-bold uppercase tracking-wider inline-flex items-center gap-1.5 transition-colors"
            >
              <Upload className="w-3.5 h-3.5 text-brand-lime" />
              <span>Upload PNG / SVG</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept=".png,.svg,.webp,.jpg,.jpeg,image/png,image/svg+xml,image/webp,image/jpeg"
              onChange={handleFileChange}
              className="hidden"
            />

            {SAMPLE_LOGOS.map((sample) => {
              const active = logoSrc === sample.dataUri;
              return (
                <button
                  key={sample.id}
                  type="button"
                  onClick={() => {
                    setLogoSrc(sample.dataUri);
                    setLogoLabel(`${sample.label} (Sample)`);
                    setUploadError(null);
                  }}
                  className={`px-3 py-1.5 rounded-full text-[11px] font-semibold border transition-colors ${
                    active
                      ? "bg-brand-lime border-brand-obsidian/20 text-brand-obsidian"
                      : "bg-slate-50 border-slate-200 text-slate-600 hover:border-slate-300"
                  }`}
                >
                  {sample.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={resetPlacement}
              title="Reset logo position & size"
              className="p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
              aria-label="Reset logo placement"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
            {logoSrc && (
              <button
                type="button"
                onClick={() => {
                  setLogoSrc(null);
                  setLogoLabel("");
                }}
                title="Remove logo"
                className="p-2 rounded-full bg-slate-100 hover:bg-red-50 hover:text-red-600 text-slate-700 transition-colors"
                aria-label="Remove logo"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {uploadError && (
          <p className="text-xs font-medium text-red-600 bg-red-50 px-3 py-1.5 rounded-lg">
            {uploadError}
          </p>
        )}

        {/* Sliders & Finish Controls */}
        {logoSrc && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-100">
            <div>
              <div className="flex items-center justify-between text-[11px] font-semibold text-slate-600 mb-1">
                <span className="inline-flex items-center gap-1">
                  <ZoomIn className="w-3 h-3 text-brand-sky" /> Size
                </span>
                <span className="text-brand-obsidian font-bold">{scale}%</span>
              </div>
              <input
                type="range"
                min={12}
                max={65}
                value={scale}
                onChange={(e) => setScale(Number(e.target.value))}
                className="w-full accent-brand-sky cursor-pointer"
                aria-label="Logo size"
              />
            </div>

            <div>
              <div className="flex items-center justify-between text-[11px] font-semibold text-slate-600 mb-1">
                <span className="inline-flex items-center gap-1">
                  <RotateCw className="w-3 h-3 text-brand-sky" /> Rotation
                </span>
                <span className="text-brand-obsidian font-bold">
                  {rotation}°
                </span>
              </div>
              <input
                type="range"
                min={-45}
                max={45}
                value={rotation}
                onChange={(e) => setRotation(Number(e.target.value))}
                className="w-full accent-brand-sky cursor-pointer"
                aria-label="Logo rotation"
              />
            </div>

            {!compact && (
              <>
                <div>
                  <div className="flex items-center justify-between text-[11px] font-semibold text-slate-600 mb-1">
                    <span className="inline-flex items-center gap-1">
                      <Blend className="w-3 h-3 text-brand-sky" /> Opacity
                    </span>
                    <span className="text-brand-obsidian font-bold">
                      {opacity}%
                    </span>
                  </div>
                  <input
                    type="range"
                    min={45}
                    max={100}
                    value={opacity}
                    onChange={(e) => setOpacity(Number(e.target.value))}
                    className="w-full accent-brand-sky cursor-pointer"
                    aria-label="Logo opacity"
                  />
                </div>

                <div>
                  <p className="text-[11px] font-semibold text-slate-600 mb-1.5">
                    Print Finish
                  </p>
                  <div className="flex items-center gap-1.5">
                    {(
                      [
                        { id: "normal", label: "Patch / Crisp" },
                        { id: "multiply", label: "Fabric Ink" },
                        { id: "inverted", label: "White Print" },
                      ] as const
                    ).map((finish) => (
                      <button
                        key={finish.id}
                        type="button"
                        onClick={() => setBlendStyle(finish.id)}
                        className={`flex-1 py-1 px-2 rounded-lg text-[10px] font-bold transition-colors border ${
                          blendStyle === finish.id
                            ? "bg-brand-obsidian text-brand-lime border-brand-obsidian"
                            : "bg-slate-50 text-slate-600 border-slate-200 hover:border-slate-300"
                        }`}
                      >
                        {finish.label}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
