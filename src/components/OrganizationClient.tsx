"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, Users, Building2, Info, ArrowRight } from "lucide-react";
import type { Leader, StateOrg } from "@/lib/types";
import { useLanguage } from "@/lib/i18n";
import { PageHero } from "./PageHero";

const HIERARCHY = [
  {
    level: "national" as const,
    en: "National Level",
    hi: "राष्ट्रीय स्तर",
    positionsEn: [
      "National President",
      "National Executive President",
      "National General Secretary",
      "National Secretary",
      "National Treasurer",
      "National Spokesperson",
    ],
    positionsHi: [
      "राष्ट्रीय अध्यक्ष",
      "राष्ट्रीय कार्यकारी अध्यक्ष",
      "राष्ट्रीय महासचिव",
      "राष्ट्रीय सचिव",
      "राष्ट्रीय कोषाध्यक्ष",
      "राष्ट्रीय प्रवक्ता",
    ],
  },
  {
    level: "state" as const,
    en: "State Level",
    hi: "प्रदेश स्तर",
    positionsEn: [
      "State President",
      "State General Secretary",
      "State Secretary",
      "State Treasurer",
    ],
    positionsHi: [
      "प्रदेश अध्यक्ष",
      "प्रदेश महासचिव",
      "प्रदेश सचिव",
      "प्रदेश कोषाध्यक्ष",
    ],
  },
  {
    level: "district" as const,
    en: "District Level",
    hi: "जिला स्तर",
    positionsEn: [
      "District President",
      "District General Secretary",
      "District Secretary",
    ],
    positionsHi: ["जिला अध्यक्ष", "जिला महासचिव", "जिला सचिव"],
  },
  {
    level: "assembly" as const,
    en: "Assembly Level",
    hi: "विधानसभा स्तर",
    positionsEn: ["Assembly President", "Assembly In-charge"],
    positionsHi: ["विधानसभा अध्यक्ष", "विधानसभा प्रभारी"],
  },
  {
    level: "booth" as const,
    en: "Booth Level",
    hi: "बूथ स्तर",
    positionsEn: ["Booth President", "Booth Secretary"],
    positionsHi: ["बूथ अध्यक्ष", "बूथ सचिव"],
  },
];

export function OrganizationClient({
  leaders,
  states,
}: {
  leaders: Leader[];
  states: StateOrg[];
}) {
  const { t } = useLanguage();
  const [query, setQuery] = useState("");
  const [levelFilter, setLevelFilter] = useState<string>("all");
  const [stateFilter, setStateFilter] = useState<string>("all");

  const filteredLeaders = useMemo(() => {
    const q = query.trim().toLowerCase();
    return leaders.filter((l) => {
      if (levelFilter !== "all" && l.level !== levelFilter) return false;
      if (stateFilter !== "all" && l.state_name.toLowerCase() !== stateFilter.toLowerCase()) {
        return false;
      }
      if (!q) return true;
      return (
        l.name_en.toLowerCase().includes(q) ||
        l.name_hi.toLowerCase().includes(q) ||
        l.designation_en.toLowerCase().includes(q) ||
        l.designation_hi.toLowerCase().includes(q) ||
        l.state_name.toLowerCase().includes(q) ||
        l.district_name.toLowerCase().includes(q)
      );
    });
  }, [leaders, query, levelFilter, stateFilter]);

  return (
    <div>
      <PageHero
        eyebrow={t("Party Organization", "दल संगठन")}
        title={t(
          "Organizational Hierarchy & Leadership Directory",
          "संगठनात्मक संरचना एवं नेतृत्व निर्देशिका"
        )}
        subtitle={t(
          "Five-tier democratic structure from the National President down to every Booth Committee across India.",
          "राष्ट्रीय अध्यक्ष से लेकर देश के प्रत्येक बूथ स्तर तक पाँच-स्तरीय लोकतांत्रिक संगठनात्मक ढाँचा।"
        )}
        breadcrumb={t("Organization", "संगठन")}
        accentColor="saffron"
      />

      {/* Hierarchical Chart */}
      <section className="py-12 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B2241] mb-6 flex items-center gap-2">
            <Building2 className="w-5 h-5 text-[#C8102E]" />
            <span>{t("Organizational Chart", "संगठनात्मक चार्ट")}</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {HIERARCHY.map((tier, idx) => {
              const borderColors = [
                "border-t-[#FF6B00]",
                "border-t-[#C8102E]",
                "border-t-[#138808]",
                "border-t-[#0B2241]",
                "border-t-indigo-600",
              ];
              return (
              <div
                key={tier.level}
                className={`bg-white rounded-xl border border-slate-200 border-t-4 ${borderColors[idx]} p-5 shadow-sm hover:shadow-md transition-shadow flex flex-col`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] font-extrabold uppercase text-[#FF6B00] bg-orange-50 px-2 py-0.5 rounded">
                    {t(`Tier ${idx + 1}`, `स्तर ${idx + 1}`)}
                  </span>
                  <button
                    type="button"
                    onClick={() => setLevelFilter(tier.level)}
                    className="text-[11px] font-bold text-[#0B2241] hover:text-[#C8102E] underline"
                  >
                    {t("Filter", "फ़िल्टर")}
                  </button>
                </div>
                <h3 className="font-extrabold text-[#0B2241] text-base mb-3">
                  {t(tier.en, tier.hi)}
                </h3>
                <ul className="space-y-1.5 text-xs text-slate-600">
                  {tier.positionsEn.map((pos, pIdx) => (
                    <li key={pos} className="flex items-start gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#138808] mt-1.5 shrink-0" />
                      <span>{t(pos, tier.positionsHi[pIdx])}</span>
                    </li>
                  ))}
                </ul>
              </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Searchable & Filterable Directory */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between bg-slate-50 p-4 rounded-xl border border-slate-200">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t(
                "Search by name, designation, state, or district...",
                "नाम, पद, प्रदेश या जिले से खोजें..."
              )}
              className="w-full pl-9 pr-3 py-2 bg-white border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[#FF6B00]"
            />
          </div>
          <select
            value={levelFilter}
            onChange={(e) => setLevelFilter(e.target.value)}
            className="px-3 py-2 bg-white border border-slate-300 rounded-md text-sm"
          >
            <option value="all">{t("All Tiers", "सभी स्तर")}</option>
            <option value="national">{t("National Level", "राष्ट्रीय स्तर")}</option>
            <option value="state">{t("State Level", "प्रदेश स्तर")}</option>
            <option value="district">{t("District Level", "जिला स्तर")}</option>
            <option value="assembly">{t("Assembly Level", "विधानसभा स्तर")}</option>
            <option value="booth">{t("Booth Level", "बूथ स्तर")}</option>
          </select>
          <select
            value={stateFilter}
            onChange={(e) => setStateFilter(e.target.value)}
            className="px-3 py-2 bg-white border border-slate-300 rounded-md text-sm"
          >
            <option value="all">{t("All States / UTs", "सभी प्रदेश")}</option>
            {states.map((s) => (
              <option key={s.slug} value={s.name_en}>
                {t(s.name_en, s.name_hi)}
              </option>
            ))}
          </select>
        </div>

        {filteredLeaders.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredLeaders.map((l) => (
              <Link
                key={l.id}
                href={`/leadership/${l.id}`}
                className="bg-white border border-slate-200 rounded-xl p-5 hover:shadow-md transition-shadow flex items-center gap-4"
              >
                <div className="relative w-16 h-16 rounded-full overflow-hidden bg-amber-50 shrink-0 border border-slate-200">
                  <Image
                    src={l.photo_url || "/images/party-logo.png"}
                    alt={t(l.name_en, l.name_hi)}
                    fill
                    className="object-cover object-top"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="font-bold text-[#0B2241] truncate">
                    {t(l.name_en, l.name_hi)}
                  </h3>
                  <p className="text-xs font-semibold text-[#C8102E] truncate">
                    {t(l.designation_en, l.designation_hi)}
                  </p>
                  <p className="text-[11px] text-slate-500 mt-0.5 truncate">
                    {[l.state_name, l.district_name, l.assembly_name]
                      .filter(Boolean)
                      .join(" • ") || t("National Level", "राष्ट्रीय स्तर")}
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
              </Link>
            ))}
          </div>
        ) : (
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 flex items-start gap-3">
            <Info className="w-5 h-5 text-[#FF6B00] shrink-0 mt-0.5" />
            <div className="text-sm text-slate-700">
              {t(
                "No verified organizational appointments match the current filter. Verified appointments can be published by party administrators in the CMS Admin Dashboard.",
                "वर्तमान फ़िल्टर से मेल खाने वाली कोई सत्यापित संगठनात्मक नियुक्ति नहीं मिली। दल के प्रशासक सीएमएस एडमिन डैशबोर्ड से सत्यापित नियुक्तियाँ प्रकाशित कर सकते हैं।"
              )}
            </div>
          </div>
        )}

        {/* State Directory CTA */}
        <div className="bg-[#0B2241] text-white rounded-2xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Users className="w-7 h-7 text-[#FF6B00] shrink-0" />
            <div>
              <h3 className="font-extrabold text-lg">
                {t("State-Wise Organizational Directory", "प्रदेश-वार संगठन निर्देशिका")}
              </h3>
              <p className="text-xs text-slate-300">
                {t(
                  "Browse all 28 States and 8 Union Territories for state leadership, district units, and local offices.",
                  "प्रदेश नेतृत्व, जिला इकाइयों और स्थानीय कार्यालयों के लिए सभी 28 राज्यों एवं 8 केंद्र शासित प्रदेशों को देखें।"
                )}
              </p>
            </div>
          </div>
          <Link
            href="/states"
            className="bg-[#FF6B00] hover:bg-[#e05e00] text-white text-xs sm:text-sm font-bold px-5 py-2.5 rounded-md shrink-0"
          >
            {t("Open State Directory", "प्रदेश निर्देशिका खोलें")}
          </Link>
        </div>
      </section>
    </div>
  );
}

