"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Download,
  Printer,
  Maximize2,
  Minimize2,
  List,
  AlertTriangle,
} from "lucide-react";
import type { ConstitutionArticle, ConstitutionChapter } from "@/lib/types";

interface FlipBookReaderProps {
  chapters: ConstitutionChapter[];
  pdfUrl: string;
}

interface BookPage {
  id: string;
  pageNumber: number;
  label: string;
  render: () => React.ReactNode;
}

export function FlipBookReader({ chapters, pdfUrl }: FlipBookReaderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [spreadIndex, setSpreadIndex] = useState(0);
  const [mobilePageIndex, setMobilePageIndex] = useState(0);
  const [flipping, setFlipping] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [chaptersOpen, setChaptersOpen] = useState(false);

  const bookPages: BookPage[] = useMemo(() => {
    const pages: BookPage[] = [];

    // Page 1: Navy Cover Page
    pages.push({
      id: "cover",
      pageNumber: 1,
      label: "Cover Page",
      render: () => (
        <div className="h-full bg-gradient-to-br from-[#071529] via-[#0B2241] to-[#13315C] text-white p-7 sm:p-10 flex flex-col justify-between relative overflow-hidden">
          <div className="h-1.5 w-full tricolor-accent-line absolute top-0 left-0 right-0" />
          <div className="flex flex-col items-center text-center pt-4 space-y-4">
            <div className="relative w-20 h-20 rounded-full bg-white p-1.5 shadow-xl ring-4 ring-[#FF6B00]/40">
              <Image
                src="/images/party-logo.png"
                alt="Official Red Rose Emblem"
                fill
                className="object-contain p-1.5"
              />
            </div>
            <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-amber-300">
              राष्ट्रीय परिवर्तन पार्टी (अखंड भारत)
            </div>
          </div>

          <div className="text-center space-y-3 my-auto">
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight leading-tight uppercase">
              Rashtriya Parivartan Party
              <span className="block text-[#FF6B00] text-lg sm:text-xl mt-1">
                (Akhand Bharat)
              </span>
            </h2>
            <div className="inline-block px-4 py-1 rounded-full bg-[#FF6B00] text-white text-xs font-extrabold uppercase tracking-wider shadow">
              Party Constitution • Volume 1
            </div>
            <p className="text-xs text-slate-300 max-w-xs mx-auto leading-relaxed pt-1">
              राष्ट्र हित | जन हित | सामाजिक न्याय | समृद्ध भारत
            </p>
          </div>

          <div className="border-t border-white/15 pt-4 text-center space-y-0.5">
            <div className="text-[10px] uppercase tracking-widest text-slate-400">
              Founder &amp; National President
            </div>
            <div className="text-sm font-extrabold text-white">
              Shri Anendra Kumar Singh
            </div>
            <div className="text-[11px] text-amber-300">
              National HQ: Lucknow • Central Office: Noida
            </div>
          </div>
        </div>
      ),
    });

    // Page 2: Official Founding Document Info Page
    pages.push({
      id: "founding-info",
      pageNumber: 2,
      label: "Official Founding Document",
      render: () => (
        <div className="h-full bg-white text-slate-900 p-7 sm:p-10 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="text-center border-b border-slate-200 pb-4">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-[#FF6B00]">
                Official Founding Document
              </div>
              <h2 className="text-lg sm:text-xl font-black text-[#0B2241] mt-1">
                RASHTRIYA PARIVARTAN PARTY (AKHAND BHARAT)
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                Party Constitution &amp; Organizational Framework
              </p>
            </div>

            <div className="bg-amber-50/60 border border-amber-200 rounded-xl p-4 space-y-2.5 text-xs">
              <div className="flex justify-between gap-2 border-b border-amber-200/60 pb-1.5">
                <span className="text-slate-500 font-semibold">Party Name (Hindi):</span>
                <span className="font-bold text-[#0B2241] text-right">राष्ट्रीय परिवर्तन पार्टी (अखंड भारत)</span>
              </div>
              <div className="flex justify-between gap-2 border-b border-amber-200/60 pb-1.5">
                <span className="text-slate-500 font-semibold">Short Name:</span>
                <span className="font-bold text-[#C8102E]">रापपा (अखंड भारत)</span>
              </div>
              <div className="flex justify-between gap-2 border-b border-amber-200/60 pb-1.5">
                <span className="text-slate-500 font-semibold">Founder &amp; President:</span>
                <span className="font-bold text-[#0B2241]">Shri Anendra Kumar Singh</span>
              </div>
              <div className="flex justify-between gap-2 border-b border-amber-200/60 pb-1.5">
                <span className="text-slate-500 font-semibold">National HQ:</span>
                <span className="font-bold text-[#0B2241]">Lucknow, Uttar Pradesh</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-slate-500 font-semibold">Central Office:</span>
                <span className="font-bold text-[#0B2241]">Noida, Gautam Buddha Nagar, UP</span>
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-xs text-slate-700 leading-relaxed italic">
              &ldquo;Committed to Rashtra Hit (National Interest), Jan Hit (Public Welfare), Samajik Nyay (Social Justice), and Samriddh Bharat (Prosperous India) under the Constitution of India.&rdquo;
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-bold text-slate-400 border-t border-slate-100 pt-3">
            <span>PAGE 2</span>
            <span>RPP (AKHAND BHARAT)</span>
          </div>
        </div>
      ),
    });

    // Chapters 1..N as clean book pages
    chapters.forEach((ch, idx) => {
      let articles: ConstitutionArticle[] = [];
      try {
        articles = JSON.parse(ch.articles_json || "[]");
      } catch {
        articles = [];
      }

      pages.push({
        id: `chapter-${ch.chapter_number}`,
        pageNumber: idx + 3,
        label: `Chapter ${ch.chapter_number}: ${ch.title_en}`,
        render: () => (
          <div className="h-full bg-white text-slate-900 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto">
            <div className="space-y-4">
              <div className="border-b-2 border-[#0B2241]/15 pb-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#FF6B00]">
                    Chapter {ch.chapter_number} / अध्याय {ch.chapter_number}
                  </span>
                  {ch.is_pending === 1 && (
                    <span className="inline-flex items-center gap-1 bg-amber-100 text-amber-800 text-[10px] font-bold px-2 py-0.5 rounded-full">
                      <AlertTriangle className="w-3 h-3" />
                      Pending Full Text
                    </span>
                  )}
                </div>
                <h2 className="text-lg sm:text-xl font-extrabold text-[#0B2241] mt-1">
                  {ch.title_en}
                </h2>
                <p className="text-xs font-bold text-[#C8102E] mt-0.5">{ch.title_hi}</p>
              </div>

              <div className="space-y-3">
                {articles.map((art) => (
                  <div
                    key={art.number}
                    className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5"
                  >
                    <div className="text-xs font-extrabold text-[#0B2241]">
                      <span className="text-[#C8102E]">{art.number}:</span> {art.title_en}
                    </div>
                    <div className="text-[11px] font-bold text-[#FF6B00]">{art.title_hi}</div>
                    <p className="text-xs text-slate-700 leading-relaxed">{art.text_en}</p>
                    <p className="text-[11px] text-slate-600 leading-relaxed pt-1 border-t border-slate-200/70">
                      {art.text_hi}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] font-bold text-slate-400 border-t border-slate-100 pt-3 mt-4">
              <span>PAGE {idx + 3}</span>
              <span>CHAPTER {ch.chapter_number}</span>
            </div>
          </div>
        ),
      });
    });

    return pages;
  }, [chapters]);

  const totalSpreads = Math.max(1, Math.ceil(bookPages.length / 2));

  const triggerFlip = () => {
    setFlipping(true);
    setTimeout(() => setFlipping(false), 220);
  };

  const goPrev = useCallback(() => {
    triggerFlip();
    setSpreadIndex((s) => Math.max(0, s - 1));
    setMobilePageIndex((p) => Math.max(0, p - 1));
  }, []);

  const goNext = useCallback(() => {
    triggerFlip();
    setSpreadIndex((s) => Math.min(totalSpreads - 1, s + 1));
    setMobilePageIndex((p) => Math.min(bookPages.length - 1, p + 1));
  }, [totalSpreads, bookPages.length]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [goNext, goPrev]);

  const toggleFullscreen = async () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      await containerRef.current.requestFullscreen();
      setIsFullscreen(true);
    } else {
      await document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  const leftPage = bookPages[spreadIndex * 2];
  const rightPage = bookPages[spreadIndex * 2 + 1];

  return (
    <div
      ref={containerRef}
      className="min-h-screen bg-gradient-to-b from-[#071222] via-[#0B1B33] to-[#06101E] text-white flex flex-col select-none"
    >
      {/* Top Reader Toolbar */}
      <header className="border-b border-white/10 bg-[#081529]/95 backdrop-blur px-3 sm:px-6 h-16 flex items-center justify-between gap-3 sticky top-0 z-30">
        <div className="flex items-center gap-3 min-w-0">
          <Link
            href="/constitution"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold text-white transition-colors shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Exit Reader</span>
          </Link>

          <div className="hidden sm:flex items-center gap-2.5 min-w-0">
            <div className="relative w-8 h-8 rounded-full bg-white overflow-hidden shrink-0">
              <Image
                src="/images/party-logo.png"
                alt="RPP Logo"
                fill
                className="object-contain p-0.5"
              />
            </div>
            <div className="min-w-0">
              <div className="text-xs font-extrabold text-[#FF6B00] uppercase tracking-wider truncate">
                Rashtriya Parivartan Party (Akhand Bharat)
              </div>
              <div className="text-[11px] text-slate-300 truncate">
                Party Constitution • Interactive 3D Open-Book Spread
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {/* Chapters Quick Jump */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setChaptersOpen((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold transition-colors"
            >
              <List className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Chapters</span>
            </button>
            {chaptersOpen && (
              <div className="absolute right-0 top-full mt-2 w-64 max-h-80 overflow-y-auto bg-[#0F2442] border border-white/15 rounded-xl shadow-2xl p-1.5 z-40">
                {bookPages.map((pg, idx) => (
                  <button
                    key={pg.id}
                    type="button"
                    onClick={() => {
                      setSpreadIndex(Math.floor(idx / 2));
                      setMobilePageIndex(idx);
                      setChaptersOpen(false);
                    }}
                    className={`w-full text-left px-3 py-2 rounded-lg text-xs font-semibold truncate ${
                      Math.floor(idx / 2) === spreadIndex
                        ? "bg-[#FF6B00] text-white"
                        : "text-slate-200 hover:bg-white/10"
                    }`}
                  >
                    {pg.pageNumber}. {pg.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-bold transition-colors"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print</span>
          </button>

          <a
            href={pdfUrl}
            download
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-[#FF6B00] hover:bg-[#e05e00] text-white text-xs font-extrabold shadow transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download PDF</span>
          </a>

          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label="Toggle Fullscreen"
            className="hidden sm:inline-flex p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
          >
            {isFullscreen ? (
              <Minimize2 className="w-4 h-4" />
            ) : (
              <Maximize2 className="w-4 h-4" />
            )}
          </button>
        </div>
      </header>

      {/* Main 3D Open-Book Stage */}
      <main className="flex-1 flex items-center justify-center p-3 sm:p-6 relative">
        <button
          type="button"
          onClick={goPrev}
          disabled={spreadIndex === 0}
          aria-label="Previous Spread"
          className="hidden md:flex absolute left-4 lg:left-8 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/10 hover:bg-[#FF6B00] disabled:opacity-30 disabled:hover:bg-white/10 items-center justify-center transition-colors shadow-xl"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <button
          type="button"
          onClick={goNext}
          disabled={spreadIndex >= totalSpreads - 1}
          aria-label="Next Spread"
          className="hidden md:flex absolute right-4 lg:right-8 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white/10 hover:bg-[#FF6B00] disabled:opacity-30 disabled:hover:bg-white/10 items-center justify-center transition-colors shadow-xl"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* DESKTOP 2-PAGE OPEN-BOOK SPREAD */}
        <div
          className={`hidden md:grid grid-cols-2 max-w-5xl w-full h-[540px] lg:h-[580px] rounded-2xl overflow-hidden shadow-[0_25px_70px_rgba(0,0,0,0.65)] bg-white transition-transform duration-200 ${
            flipping ? "scale-[0.985]" : "scale-100"
          }`}
        >
          <div className="relative h-full overflow-hidden border-r border-slate-200">
            {leftPage?.render()}
            <div className="pointer-events-none absolute inset-y-0 right-0 w-7 bg-gradient-to-l from-black/15 to-transparent" />
          </div>

          <div className="relative h-full overflow-hidden">
            {rightPage ? (
              rightPage.render()
            ) : (
              <div className="h-full bg-slate-50 flex flex-col items-center justify-center p-8 text-center space-y-2">
                <div className="relative w-16 h-16 rounded-full bg-white p-1 border border-slate-200">
                  <Image
                    src="/images/party-logo.png"
                    alt="RPP Emblem"
                    fill
                    className="object-contain p-1"
                  />
                </div>
                <div className="text-sm font-extrabold text-[#0B2241]">
                  End of Constitution Volume 1
                </div>
                <div className="text-xs text-slate-500">
                  Rashtriya Parivartan Party (Akhand Bharat)
                </div>
              </div>
            )}
            <div className="pointer-events-none absolute inset-y-0 left-0 w-7 bg-gradient-to-r from-black/15 to-transparent" />
          </div>
        </div>

        {/* MOBILE 1-PAGE VIEW */}
        <div className="md:hidden w-full max-w-md h-[520px] rounded-2xl overflow-hidden shadow-2xl bg-white">
          {bookPages[mobilePageIndex]?.render()}
        </div>
      </main>

      {/* Bottom Controls Bar */}
      <footer className="border-t border-white/10 bg-[#081529]/95 px-4 sm:px-8 py-3 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
        <div className="text-slate-300 font-semibold">
          <span className="hidden md:inline">
            Spread <strong className="text-white">{spreadIndex + 1}</strong> of{" "}
            <strong className="text-white">{totalSpreads}</strong> (Pages{" "}
            {spreadIndex * 2 + 1}
            {rightPage ? `–${spreadIndex * 2 + 2}` : ""} of {bookPages.length})
          </span>
          <span className="md:hidden">
            Page <strong className="text-white">{mobilePageIndex + 1}</strong> of{" "}
            <strong className="text-white">{bookPages.length}</strong>
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={goPrev}
            disabled={spreadIndex === 0 && mobilePageIndex === 0}
            className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-40 font-bold"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Previous</span>
          </button>

          <div className="hidden md:flex items-center gap-1.5">
            {Array.from({ length: totalSpreads }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setSpreadIndex(idx)}
                aria-label={`Spread ${idx + 1}`}
                className={`h-2 rounded-full transition-all ${
                  idx === spreadIndex ? "w-6 bg-[#FF6B00]" : "w-2 bg-white/30 hover:bg-white/60"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={goNext}
            disabled={
              spreadIndex >= totalSpreads - 1 && mobilePageIndex >= bookPages.length - 1
            }
            className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-40 font-bold"
          >
            <span>Next</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="hidden md:block text-[11px] text-slate-400">
          Use <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-white">←</kbd>{" "}
          <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-white">→</kbd> arrow keys to flip pages
        </div>
      </footer>
    </div>
  );
}
