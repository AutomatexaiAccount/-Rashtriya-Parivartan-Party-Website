"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import type { Banner } from "@/lib/types";
import { useLanguage } from "@/lib/i18n";

export function HeroSlider({ banners }: { banners: Banner[] }) {
  const { t } = useLanguage();
  const [index, setIndex] = useState(0);

  const slides = banners.length > 0 ? banners : [];

  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [slides.length]);

  if (slides.length === 0) return null;

  const current = slides[index] || slides[0];

  const prev = () => setIndex((i) => (i - 1 + slides.length) % slides.length);
  const next = () => setIndex((i) => (i + 1) % slides.length);

  return (
    <section
      aria-label={t("Featured Party Banners", "प्रमुख दल बैनर")}
      className="relative w-full bg-[#0B2241] overflow-hidden"
    >
      {/* Responsive Banner Image Container: clean unobstructed 2:1 banner on mobile */}
      <div className="relative w-full aspect-[2/1] md:aspect-[21/9] max-h-[600px] bg-[#0B2241]">
        <Image
          src={current.image_url}
          alt={t(current.title_en, current.title_hi)}
          fill
          priority
          className="object-cover object-center"
        />
        {/* Desktop-only bottom gradient for overlay text */}
        <div className="hidden md:block absolute inset-0 bg-gradient-to-t from-[#0B2241]/95 via-[#0B2241]/35 to-transparent" />

        {/* Desktop Overlay Content Bar */}
        <div className="hidden md:block absolute inset-x-0 bottom-0 z-10 max-w-7xl mx-auto px-6 pb-10 pt-10">
          <div className="max-w-3xl space-y-3">
            <span className="inline-flex items-center gap-1.5 bg-[#FF6B00] text-white text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded">
              {t("Official National Portal", "आधिकारिक राष्ट्रीय पोर्टल")}
            </span>
            <h1 className="text-3xl lg:text-4xl font-extrabold text-white drop-shadow-md leading-tight">
              {t(current.title_en, current.title_hi)}
            </h1>
            {(current.subtitle_en || current.subtitle_hi) && (
              <p className="text-sm lg:text-base text-slate-100/95 max-w-2xl line-clamp-2">
                {t(current.subtitle_en, current.subtitle_hi)}
              </p>
            )}
            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              {current.cta_label_en && (
                <Link
                  href={current.cta_href || "/about"}
                  className="inline-flex items-center gap-1.5 bg-[#C8102E] hover:bg-[#a60d26] text-white text-sm font-bold px-5 py-2.5 rounded-md shadow-lg transition-colors"
                >
                  <span>{t(current.cta_label_en, current.cta_label_hi)}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              )}
              {current.secondary_label_en && (
                <Link
                  href={current.secondary_href || "/join"}
                  className="inline-flex items-center gap-1.5 bg-white hover:bg-amber-50 text-[#0B2241] text-sm font-bold px-5 py-2.5 rounded-md shadow-lg transition-colors"
                >
                  <span>
                    {t(current.secondary_label_en, current.secondary_label_hi)}
                  </span>
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* Manual Navigation Arrows */}
        {slides.length > 1 && (
          <>
            <button
              type="button"
              onClick={prev}
              aria-label={t("Previous Banner", "पिछला बैनर")}
              className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-11 sm:h-11 rounded-full bg-black/45 hover:bg-[#FF6B00] text-white flex items-center justify-center backdrop-blur-xs transition-colors"
            >
              <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label={t("Next Banner", "अगला बैनर")}
              className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-11 sm:h-11 rounded-full bg-black/45 hover:bg-[#FF6B00] text-white flex items-center justify-center backdrop-blur-xs transition-colors"
            >
              <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </>
        )}

        {/* Slider Indicators */}
        {slides.length > 1 && (
          <div className="absolute bottom-2.5 right-3 sm:bottom-4 sm:right-8 z-20 flex items-center gap-1.5 sm:gap-2">
            {slides.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setIndex(idx)}
                aria-label={`Slide ${idx + 1}`}
                className={`h-1.5 sm:h-2 rounded-full transition-all ${
                  idx === index ? "w-5 sm:w-7 bg-[#FF6B00]" : "w-1.5 sm:w-2 bg-white/70 hover:bg-white"
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Mobile-only Clean Content Card below banner (never covers banner image) */}
      <div className="md:hidden bg-[#0B2241] px-4 py-5 space-y-3 border-t border-white/10">
        <span className="inline-flex items-center bg-[#FF6B00] text-white text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded">
          {t("Official National Portal", "आधिकारिक राष्ट्रीय पोर्टल")}
        </span>
        <h1 className="text-lg font-extrabold text-white leading-snug">
          {t(current.title_en, current.title_hi)}
        </h1>
        {(current.subtitle_en || current.subtitle_hi) && (
          <p className="text-xs text-slate-200 leading-relaxed">
            {t(current.subtitle_en, current.subtitle_hi)}
          </p>
        )}
        <div className="grid grid-cols-2 gap-2.5 pt-1">
          {current.cta_label_en && (
            <Link
              href={current.cta_href || "/about"}
              className="inline-flex items-center justify-center gap-1 bg-[#C8102E] text-white text-xs font-bold px-3 py-2.5 rounded-md shadow"
            >
              <span className="truncate">{t(current.cta_label_en, current.cta_label_hi)}</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </Link>
          )}
          {current.secondary_label_en && (
            <Link
              href={current.secondary_href || "/join"}
              className="inline-flex items-center justify-center bg-white text-[#0B2241] text-xs font-bold px-3 py-2.5 rounded-md shadow"
            >
              <span className="truncate">
                {t(current.secondary_label_en, current.secondary_label_hi)}
              </span>
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
