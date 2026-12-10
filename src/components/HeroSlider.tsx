"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import type { Banner } from "@/lib/types";
import { useLanguage } from "@/lib/i18n";

function getMobileBannerImage(desktopUrl: string): string {
  if (desktopUrl.includes("banner-vision-desktop")) {
    return "/images/banner-vision-mobile.jpg";
  }
  if (desktopUrl.includes("banner-movement-desktop")) {
    return "/images/banner-movement-mobile.jpg";
  }
  return desktopUrl;
}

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
  const mobileImage = getMobileBannerImage(current.image_url);
  const isCustomBackdrop =
    current.image_url.includes("banner-vision") ||
    current.image_url.includes("banner-movement");
  const isLightBackdrop = current.image_url.includes("banner-vision");

  const prev = () => setIndex((i) => (i - 1 + slides.length) % slides.length);
  const next = () => setIndex((i) => (i + 1) % slides.length);

  return (
    <section
      aria-label={t("Featured Party Banners", "प्रमुख दल बैनर")}
      className="relative w-full bg-[#0B2241] overflow-hidden"
    >
      {/* DESKTOP / LAPTOP HERO (md and up) — Uniform height across all slides */}
      <div
        className={`hidden md:block relative w-full md:h-[520px] lg:h-[580px] overflow-hidden ${
          isCustomBackdrop
            ? "bg-[#0B2241]"
            : "bg-gradient-to-r from-[#F9C667] via-[#FDE6B2] to-[#F9C667]"
        }`}
      >
        <Image
          src={current.image_url}
          alt={t(current.title_en, current.title_hi)}
          fill
          priority
          className={isCustomBackdrop ? "object-cover object-center" : "object-contain object-center"}
        />
        {!isLightBackdrop && (
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B2241]/95 via-[#0B2241]/30 to-transparent" />
        )}

        {/* Desktop Content Layout */}
        {isCustomBackdrop ? (
          <div
            key={`custom-${index}`}
            className="absolute inset-0 z-10 max-w-7xl mx-auto px-8 flex items-center justify-between gap-8 animate-fade-in-up"
          >
            <div className="max-w-2xl space-y-4">
              <span className="inline-flex items-center gap-1.5 bg-gradient-to-r from-[#FF6B00] to-[#C8102E] text-white text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full shadow-md">
                {t("Rashtra Hit | Jan Hit | Samajik Nyay", "राष्ट्र हित | जन हित | सामाजिक न्याय")}
              </span>
              <h1
                className={`text-3xl lg:text-5xl font-black leading-tight ${
                  isLightBackdrop ? "text-[#0B2241]" : "text-white drop-shadow-md"
                }`}
              >
                {t(current.title_en, current.title_hi)}
              </h1>
              {(current.subtitle_en || current.subtitle_hi) && (
                <p
                  className={`text-sm lg:text-lg max-w-xl font-medium ${
                    isLightBackdrop ? "text-slate-800" : "text-slate-100"
                  }`}
                >
                  {t(current.subtitle_en, current.subtitle_hi)}
                </p>
              )}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                {current.cta_label_en && (
                  <Link
                    href={current.cta_href || "/about"}
                    className="inline-flex items-center gap-1.5 bg-gradient-to-r from-[#C8102E] to-[#FF6B00] hover:brightness-110 text-white text-sm font-bold px-6 py-3 rounded-xl shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all group"
                  >
                    <span>{t(current.cta_label_en, current.cta_label_hi)}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                )}
                {current.secondary_label_en && (
                  <Link
                    href={current.secondary_href || "/join"}
                    className="inline-flex items-center gap-1.5 bg-white hover:bg-amber-50 text-[#0B2241] text-sm font-bold px-6 py-3 rounded-xl shadow-lg border border-slate-200 hover:-translate-y-0.5 transition-all"
                  >
                    <span>{t(current.secondary_label_en, current.secondary_label_hi)}</span>
                  </Link>
                )}
              </div>
            </div>

            {/* Official Red Rose Emblem Showcase */}
            <div className="shrink-0 flex flex-col items-center gap-3">
              <div className="relative w-44 h-44 lg:w-52 lg:h-52 rounded-full bg-white p-2 shadow-2xl ring-8 ring-white/50 animate-float-slow">
                <Image
                  src="/images/party-logo.png"
                  alt="Official Red Rose Emblem"
                  fill
                  className="object-contain p-2"
                />
              </div>
            </div>
          </div>
        ) : (
          <div
            key={`default-${index}`}
            className="absolute inset-x-0 bottom-0 z-10 max-w-7xl mx-auto px-6 pb-10 pt-10 animate-fade-in-up"
          >
            <div className="max-w-3xl space-y-3">
              <span className="inline-flex items-center gap-1.5 bg-gradient-to-r from-[#FF6B00] to-[#C8102E] text-white text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow">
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
                    className="inline-flex items-center gap-1.5 bg-gradient-to-r from-[#C8102E] to-[#FF6B00] hover:brightness-110 text-white text-sm font-bold px-5 py-2.5 rounded-xl shadow-lg hover:-translate-y-0.5 transition-all group"
                  >
                    <span>{t(current.cta_label_en, current.cta_label_hi)}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                )}
                {current.secondary_label_en && (
                  <Link
                    href={current.secondary_href || "/join"}
                    className="inline-flex items-center gap-1.5 bg-white hover:bg-amber-50 text-[#0B2241] text-sm font-bold px-5 py-2.5 rounded-xl shadow-lg hover:-translate-y-0.5 transition-all"
                  >
                    <span>{t(current.secondary_label_en, current.secondary_label_hi)}</span>
                  </Link>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Desktop Arrows & Dots */}
        {slides.length > 1 && (
          <>
            <button
              type="button"
              onClick={prev}
              aria-label={t("Previous Banner", "पिछला बैनर")}
              className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/45 hover:bg-[#FF6B00] text-white flex items-center justify-center backdrop-blur-xs transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label={t("Next Banner", "अगला बैनर")}
              className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-black/45 hover:bg-[#FF6B00] text-white flex items-center justify-center backdrop-blur-xs transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
            <div className="absolute bottom-4 right-8 z-20 flex items-center gap-2">
              {slides.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setIndex(idx)}
                  aria-label={`Slide ${idx + 1}`}
                  className={`h-2 rounded-full transition-all ${
                    idx === index ? "w-7 bg-[#FF6B00]" : "w-2 bg-white/70 hover:bg-white"
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* MOBILE HERO (< md): Uniform 460px height across all slides */}
      <div className="md:hidden relative w-full h-[460px] bg-[#0B2241] overflow-hidden">
        {isCustomBackdrop ? (
            <div key={`mob-${index}`} className="relative w-full h-full overflow-hidden">
            <Image
              src={mobileImage}
              alt={t(current.title_en, current.title_hi)}
              fill
              priority
              className="object-cover object-center"
            />
            {!isLightBackdrop && (
              <div className="absolute inset-0 bg-gradient-to-b from-[#0B2241]/60 via-transparent to-[#0B2241]/80" />
            )}

            <div className="absolute inset-0 z-10 px-6 py-8 flex flex-col items-center justify-center text-center space-y-3 animate-fade-in-up">
              <div className="relative w-24 h-24 rounded-full bg-white p-1.5 shadow-xl ring-4 ring-white/50 animate-float-slow">
                <Image
                  src="/images/party-logo.png"
                  alt="RPP Official Emblem"
                  fill
                  className="object-contain p-1"
                />
              </div>
              <span className="inline-flex items-center bg-[#FF6B00] text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full">
                {t("Official National Portal", "आधिकारिक राष्ट्रीय पोर्टल")}
              </span>
              <h1
                className={`text-xl font-black leading-snug ${
                  isLightBackdrop ? "text-[#0B2241]" : "text-white drop-shadow"
                }`}
              >
                {t(current.title_en, current.title_hi)}
              </h1>
              {(current.subtitle_en || current.subtitle_hi) && (
                <p
                  className={`text-xs max-w-xs leading-relaxed font-medium ${
                    isLightBackdrop ? "text-slate-800" : "text-slate-100"
                  }`}
                >
                  {t(current.subtitle_en, current.subtitle_hi)}
                </p>
              )}
              <div className="grid grid-cols-2 gap-2.5 w-full max-w-xs pt-2">
                {current.cta_label_en && (
                  <Link
                    href={current.cta_href || "/about"}
                    className="inline-flex items-center justify-center gap-1 bg-[#C8102E] text-white text-xs font-bold px-3 py-2.5 rounded-lg shadow"
                  >
                    <span className="truncate">{t(current.cta_label_en, current.cta_label_hi)}</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                  </Link>
                )}
                {current.secondary_label_en && (
                  <Link
                    href={current.secondary_href || "/join"}
                    className="inline-flex items-center justify-center bg-white text-[#0B2241] text-xs font-bold px-3 py-2.5 rounded-lg shadow border border-slate-200"
                  >
                    <span className="truncate">{t(current.secondary_label_en, current.secondary_label_hi)}</span>
                  </Link>
                )}
              </div>
            </div>
          </div>
        ) : (
          <div className="h-full flex flex-col justify-between bg-[#0B2241]">
            <div className="relative w-full h-[210px] shrink-0 bg-gradient-to-r from-[#F9C667] via-[#FDE6B2] to-[#F9C667]">
              <Image
                src={current.image_url}
                alt={t(current.title_en, current.title_hi)}
                fill
                priority
                className="object-contain object-center"
              />
            </div>
            <div className="flex-1 bg-[#0B2241] px-4 py-4 flex flex-col justify-center space-y-2.5 border-t border-white/10">
              <span className="self-start inline-flex items-center bg-[#FF6B00] text-white text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded">
                {t("Official National Portal", "आधिकारिक राष्ट्रीय पोर्टल")}
              </span>
              <h1 className="text-lg font-extrabold text-white leading-snug line-clamp-2">
                {t(current.title_en, current.title_hi)}
              </h1>
              {(current.subtitle_en || current.subtitle_hi) && (
                <p className="text-xs text-slate-200 leading-relaxed line-clamp-2">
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
                    <span className="truncate">{t(current.secondary_label_en, current.secondary_label_hi)}</span>
                  </Link>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Mobile Arrows & Dots */}
        {slides.length > 1 && (
          <>
            <button
              type="button"
              onClick={prev}
              aria-label={t("Previous Banner", "पिछला बैनर")}
              className="absolute left-2 top-1/3 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-black/45 text-white flex items-center justify-center"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label={t("Next Banner", "अगला बैनर")}
              className="absolute right-2 top-1/3 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-black/45 text-white flex items-center justify-center"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <div className="absolute top-3 right-3 z-20 flex items-center gap-1.5 bg-black/35 px-2 py-1 rounded-full">
              {slides.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setIndex(idx)}
                  aria-label={`Slide ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all ${
                    idx === index ? "w-5 bg-[#FF6B00]" : "w-1.5 bg-white/70"
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
