"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Award, ArrowRight, Info } from "lucide-react";
import type { Leader } from "@/lib/types";
import { useLanguage } from "@/lib/i18n";

const CATEGORIES: Array<{
  key: Leader["category"];
  en: string;
  hi: string;
}> = [
    { key: "national_president", en: "National President", hi: "राष्ट्रीय अध्यक्ष" },
    {
      key: "national_office_bearer",
      en: "National Office Bearers",
      hi: "राष्ट्रीय पदाधिकारी",
    },
    { key: "state_president", en: "State Presidents", hi: "प्रदेश अध्यक्ष" },
    {
      key: "organizational_leader",
      en: "Organizational Leaders",
      hi: "संगठन प्रमुख",
    },
  ];

export function LeadershipCarousel({ leaders }: { leaders: Leader[] }) {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] =
    useState<Leader["category"]>("national_president");
  const trackRef = useRef<HTMLDivElement>(null);

  const filtered = leaders.filter((l) => l.category === activeCategory);

  const scrollBy = (dir: number) => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({ left: dir * 340, behavior: "smooth" });
  };

  return (
    <section className="py-14 sm:py-16 bg-gradient-to-b from-slate-50 to-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#C8102E]">
              <Award className="w-4 h-4" />
              {t("Party Leadership", "दल का नेतृत्व")}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2241] mt-1">
              {t("National & Organizational Leadership", "राष्ट्रीय एवं संगठनात्मक नेतृत्व")}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-2xl">
              {t(
                "Shri Anendra Kumar Singh, Founder and National President, leads the party with a vision of national service. Full details of the national leadership are available under the Leadership tab.",
                "संस्थापक एवं राष्ट्रीय अध्यक्ष श्री अनेंद्र कुमार सिंह राष्ट्र सेवा के दृष्टिकोण के साथ दल का नेतृत्व करते हैं। राष्ट्रीय नेतृत्व का पूर्ण विवरण नेतृत्व टैब में उपलब्ध है।"
              )}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollBy(-1)}
              aria-label={t("Scroll Left", "बाएँ स्क्रॉल करें")}
              className="w-9 h-9 rounded-full border border-slate-300 bg-white hover:bg-[#0B2241] hover:text-white flex items-center justify-center transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollBy(1)}
              aria-label={t("Scroll Right", "दाएँ स्क्रॉल करें")}
              className="w-9 h-9 rounded-full border border-slate-300 bg-white hover:bg-[#0B2241] hover:text-white flex items-center justify-center transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <Link
              href="/leadership"
              className="ml-2 inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-[#C8102E] hover:underline"
            >
              <span>{t("View All Leadership", "सभी नेतृत्व देखें")}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-6">
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                onClick={() => setActiveCategory(cat.key)}
                className={`shrink-0 px-3.5 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-bold transition-all ${active
                    ? "bg-[#0B2241] text-white shadow-md"
                    : "bg-white text-slate-700 border border-slate-200 hover:border-[#FF6B00] hover:text-[#FF6B00]"
                  }`}
              >
                {t(cat.en, cat.hi)}
              </button>
            );
          })}
        </div>

        {/* Carousel Cards */}
        {filtered.length > 0 ? (
          <div
            ref={trackRef}
            className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth"
          >
            {filtered.map((leader) => (
              <article
                key={leader.id}
                className="snap-start shrink-0 w-[85vw] max-w-[320px] sm:w-[320px] bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-xl transition-all overflow-hidden group flex flex-col"
              >
                <div className="relative h-80 bg-gradient-to-b from-amber-50 to-slate-100 overflow-hidden">
                  <Image
                    src={leader.photo_url || "/images/party-logo.png"}
                    alt={t(leader.name_en, leader.name_hi)}
                    fill
                    className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3 bg-[#C8102E] text-white text-[10px] font-bold uppercase px-2.5 py-1 rounded shadow">
                    {t(leader.designation_en, leader.designation_hi)}
                  </div>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <h3 className="text-lg font-extrabold text-[#0B2241]">
                      {t(leader.name_en, leader.name_hi)}
                    </h3>
                    <p className="text-xs font-semibold text-[#FF6B00] mt-0.5">
                      {t(leader.designation_en, leader.designation_hi)}
                    </p>
                    {leader.state_name && (
                      <p className="text-xs text-slate-500 mt-1">
                        {leader.state_name}
                      </p>
                    )}
                    {(leader.previous_positions_en || leader.previous_positions_hi) && (
                      <p className="text-xs text-slate-600 mt-2 line-clamp-2">
                        {t(leader.previous_positions_en, leader.previous_positions_hi)}
                      </p>
                    )}
                  </div>
                  <Link
                    href={`/leadership/${leader.id}`}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#0B2241] hover:text-[#C8102E] pt-2 border-t border-slate-100"
                  >
                    <span>{t("View Official Profile", "आधिकारिक प्रोफ़ाइल देखें")}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="bg-amber-50/70 border border-amber-200 rounded-xl p-6 sm:p-8 flex items-start gap-3">
            <Info className="w-5 h-5 text-[#FF6B00] shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h3 className="text-sm sm:text-base font-bold text-[#0B2241]">
                {t(
                  "Official Appointments Pending Party Release",
                  "आधिकारिक नियुक्तियाँ दल द्वारा जारी की जानी शेष हैं"
                )}
              </h3>
              <p className="text-xs sm:text-sm text-slate-700">
                {t(
                  "Only party-approved and verified leadership records are displayed on this portal. Authorized administrators can publish verified office bearers from the CMS Admin Dashboard.",
                  "इस पोर्टल पर केवल दल द्वारा अनुमोदित एवं सत्यापित नेतृत्व विवरण ही प्रदर्शित किए जाते हैं। अधिकृत प्रशासक सीएमएस एडमिन डैशबोर्ड से सत्यापित पदाधिकारी प्रकाशित कर सकते हैं।"
                )}
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

