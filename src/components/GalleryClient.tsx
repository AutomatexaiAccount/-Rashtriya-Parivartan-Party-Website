"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import {
  Camera,
  Video,
  ZoomIn,
  Download,
  X,
  ChevronLeft,
  ChevronRight,
  Calendar,
  Images,
} from "lucide-react";
import type { GalleryItem } from "@/lib/types";
import { useLanguage } from "@/lib/i18n";
import { PageHero } from "./PageHero";

export function GalleryClient({ items }: { items: GalleryItem[] }) {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<"all" | "photo" | "video">("all");
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const filtered = useMemo(() => {
    if (filter === "all") return items;
    return items.filter((i) => i.media_type === filter);
  }, [items, filter]);

  const photoItems = useMemo(
    () => filtered.filter((i) => i.media_type === "photo"),
    [filtered]
  );

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight")
        setLightboxIdx((i) => (i === null ? null : (i + 1) % photoItems.length));
      if (e.key === "ArrowLeft")
        setLightboxIdx((i) =>
          i === null ? null : (i - 1 + photoItems.length) % photoItems.length
        );
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxIdx, photoItems.length]);

  const activePhoto = lightboxIdx !== null ? photoItems[lightboxIdx] : null;

  return (
    <div className="bg-slate-50/60">
      <PageHero
        eyebrow={t("Official Gallery | आधिकारिक गैलरी", "आधिकारिक गैलरी | Official Gallery")}
        title={t(
          "Photo, Brochure & Media Gallery",
          "फोटो, परिचय पत्र एवं मीडिया गैलरी"
        )}
        subtitle={t(
          "Explore official party brochures, leadership posters, programmes, and multimedia releases of Rashtriya Parivartan Party (Akhand Bharat).",
          "राष्ट्रीय परिवर्तन पार्टी (अखंड भारत) की आधिकारिक विवरणिकाएँ, नेतृत्व पोस्टर, कार्यक्रम और मीडिया झलकियाँ देखें।"
        )}
        breadcrumb={t("Gallery", "गैलरी")}
        accentColor="saffron"
        rightSlot={
          <div className="bg-white/10 backdrop-blur-xs border border-white/15 rounded-2xl px-5 py-4 text-center min-w-[160px]">
            <div className="text-2xl font-black text-white">{items.length}</div>
            <div className="text-[11px] font-semibold text-amber-300 uppercase tracking-wider">
              {t("Published Items", "कुल मीडिया आइटम")}
            </div>
          </div>
        }
      />

      <section className="py-10 sm:py-12 max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-between gap-4 bg-white border border-slate-200 rounded-2xl p-4 shadow-xs">
          <div className="flex items-center gap-2 text-xs font-bold">
            {[
              { key: "all" as const, en: `All (${items.length})`, hi: `सभी (${items.length})`, icon: Images },
              {
                key: "photo" as const,
                en: `Photos & Posters (${items.filter((i) => i.media_type === "photo").length})`,
                hi: `फोटो एवं पोस्टर (${items.filter((i) => i.media_type === "photo").length})`,
                icon: Camera,
              },
              {
                key: "video" as const,
                en: `Videos (${items.filter((i) => i.media_type === "video").length})`,
                hi: `वीडियो (${items.filter((i) => i.media_type === "video").length})`,
                icon: Video,
              },
            ].map((pill) => {
              const Icon = pill.icon;
              return (
                <button
                  key={pill.key}
                  type="button"
                  onClick={() => setFilter(pill.key)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl transition-colors ${
                    filter === pill.key
                      ? "bg-[#0B2241] text-white shadow-sm"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{t(pill.en, pill.hi)}</span>
                </button>
              );
            })}
          </div>

          <div className="text-xs text-slate-500 font-medium">
            {t("Click any image to view full screen", "बड़ा देखने के लिए किसी भी चित्र पर क्लिक करें")}
          </div>
        </div>

        {/* Gallery Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((item) => {
              const photoIdx = photoItems.findIndex((p) => p.id === item.id);
              return (
                <article
                  key={item.id}
                  className="group bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col"
                >
                  {item.media_type === "photo" ? (
                    <button
                      type="button"
                      onClick={() => setLightboxIdx(photoIdx)}
                      className="relative aspect-[4/3] w-full bg-gradient-to-b from-slate-100 to-slate-200/70 overflow-hidden text-left cursor-zoom-in"
                    >
                      <Image
                        src={item.media_url}
                        alt={t(item.title_en, item.title_hi)}
                        fill
                        className="object-contain p-2 group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors flex items-center justify-center">
                        <span className="opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5 bg-white text-[#0B2241] text-xs font-extrabold px-3.5 py-2 rounded-full shadow-lg">
                          <ZoomIn className="w-3.5 h-3.5 text-[#FF6B00]" />
                          {t("View Full", "बड़ा देखें")}
                        </span>
                      </div>
                      <span className="absolute top-3 left-3 bg-[#0B2241]/85 text-white text-[10px] font-bold uppercase px-2.5 py-1 rounded-full">
                        {t("Photo", "फोटो")}
                      </span>
                    </button>
                  ) : (
                    <div className="aspect-[4/3] bg-[#0B2241] text-white flex flex-col items-center justify-center p-6 text-center space-y-3">
                      <div className="w-12 h-12 rounded-full bg-[#C8102E] flex items-center justify-center">
                        <Video className="w-6 h-6" />
                      </div>
                      <a
                        href={item.media_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 rounded-lg bg-[#FF6B00] hover:bg-[#e05e00] text-xs font-bold"
                      >
                        {t("Watch Video", "वीडियो देखें")}
                      </a>
                    </div>
                  )}

                  <div className="p-5 flex-1 flex flex-col justify-between space-y-3 border-t border-slate-100">
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#FF6B00]">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{item.event_date}</span>
                      </div>
                      <h2 className="text-base font-extrabold text-[#0B2241] line-clamp-2">
                        {t(item.title_en, item.title_hi)}
                      </h2>
                      {(item.caption_en || item.caption_hi) && (
                        <p className="text-xs text-slate-600 line-clamp-2 leading-relaxed">
                          {t(item.caption_en, item.caption_hi)}
                        </p>
                      )}
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs font-bold">
                      {item.media_type === "photo" && (
                        <button
                          type="button"
                          onClick={() => setLightboxIdx(photoIdx)}
                          className="text-[#0B2241] hover:text-[#C8102E] inline-flex items-center gap-1"
                        >
                          <ZoomIn className="w-3.5 h-3.5" />
                          <span>{t("Open Viewer", "व्यूअर खोलें")}</span>
                        </button>
                      )}
                      <a
                        href={item.media_url}
                        download
                        className="text-[#138808] hover:underline inline-flex items-center gap-1 ml-auto"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>{t("Download", "डाउनलोड")}</span>
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center text-sm text-slate-600">
            {t("No items found in this category.", "इस श्रेणी में अभी कोई मीडिया उपलब्ध नहीं है।")}
          </div>
        )}
      </section>

      {/* Full-Screen Lightbox Modal */}
      {activePhoto && lightboxIdx !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex flex-col"
          onClick={() => setLightboxIdx(null)}
        >
          <div
            className="flex items-center justify-between px-4 sm:px-8 py-4 text-white border-b border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0">
              <div className="text-sm sm:text-base font-extrabold truncate">
                {t(activePhoto.title_en, activePhoto.title_hi)}
              </div>
              <div className="text-xs text-slate-300 truncate">
                {lightboxIdx + 1} / {photoItems.length} • {activePhoto.event_date}
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <a
                href={activePhoto.media_url}
                download
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#FF6B00] hover:bg-[#e05e00] text-xs font-bold text-white"
              >
                <Download className="w-4 h-4" />
                <span className="hidden sm:inline">{t("Download", "डाउनलोड")}</span>
              </a>
              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label="Close"
                className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div
            className="flex-1 relative flex items-center justify-center p-4 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            {photoItems.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  setLightboxIdx(
                    (lightboxIdx - 1 + photoItems.length) % photoItems.length
                  )
                }
                aria-label="Previous image"
                className="absolute left-3 sm:left-6 z-10 w-11 h-11 rounded-full bg-white/15 hover:bg-[#FF6B00] text-white flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
            )}

            <div className="relative w-full h-full max-w-5xl max-h-[78vh]">
              <Image
                src={activePhoto.media_url}
                alt={t(activePhoto.title_en, activePhoto.title_hi)}
                fill
                className="object-contain"
              />
            </div>

            {photoItems.length > 1 && (
              <button
                type="button"
                onClick={() => setLightboxIdx((lightboxIdx + 1) % photoItems.length)}
                aria-label="Next image"
                className="absolute right-3 sm:right-6 z-10 w-11 h-11 rounded-full bg-white/15 hover:bg-[#FF6B00] text-white flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

