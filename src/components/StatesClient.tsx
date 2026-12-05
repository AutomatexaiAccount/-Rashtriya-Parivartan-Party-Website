"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { MapPin, ArrowRight, CheckCircle2, Clock, Search, Building2 } from "lucide-react";
import type { StateOrg } from "@/lib/types";
import { useLanguage } from "@/lib/i18n";
import { PageHero } from "./PageHero";

export function StatesClient({ states }: { states: StateOrg[] }) {
  const { t } = useLanguage();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"all" | "active" | "pending_setup">("all");

  const activeCount = states.filter((s) => s.status === "active").length;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return states.filter((s) => {
      if (filter !== "all" && s.status !== filter) return false;
      if (!q) return true;
      return (
        s.name_en.toLowerCase().includes(q) ||
        s.name_hi.toLowerCase().includes(q) ||
        s.capital.toLowerCase().includes(q)
      );
    });
  }, [states, query, filter]);

  return (
    <div className="bg-slate-50/50">
      <PageHero
        eyebrow={t("State Organizations | प्रदेश संगठन", "प्रदेश संगठन | State Organizations")}
        title={t(
          "All-India State & Union Territory Units",
          "अखिल भारतीय प्रदेश एवं केंद्र शासित प्रदेश इकाइयाँ"
        )}
        subtitle={t(
          "Select any State or Union Territory to explore state leadership, district units, assembly organizations, local offices, and state updates.",
          "प्रदेश नेतृत्व, जिला इकाइयों, विधानसभा संगठनों, स्थानीय कार्यालयों और प्रदेश समाचारों के लिए किसी भी राज्य या केंद्र शासित प्रदेश को चुनें।"
        )}
        breadcrumb={t("State Organizations", "प्रदेश संगठन")}
        accentColor="saffron"
        rightSlot={
          <div className="bg-white/10 backdrop-blur-xs border border-white/15 rounded-2xl px-5 py-4 text-center min-w-[180px]">
            <div className="text-2xl font-black text-white">{states.length}</div>
            <div className="text-[11px] font-semibold text-amber-300 uppercase tracking-wider">
              {t("States & UTs Covered", "कुल राज्य एवं केंद्र शासित प्रदेश")}
            </div>
            <div className="text-[11px] text-emerald-300 font-bold mt-1">
              {activeCount} {t("Active Hub", "सक्रिय केंद्र")}
            </div>
          </div>
        }
      />

      <section className="py-10 sm:py-12 max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
        {/* Search & Filter Bar */}
        <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t(
                "Search state, UT, or capital city...",
                "राज्य, केंद्र शासित प्रदेश या राजधानी खोजें..."
              )}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FF6B00]"
            />
          </div>

          <div className="flex items-center gap-2 text-xs font-bold">
            {[
              { key: "all" as const, en: `All (${states.length})`, hi: `सभी (${states.length})` },
              { key: "active" as const, en: `Active (${activeCount})`, hi: `सक्रिय (${activeCount})` },
              {
                key: "pending_setup" as const,
                en: `Setup Pending (${states.length - activeCount})`,
                hi: `प्रतीक्षारत (${states.length - activeCount})`,
              },
            ].map((pill) => (
              <button
                key={pill.key}
                type="button"
                onClick={() => setFilter(pill.key)}
                className={`px-3.5 py-2 rounded-xl transition-colors ${
                  filter === pill.key
                    ? "bg-[#0B2241] text-white shadow-sm"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {t(pill.en, pill.hi)}
              </button>
            ))}
          </div>
        </div>

        {/* State Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((s) => {
            const isActive = s.status === "active";
            return (
              <Link
                key={s.slug}
                href={`/states/${s.slug}`}
                className={`group bg-white border border-slate-200 border-l-4 ${
                  isActive ? "border-l-[#138808]" : "border-l-[#FF6B00]/60"
                } rounded-xl p-5 hover:border-[#FF6B00] hover:shadow-lg hover:-translate-y-0.5 transition-all flex flex-col justify-between gap-3`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="space-y-0.5">
                    <h2 className="text-base font-extrabold text-[#0B2241] group-hover:text-[#C8102E] transition-colors">
                      {s.name_en}
                    </h2>
                    <p className="text-xs font-semibold text-slate-600">{s.name_hi}</p>
                  </div>
                  {isActive ? (
                    <span className="shrink-0 inline-flex items-center gap-1 text-[10px] font-bold bg-emerald-100 text-[#138808] px-2.5 py-1 rounded-full">
                      <CheckCircle2 className="w-3 h-3" />
                      {t("Active", "सक्रिय")}
                    </span>
                  ) : (
                    <span className="shrink-0 inline-flex items-center gap-1 text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200 px-2.5 py-1 rounded-full">
                      <Clock className="w-3 h-3" />
                      {t("Setup Pending", "प्रतीक्षारत")}
                    </span>
                  )}
                </div>

                {isActive && s.office_address && (
                  <div className="text-[11px] text-slate-600 bg-emerald-50/60 border border-emerald-100 rounded-lg px-2.5 py-1.5 flex items-start gap-1.5">
                    <Building2 className="w-3.5 h-3.5 text-[#138808] shrink-0 mt-0.5" />
                    <span className="line-clamp-2">{s.office_address}</span>
                  </div>
                )}

                <div className="text-xs text-slate-500 flex items-center justify-between pt-2.5 border-t border-slate-100">
                  <span className="flex items-center gap-1.5 font-medium">
                    <MapPin className="w-3.5 h-3.5 text-[#FF6B00]" />
                    {s.capital} • {s.districts_count} {t("Districts", "जिले")}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#0B2241] group-hover:text-[#C8102E]">
                    <span>{t("Explore", "देखें")}</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}

