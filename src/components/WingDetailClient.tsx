"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Info,
  Sparkles,
  Users,
} from "lucide-react";
import type { WingDetailContent } from "@/data/wingDetails";
import { PageHero } from "./PageHero";

function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      } ${className}`}
    >
      {children}
    </div>
  );
}

const ABOUT_MENU_PAGES = [
  { href: "/about", label: "About the Party", hi: "दल का परिचय" },
  { href: "/constitution", label: "Party Constitution", hi: "दल का संविधान" },
  { href: "/wings/national-council", slug: "national-council", label: "National Council", hi: "राष्ट्रीय परिषद" },
  { href: "/wings/national-executive", slug: "national-executive", label: "National Executive", hi: "राष्ट्रीय कार्यकारिणी" },
  { href: "/wings/womens-wing", slug: "womens-wing", label: "Women's Wing", hi: "महिला प्रकोष्ठ" },
  { href: "/wings/youth-wing", slug: "youth-wing", label: "Youth Wing", hi: "युवा प्रकोष्ठ" },
  { href: "/wings/farmers-wing", slug: "farmers-wing", label: "Farmers' Wing", hi: "किसान प्रकोष्ठ" },
  { href: "/wings/departments", slug: "departments", label: "Cells & Departments", hi: "प्रकोष्ठ एवं विभाग" },
];

const CARD_PALETTES = [
  "from-orange-50/90 via-white to-amber-50/40 border-orange-200/80 border-l-[#FF6B00]",
  "from-rose-50/90 via-white to-red-50/40 border-rose-200/80 border-l-[#C8102E]",
  "from-blue-50/90 via-white to-indigo-50/40 border-blue-200/80 border-l-[#0B2241]",
  "from-emerald-50/90 via-white to-green-50/40 border-emerald-200/80 border-l-[#138808]",
];

export function WingDetailClient({
  detail,
  cmsTitleEn,
  cmsTitleHi,
  cmsContentEn,
  cmsContentHi,
}: {
  detail: WingDetailContent;
  cmsTitleEn?: string;
  cmsTitleHi?: string;
  cmsContentEn?: string;
  cmsContentHi?: string;
}) {
  const [activeSection, setActiveSection] = useState(detail.sections[0]?.id || "");
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        setScrollProgress(Math.min(100, Math.round((window.scrollY / docHeight) * 100)));
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting);
        if (visible?.target?.id) {
          setActiveSection(visible.target.id);
        }
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: 0.05 }
    );

    detail.sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, [detail.sections]);

  return (
    <div className="bg-gradient-to-b from-orange-50/35 via-slate-50 to-emerald-50/30 relative">
      {/* Live Reading Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-1 z-50 bg-transparent pointer-events-none">
        <div
          className="h-full tricolor-accent-line transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <PageHero
        eyebrow={detail.eyebrow}
        title={`${cmsTitleEn || detail.title} — ${cmsTitleHi || detail.titleHi}`}
        subtitle={detail.subtitle}
        breadcrumb={cmsTitleEn || detail.title}
        accentColor={detail.accentColor === "navy" ? "saffron" : detail.accentColor}
        rightSlot={
          <div className="flex items-center gap-3.5 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 shadow-xl">
            <div className="relative w-14 h-14 rounded-full bg-white p-1 shrink-0 ring-4 ring-[#FF6B00]/35 animate-float-slow">
              <Image
                src="/images/party-logo.png"
                alt="Official Red Rose Emblem"
                fill
                className="object-contain p-1"
              />
            </div>
            <div className="text-xs space-y-1">
              <div className="font-extrabold text-amber-300">राष्ट्र प्रथम, जनहित सर्वोपरि</div>
              <div className="inline-flex items-center gap-1 text-[11px] bg-white/15 px-2.5 py-0.5 rounded-full text-white font-semibold">
                <Clock className="w-3 h-3 text-amber-300" />
                <span>{detail.badgeText}</span>
              </div>
            </div>
          </div>
        }
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Sticky Left Sidebar */}
        <aside className="lg:col-span-3 lg:sticky lg:top-24 space-y-4">
          {/* Section Navigator */}
          <div className="bg-white/95 border border-slate-200 rounded-2xl overflow-hidden shadow-md">
            <div className={`h-1.5 w-full bg-gradient-to-r ${detail.headerGradient}`} />
            <div className="p-4">
              <div className="flex items-center justify-between px-2 pb-2 border-b border-slate-100">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0B2241]">
                  Page Sections
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-orange-100 text-[#FF6B00]">
                  {scrollProgress}%
                </span>
              </div>
              <nav className="mt-2 flex lg:flex-col gap-1 overflow-x-auto pb-1">
                {detail.sections.map((s) => {
                  const active = activeSection === s.id;
                  return (
                    <a
                      key={s.id}
                      href={`#${s.id}`}
                      onClick={() => setActiveSection(s.id)}
                      className={`shrink-0 flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                        active
                          ? "bg-gradient-to-r from-[#FF6B00] to-[#C8102E] text-white shadow-sm"
                          : "text-slate-700 hover:bg-orange-50 hover:text-[#C8102E]"
                      }`}
                    >
                      <span className={`text-[10px] font-black w-5 ${active ? "text-amber-200" : "text-[#FF6B00]"}`}>
                        {s.num}
                      </span>
                      <span className="truncate">{s.title}</span>
                    </a>
                  );
                })}
              </nav>
            </div>
          </div>

          {/* All 8 About Menu Pages Switcher */}
          <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm space-y-2">
            <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 px-2 pb-1.5 border-b border-slate-100">
              About Menu Pages
            </div>
            <div className="space-y-1">
              {ABOUT_MENU_PAGES.map((p) => {
                const isCurrent = p.slug === detail.slug;
                return (
                  <Link
                    key={p.href}
                    href={p.href}
                    className={`block px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                      isCurrent
                        ? "bg-[#0B2241] text-white shadow-xs"
                        : "text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    {p.label}
                  </Link>
                );
              })}
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <div className="lg:col-span-9 space-y-7">
          {/* CMS Intro Banner if customized in Admin */}
          {(cmsContentEn || cmsContentHi) && (
            <Reveal>
              <div className={`bg-gradient-to-r ${detail.headerGradient} text-white rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden`}>
                <div className="h-1.5 w-full tricolor-accent-line absolute top-0 left-0 right-0" />
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-amber-300 mb-2">
                  <Sparkles className="w-4 h-4" />
                  <span>Official Overview</span>
                </div>
                {cmsContentEn && (
                  <p className="text-sm sm:text-base text-slate-100 leading-relaxed">{cmsContentEn}</p>
                )}
                {cmsContentHi && (
                  <p className="text-xs sm:text-sm text-amber-100/90 leading-relaxed mt-2">{cmsContentHi}</p>
                )}
              </div>
            </Reveal>
          )}

          {detail.sections.map((sec, idx) => {
            const isLast = idx === detail.sections.length - 1;
            if (isLast) {
              return (
                <Reveal key={sec.id} delay={60}>
                  <section
                    id={sec.id}
                    className={`scroll-mt-24 bg-gradient-to-br ${detail.headerGradient} text-white rounded-3xl p-7 sm:p-10 shadow-2xl space-y-4 relative overflow-hidden`}
                  >
                    <div className="h-1.5 w-full tricolor-accent-line absolute top-0 left-0 right-0" />
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-extrabold uppercase tracking-wider text-amber-300">
                      {sec.num}. {sec.title}
                    </div>
                    <div className="space-y-2.5 text-sm text-slate-100 leading-relaxed max-w-3xl">
                      {sec.paragraphs?.map((p, i) => (
                        <p key={i}>{p}</p>
                      ))}
                    </div>
                    <div className="flex flex-wrap gap-3 pt-2">
                      <Link
                        href="/join"
                        className="inline-flex items-center gap-2 bg-gradient-to-r from-[#FF6B00] to-[#C8102E] hover:brightness-110 text-white text-xs sm:text-sm font-bold px-6 py-3 rounded-xl shadow-lg transition-all group"
                      >
                        <span>Join the Party</span>
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      </Link>
                      <Link
                        href="/organization"
                        className="bg-white/10 hover:bg-white/20 border border-white/25 text-white text-xs sm:text-sm font-bold px-6 py-3 rounded-xl transition-all"
                      >
                        Explore Organization
                      </Link>
                    </div>
                  </section>
                </Reveal>
              );
            }

            return (
              <Reveal key={sec.id} delay={50}>
                <section
                  id={sec.id}
                  className="scroll-mt-24 bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-md hover:shadow-lg transition-shadow space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-50 border border-orange-200 text-xs font-extrabold uppercase tracking-wider text-[#FF6B00]">
                        {sec.num}
                      </span>
                      <h2 className="text-xl sm:text-2xl font-extrabold text-[#0B2241] mt-2">
                        {sec.title}
                      </h2>
                    </div>
                    {sec.badge && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-[11px] font-bold text-amber-800">
                        <Clock className="w-3.5 h-3.5 text-[#FF6B00] animate-pulse" />
                        {sec.badge}
                      </span>
                    )}
                  </div>

                  {sec.paragraphs && (
                    <div className="space-y-3 text-sm text-slate-700 leading-relaxed">
                      {sec.paragraphs.map((p, i) => (
                        <p key={i}>{p}</p>
                      ))}
                    </div>
                  )}

                  {sec.badges && (
                    <div className="flex flex-wrap gap-2.5 pt-1">
                      {sec.badges.map((b) => (
                        <span
                          key={b}
                          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-xs font-bold text-amber-800"
                        >
                          <Users className="w-3.5 h-3.5 text-[#FF6B00]" />
                          {b}
                        </span>
                      ))}
                    </div>
                  )}

                  {sec.bullets && (
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                      {sec.bullets.map((b) => (
                        <li
                          key={b}
                          className="flex items-start gap-2.5 bg-slate-50 hover:bg-orange-50/40 p-3.5 rounded-xl border border-slate-200 text-xs sm:text-sm text-slate-700 transition-colors"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#138808] shrink-0 mt-0.5" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {sec.cards && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-1">
                      {sec.cards.map((c, cIdx) => (
                        <div
                          key={c.title}
                          className={`p-4 rounded-2xl bg-gradient-to-br border border-l-4 hover:-translate-y-0.5 hover:shadow-md transition-all space-y-1.5 ${
                            CARD_PALETTES[cIdx % CARD_PALETTES.length]
                          }`}
                        >
                          <h3 className="font-extrabold text-[#0B2241] text-sm">{c.title}</h3>
                          <p className="text-xs text-slate-700 leading-relaxed">{c.desc}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </section>
              </Reveal>
            );
          })}

          {/* Admin CMS Notice */}
          <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-start gap-3 text-xs sm:text-sm text-amber-900">
            <Info className="w-5 h-5 text-[#FF6B00] shrink-0 mt-0.5" />
            <span>
              Content, office bearers, and photographs for{" "}
              <strong>{cmsTitleEn || detail.title}</strong> are independently manageable via the{" "}
              <Link href="/admin" className="font-bold underline">
                Admin CMS Dashboard
              </Link>
              .
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

