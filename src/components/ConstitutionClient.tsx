"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { BookOpen, ChevronDown, Download, Search, AlertTriangle, Printer, BookOpenCheck, CheckCircle2, Scale } from "lucide-react";
import type { ConstitutionArticle, ConstitutionChapter } from "@/lib/types";
import { useLanguage } from "@/lib/i18n";
import { PageHero } from "./PageHero";

const CONSTITUTION_OVERVIEW = [
  {
    num: "01",
    title: "Introduction to the Party Constitution",
    paragraphs: [
      "The Constitution of Rashtriya Parivartan Party (Akhand Bharat) is the foundational document that establishes the rules, principles and institutional framework governing the organisation.",
      "It provides the basis for how the party is structured, how its members participate, how leadership responsibilities are assigned, how organisational decisions are taken and how internal discipline is maintained.",
      "The Constitution defines the responsibilities of organisational bodies, establishes procedures for membership and internal elections, and provides guidance on financial management, organisational discipline and constitutional amendments—reflecting respect for the Constitution of India and democratic principles.",
    ],
  },
  {
    num: "02",
    title: "Constitutional Philosophy",
    paragraphs: [
      "The party believes that a responsible political organisation must function through established rules rather than individual preferences. Its framework is based on Democracy, Socialism, Secularism, Republicanism, and National Unity & Integrity.",
    ],
    badges: [
      "Democracy: Participation & democratic decision-making",
      "Socialism: Social and economic welfare",
      "Secularism: Equal dignity irrespective of religion",
      "Republicanism: Democratic institutions & governance",
      "National Unity & Integrity: Protecting India's sovereignty",
    ],
  },
  {
    num: "03",
    title: "Organisational Structure and Responsibilities",
    paragraphs: [
      "Defines the organisational structure of the party and the responsibilities of different bodies and office bearers—providing a clear framework for coordination between national and state-level organisations.",
    ],
  },
  {
    num: "04",
    title: "Membership Rules and Responsibilities",
    paragraphs: [
      "Establishes the eligibility requirements, membership procedures, responsibilities and membership oath applicable to members. Members are expected to respect the party's principles, follow organisational rules and perform responsibilities with discipline.",
    ],
  },
  {
    num: "05",
    title: "Internal Democratic Elections",
    paragraphs: [
      "Provides for internal democratic elections for organisational posts every five years, establishing a defined framework for selecting organisational representatives and office bearers.",
    ],
  },
  {
    num: "06",
    title: "National Election Committee",
    paragraphs: [
      "Provides for a National Election Committee responsible for overseeing and supervising internal organisational election procedures in accordance with the Constitution.",
    ],
  },
  {
    num: "07",
    title: "Candidate Selection Committees",
    paragraphs: [
      "Establishes Candidate Selection Committees at national and state levels to oversee candidate selection processes and provide an organised framework for electoral responsibilities.",
    ],
  },
  {
    num: "08",
    title: "Financial Management and Audit",
    paragraphs: [
      "Provides rules relating to the party's bank account, financial responsibilities, accounting and audit procedures to maintain financial discipline and public accountability.",
    ],
  },
  {
    num: "09",
    title: "Organisational Discipline and Accountability",
    paragraphs: [
      "Establishes disciplinary rules and organisational responsibilities so every member and office bearer performs assigned responsibilities with integrity and respect for organisational procedures.",
    ],
  },
  {
    num: "10",
    title: "Constitutional Amendments",
    paragraphs: [
      "Amendments may be made by the National Council through a two-thirds majority, in accordance with the prescribed constitutional procedure.",
    ],
  },
  {
    num: "11",
    title: "Dissolution of the Organisation",
    paragraphs: [
      "The party may be dissolved only through a 75% majority of the National Council, subject to applicable constitutional provisions—ensuring dissolution is a major collective decision rather than an individual action.",
    ],
  },
  {
    num: "12",
    title: "Importance of the Constitution",
    paragraphs: [
      "Provides the foundation for democratic organisational functioning, clearly defined leadership responsibilities, transparent internal procedures, membership participation and discipline, financial accountability, organisational continuity, and constitutional decision-making.",
    ],
  },
];

export function ConstitutionClient({
  chapters,
  pdfUrl,
}: {
  chapters: ConstitutionChapter[];
  pdfUrl: string;
}) {
  const { t } = useLanguage();
  const [search, setSearch] = useState("");
  const [viewMode, setViewMode] = useState<"chapters" | "overview">("overview");
  const [openChapterId, setOpenChapterId] = useState<number | null>(
    chapters[0]?.id ?? null
  );

  const parsedChapters = useMemo(() => {
    const q = search.trim().toLowerCase();
    return chapters
      .map((ch) => {
        let articles: ConstitutionArticle[] = [];
        try {
          articles = JSON.parse(ch.articles_json || "[]");
        } catch {
          articles = [];
        }
        const filteredArticles = q
          ? articles.filter(
              (a) =>
                a.number.toLowerCase().includes(q) ||
                a.title_en.toLowerCase().includes(q) ||
                a.title_hi.toLowerCase().includes(q) ||
                a.text_en.toLowerCase().includes(q) ||
                a.text_hi.toLowerCase().includes(q)
            )
          : articles;
        return { ...ch, articles: filteredArticles };
      })
      .filter((ch) => {
        if (!q) return true;
        return (
          ch.title_en.toLowerCase().includes(q) ||
          ch.title_hi.toLowerCase().includes(q) ||
          ch.articles.length > 0
        );
      });
  }, [chapters, search]);

  return (
    <div>
      <PageHero
        eyebrow={t("Official Governance Document", "आधिकारिक संवैधानिक दस्तावेज़")}
        title={t(
          "Constitution of Rashtriya Parivartan Party (Akhand Bharat)",
          "राष्ट्रीय परिवर्तन पार्टी (अखंड भारत) का संविधान"
        )}
        subtitle={t(
          "Organized chapter-wise and article-wise. Incomplete provisions and Article 28 remain marked pending until the complete approved text is supplied by the party.",
          "अध्याय-वार एवं अनुच्छेद-वार व्यवस्थित। अनुच्छेद 28 तथा अन्य अपूर्ण प्रावधान दल द्वारा पूर्ण स्वीकृत पाठ उपलब्ध कराए जाने तक लंबित चिह्नित रहेंगे।"
        )}
        breadcrumb={t("Party Constitution", "दल का संविधान")}
        accentColor="green"
        rightSlot={
          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              href="/constitution/flipbook"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-[#FF6B00] to-amber-500 hover:brightness-110 text-white text-xs sm:text-sm font-extrabold px-5 py-3 rounded-xl shadow-lg transition-all"
            >
              <BookOpenCheck className="w-4 h-4" />
              <span>{t("View PDF (Interactive FlipBook)", "इंटरैक्टिव फ्लिपबुक देखें")}</span>
            </Link>
            <a
              href={pdfUrl}
              download
              className="inline-flex items-center gap-1.5 bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs sm:text-sm font-bold px-4 py-3 rounded-xl transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>{t("Download PDF", "पीडीएफ डाउनलोड")}</span>
            </a>
            <button
              type="button"
              onClick={() => window.open(pdfUrl, "_blank")}
              className="inline-flex items-center gap-1.5 bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs sm:text-sm font-bold px-4 py-3 rounded-xl transition-colors"
            >
              <Printer className="w-4 h-4" />
              <span>{t("Print", "प्रिंट")}</span>
            </button>
          </div>
        }
      />

      <section className="py-10 max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sidebar Chapter Navigation */}
        <aside className="lg:col-span-4 space-y-4">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                if (e.target.value.trim()) setViewMode("chapters");
              }}
              placeholder={t("Search chapters or articles...", "अध्याय या अनुच्छेद खोजें...")}
              className="w-full pl-9 pr-3 py-2.5 border border-slate-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#FF6B00]"
            />
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 space-y-1">
            <div className="text-xs font-bold uppercase text-slate-500 px-2 py-1">
              {t("Chapters", "अध्याय सूची")}
            </div>
            {chapters.map((ch) => (
              <button
                key={ch.id}
                type="button"
                onClick={() => {
                  setViewMode("chapters");
                  setOpenChapterId(ch.id);
                  setTimeout(() => {
                    const el = document.getElementById(`chapter-${ch.chapter_number}`);
                    el?.scrollIntoView({ behavior: "smooth", block: "start" });
                  }, 50);
                }}
                className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold transition-colors flex items-center justify-between ${
                  openChapterId === ch.id
                    ? "bg-[#0B2241] text-white"
                    : "text-slate-700 hover:bg-slate-200/70"
                }`}
              >
                <span>
                  {t(`Chapter ${ch.chapter_number}:`, `अध्याय ${ch.chapter_number}:`)}{" "}
                  {t(ch.title_en, ch.title_hi)}
                </span>
              </button>
            ))}
          </div>
        </aside>

        {/* Main Expandable Chapters */}
        <div className="lg:col-span-8 space-y-4">
          {/* Interactive 3D FlipBook Launch Card */}
          <div className="bg-gradient-to-r from-[#0B2241] via-[#13315C] to-[#0B2241] text-white rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-md border border-slate-200">
            <div className="space-y-1">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#FF6B00]">
                {t("3D Book Experience", "3D पुस्तक अनुभव")}
              </div>
              <h2 className="text-lg sm:text-xl font-extrabold">
                {t("Read Constitution in Interactive 3D FlipBook", "संविधान को इंटरैक्टिव 3D फ्लिपबुक में पढ़ें")}
              </h2>
              <p className="text-xs text-slate-300">
                {t(
                  "Open the full-screen 2-page spread book reader with page-turn controls, zoom/fullscreen, and PDF download.",
                  "फुल-स्क्रीन 2-पेज ओपन-बुक रीडर में पेज-टर्न, फुलस्क्रीन और पीडीएफ डाउनलोड के साथ पढ़ें।"
                )}
              </p>
            </div>
            <Link
              href="/constitution/flipbook"
              className="shrink-0 inline-flex items-center justify-center gap-2 bg-[#FF6B00] hover:bg-[#e05e00] text-white text-xs sm:text-sm font-extrabold px-5 py-3 rounded-xl shadow-lg transition-colors"
            >
              <BookOpenCheck className="w-4 h-4" />
              <span>{t("Open FlipBook Reader", "फ्लिपबुक खोलें")}</span>
            </Link>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-3 text-xs sm:text-sm text-amber-900">
            <AlertTriangle className="w-5 h-5 text-[#FF6B00] shrink-0 mt-0.5" />
            <div>
              <strong>{t("Editorial Integrity Notice:", "संपादकीय सत्यनिष्ठा सूचना:")}</strong>{" "}
              {t(
                "No constitutional provisions have been invented. Article 28 and incomplete provisions remain marked pending until the complete approved constitution document is supplied by the party.",
                "कोई भी संवैधानिक प्रावधान गढ़ा नहीं गया है। अनुच्छेद 28 तथा अपूर्ण प्रावधान दल द्वारा पूर्ण स्वीकृत दस्तावेज़ उपलब्ध कराए जाने तक लंबित रहेंगे।"
              )}
            </div>
          </div>

          {/* View Switcher Tabs */}
          <div className="flex flex-wrap gap-2 bg-slate-100 p-1.5 rounded-xl border border-slate-200">
            <button
              type="button"
              onClick={() => setViewMode("overview")}
              className={`flex-1 sm:flex-none px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                viewMode === "overview"
                  ? "bg-gradient-to-r from-[#0B2241] to-[#13315C] text-white shadow-sm"
                  : "text-slate-700 hover:bg-white"
              }`}
            >
              {t("Constitutional Framework (12 Sections)", "संवैधानिक ढाँचा (12 अनुभाग)")}
            </button>
            <button
              type="button"
              onClick={() => setViewMode("chapters")}
              className={`flex-1 sm:flex-none px-4 py-2 rounded-lg text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                viewMode === "chapters"
                  ? "bg-gradient-to-r from-[#FF6B00] to-[#C8102E] text-white shadow-sm"
                  : "text-slate-700 hover:bg-white"
              }`}
            >
              {t("Full Chapters & Articles", "पूर्ण अध्याय एवं अनुच्छेद")}
            </button>
          </div>

          {viewMode === "overview" && (
            <div className="space-y-4">
              {CONSTITUTION_OVERVIEW.map((sec) => (
                <div
                  key={sec.num}
                  className="bg-white border border-slate-200 border-l-4 border-l-[#138808] rounded-2xl p-5 sm:p-6 shadow-xs hover:shadow-md transition-shadow space-y-2.5"
                >
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-[11px] font-extrabold text-[#138808]">
                      {sec.num}
                    </span>
                    <h3 className="text-base sm:text-lg font-extrabold text-[#0B2241]">
                      {sec.title}
                    </h3>
                  </div>
                  <div className="space-y-2 text-xs sm:text-sm text-slate-700 leading-relaxed">
                    {sec.paragraphs.map((p, i) => (
                      <p key={i}>{p}</p>
                    ))}
                  </div>
                  {sec.badges && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                      {sec.badges.map((b) => (
                        <div
                          key={b}
                          className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-[#0B2241]"
                        >
                          <Scale className="w-3.5 h-3.5 text-[#FF6B00] shrink-0" />
                          <span>{b}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs sm:text-sm text-slate-700">
                  <strong className="text-[#0B2241]">Official Constitution Document:</strong>{" "}
                  Official PDF link to be updated by the administrator after final approved document is available.
                </div>
                <button
                  type="button"
                  onClick={() => setViewMode("chapters")}
                  className="inline-flex items-center gap-1.5 bg-[#0B2241] text-white text-xs font-bold px-4 py-2.5 rounded-xl hover:bg-[#13315C] cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4 text-amber-300" />
                  <span>{t("View Chapter-Wise Articles", "अध्याय-वार अनुच्छेद देखें")}</span>
                </button>
              </div>
            </div>
          )}

          {viewMode === "chapters" && parsedChapters.map((ch) => {
            const isOpen = openChapterId === ch.id || search.trim().length > 0;
            return (
              <div
                key={ch.id}
                id={`chapter-${ch.chapter_number}`}
                className="border border-slate-200 rounded-xl bg-white overflow-hidden shadow-xs"
              >
                <button
                  type="button"
                  onClick={() => setOpenChapterId(isOpen ? null : ch.id)}
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 bg-slate-50 hover:bg-slate-100 transition-colors text-left"
                >
                  <div className="flex items-center gap-3">
                    <BookOpen className="w-5 h-5 text-[#C8102E] shrink-0" />
                    <div>
                      <div className="text-xs font-bold uppercase text-[#FF6B00]">
                        {t(`Chapter ${ch.chapter_number}`, `अध्याय ${ch.chapter_number}`)}
                        {ch.is_pending === 1 && (
                          <span className="ml-2 bg-amber-100 text-amber-800 px-2 py-0.5 rounded text-[10px]">
                            {t("Pending Full Text", "पूर्ण पाठ प्रतीक्षारत")}
                          </span>
                        )}
                      </div>
                      <h2 className="text-base sm:text-lg font-extrabold text-[#0B2241]">
                        {t(ch.title_en, ch.title_hi)}
                      </h2>
                    </div>
                  </div>
                  <ChevronDown
                    className={`w-5 h-5 text-slate-500 transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="p-5 space-y-4 border-t border-slate-200">
                    {ch.articles.map((art) => (
                      <div
                        key={art.number}
                        className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-1.5"
                      >
                        <div className="text-xs font-bold text-[#C8102E]">
                          {art.number} — {t(art.title_en, art.title_hi)}
                        </div>
                        <p className="text-sm text-slate-700 leading-relaxed">
                          {t(art.text_en, art.text_hi)}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

