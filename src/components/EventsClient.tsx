"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Calendar, Clock, MapPin, ArrowRight, Info } from "lucide-react";
import type { PartyEvent } from "@/lib/types";
import { useLanguage } from "@/lib/i18n";
import { PageHero } from "./PageHero";

const CATEGORIES = [
  { key: "all", en: "All Events", hi: "सभी कार्यक्रम" },
  { key: "national_conference", en: "National Conferences", hi: "राष्ट्रीय अधिवेशन" },
  { key: "state_meeting", en: "State-Level Meetings", hi: "प्रदेश स्तरीय बैठकें" },
  { key: "district_meeting", en: "District-Level Meetings", hi: "जिला स्तरीय बैठकें" },
  { key: "public_programme", en: "Public Programmes", hi: "जन-कार्यक्रम" },
  { key: "organizational_activity", en: "Organizational Activities", hi: "संगठनात्मक गतिविधियाँ" },
];

export function EventsClient({ events }: { events: PartyEvent[] }) {
  const { t } = useLanguage();
  const [tab, setTab] = useState<"upcoming" | "past">("upcoming");
  const [cat, setCat] = useState<string>("all");

  const filtered = useMemo(() => {
    return events.filter((e) => {
      if (tab === "upcoming" && e.is_upcoming !== 1) return false;
      if (tab === "past" && e.is_upcoming !== 0) return false;
      if (cat !== "all" && e.category !== cat) return false;
      return true;
    });
  }, [events, tab, cat]);

  return (
    <div>
      <PageHero
        eyebrow={t("Events & Activities", "कार्यक्रम एवं गतिविधियाँ")}
        title={t("Party Events, Conferences & Public Programmes", "दल के कार्यक्रम, अधिवेशन एवं जन-संपर्क")}
        subtitle={t(
          "Explore upcoming and past national conferences, state meetings, district programmes, and public outreach.",
          "आगामी एवं विगत राष्ट्रीय अधिवेशन, प्रदेश बैठकें, जिला कार्यक्रम और जन-संपर्क अभियान देखें।"
        )}
        breadcrumb={t("Events", "कार्यक्रम")}
        accentColor="green"
      />

      <section className="py-10 max-w-7xl mx-auto px-4 sm:px-6 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="inline-flex rounded-lg border border-slate-200 p-1 bg-slate-50">
            <button
              type="button"
              onClick={() => setTab("upcoming")}
              className={`px-4 py-2 rounded-md text-xs sm:text-sm font-bold ${tab === "upcoming" ? "bg-[#138808] text-white" : "text-slate-700"
                }`}
            >
              {t("Upcoming Events", "आगामी कार्यक्रम")}
            </button>
            <button
              type="button"
              onClick={() => setTab("past")}
              className={`px-4 py-2 rounded-md text-xs sm:text-sm font-bold ${tab === "past" ? "bg-[#0B2241] text-white" : "text-slate-700"
                }`}
            >
              {t("Past Events", "विगत कार्यक्रम")}
            </button>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((c) => (
              <button
                key={c.key}
                type="button"
                onClick={() => setCat(c.key)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold ${cat === c.key
                    ? "bg-[#FF6B00] text-white"
                    : "bg-white border border-slate-200 text-slate-700"
                  }`}
              >
                {t(c.en, c.hi)}
              </button>
            ))}
          </div>
        </div>

        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((ev) => (
              <article
                key={ev.id}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs hover:shadow-md transition-shadow flex flex-col"
              >
                <div className="relative h-48 bg-slate-100">
                  <Image
                    src={ev.cover_image || "/images/president-banner.jpeg"}
                    alt={t(ev.title_en, ev.title_hi)}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-3 text-xs font-bold text-[#138808]">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" />
                        {ev.event_date}
                      </span>
                      {ev.event_time && (
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          {ev.event_time}
                        </span>
                      )}
                    </div>
                    <h2 className="text-base font-extrabold text-[#0B2241]">
                      {t(ev.title_en, ev.title_hi)}
                    </h2>
                    <p className="text-xs text-slate-600 flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#FF6B00] shrink-0" />
                      <span>{t(ev.venue_en, ev.venue_hi)}</span>
                    </p>
                  </div>
                  <Link
                    href={`/events/${ev.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#C8102E] hover:underline pt-2 border-t border-slate-100"
                  >
                    <span>{t("Event Details", "कार्यक्रम विवरण")}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="space-y-8">
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 flex items-start gap-3">
              <Info className="w-6 h-6 text-[#FF6B00] shrink-0 mt-0.5" />
              <div>
                <h2 className="font-bold text-[#0B2241]">
                  {t("Organisational Calendar & Upcoming Milestones", "संगठनात्मक कैलेंडर एवं आगामी मील के पत्थर")}
                </h2>
                <p className="text-sm text-slate-700 mt-1">
                  {t(
                    "Official party events and public programmes are published via the Admin CMS Dashboard. Below are the party's scheduled constitutional and organisational milestones.",
                    "आधिकारिक दल कार्यक्रम एवं जन-समारोह एडमिन सीएमएस डैशबोर्ड के माध्यम से प्रकाशित किए जाते हैं।"
                  )}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white border border-slate-200 border-t-4 border-t-[#FF6B00] rounded-2xl p-6 shadow-xs space-y-2">
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-orange-100 text-[#FF6B00] text-[11px] font-extrabold">
                  22 January 2027
                </span>
                <h3 className="font-extrabold text-[#0B2241] text-base">
                  {t("Planned ECI Registration Milestone", "निर्वाचन आयोग पंजीकरण आवेदन")}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {t(
                    "Planned submission of the political party registration application to the Election Commission of India.",
                    "भारत के निर्वाचन आयोग में राजनीतिक दल के रूप में पंजीकरण हेतु आवेदन प्रस्तुत करने का प्रस्तावित चरण।"
                  )}
                </p>
              </div>

              <div className="bg-white border border-slate-200 border-t-4 border-t-[#0B2241] rounded-2xl p-6 shadow-xs space-y-2">
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-slate-100 text-[#0B2241] text-[11px] font-extrabold">
                  {t("Annual Convention", "वार्षिक राष्ट्रीय अधिवेशन")}
                </span>
                <h3 className="font-extrabold text-[#0B2241] text-base">
                  {t("National Council Annual Session", "राष्ट्रीय परिषद की वार्षिक बैठक")}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {t(
                    "As provided in the Party Constitution, the National Council meets at least once every year to review policy direction and organisational progress.",
                    "दल के संविधान के अनुसार, नीतिगत दिशा और संगठनात्मक प्रगति की समीक्षा हेतु राष्ट्रीय परिषद की वर्ष में कम से कम एक बैठक।"
                  )}
                </p>
              </div>

              <div className="bg-white border border-slate-200 border-t-4 border-t-[#138808] rounded-2xl p-6 shadow-xs space-y-2">
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-emerald-100 text-[#138808] text-[11px] font-extrabold">
                  {t("2027–2040 Roadmap", "2027–2040 कार्ययोजना")}
                </span>
                <h3 className="font-extrabold text-[#0B2241] text-base">
                  {t("State, District & Grassroots Outreach", "प्रदेश, जिला एवं बूथ स्तरीय संपर्क")}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {t(
                    "Structured state-level meetings, district conventions, and Mahila, Yuva & Kisan Morcha programmes across India.",
                    "देश भर में प्रदेश स्तरीय बैठकें, जिला सम्मेलन तथा महिला, युवा और किसान मोर्चा के कार्यक्रम।"
                  )}
                </p>
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

