"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  Search,
  Share2,
  Globe,
  MapPin,
  Phone,
  UserCheck,
  ChevronDown,
  Menu,
  X,
  HeartHandshake,
  UserPlus,
} from "lucide-react";
import { useLanguage } from "@/lib/i18n";

const MEDIA_DROPDOWN = [
  { href: "/media/press-releases", en: "Press Releases", hi: "प्रेस विज्ञप्ति" },
  { href: "/media/latest-news", en: "Latest News", hi: "ताज़ा समाचार" },
  { href: "/media/announcements", en: "Party Announcements", hi: "दल की घोषणाएँ" },
  { href: "/media/speeches", en: "Speeches", hi: "भाषण" },
  { href: "/media/interviews", en: "Interviews", hi: "साक्षात्कार" },
  { href: "/media/photo-gallery", en: "Photo Gallery", hi: "फोटो गैलरी" },
  { href: "/media/video-gallery", en: "Video Gallery", hi: "वीडियो गैलरी" },
  { href: "/media/media-coverage", en: "Press & Media Coverage", hi: "मीडिया कवरेज" },
  { href: "/media/publications", en: "Party Publications", hi: "दल के प्रकाशन" },
  { href: "/media/statements", en: "Official Statements", hi: "आधिकारिक वक्तव्य" },
];

const ABOUT_DROPDOWN = [
  { href: "/about", en: "About the Party", hi: "दल का परिचय" },
  { href: "/constitution", en: "Party Constitution", hi: "दल का संविधान" },
  { href: "/wings/national-council", en: "National Council", hi: "राष्ट्रीय परिषद" },
  { href: "/wings/national-executive", en: "National Executive", hi: "राष्ट्रीय कार्यकारिणी" },
  { href: "/wings/womens-wing", en: "Women's Wing", hi: "महिला प्रकोष्ठ" },
  { href: "/wings/youth-wing", en: "Youth Wing", hi: "युवा प्रकोष्ठ" },
  { href: "/wings/farmers-wing", en: "Farmers' Wing", hi: "किसान प्रकोष्ठ" },
  { href: "/wings/departments", en: "Cells & Departments", hi: "प्रकोष्ठ एवं विभाग" },
];

export function SiteHeader() {
  const { lang, toggleLang, t } = useLanguage();
  const router = useRouter();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [openMobileGroup, setOpenMobileGroup] = useState<string | null>(null);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (!q) return;
    setSearchOpen(false);
    router.push(`/search?q=${encodeURIComponent(q)}`);
  };

  const handleShare = async () => {
    const url = typeof window !== "undefined" ? window.location.href : "";
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Rashtriya Parivartan Party (Akhand Bharat)",
          url,
        });
        return;
      } catch {
        // ignore cancel
      }
    }
    if (navigator.clipboard && url) {
      await navigator.clipboard.writeText(url);
      alert(t("Website URL copied!", "वेबसाइट लिंक कॉपी हो गया!"));
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full shadow-md bg-white">
      {/* Tricolor Top Hairline */}
      <div className="h-1 w-full tricolor-bar" />

      {/* Level 1: Top Utility Navigation Bar (Desktop/Tablet) */}
      <div className="hidden md:block bg-[#0B2241] text-white text-xs border-b border-white/10">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-9 flex items-center justify-between gap-2">
          <div className="hidden md:flex items-center gap-2 text-amber-200/95 font-medium tracking-wide truncate">
            <span className="inline-block w-2 h-2 rounded-full bg-[#FF6B00]" />
            <span>
              {t(
                "Nation First, Public Welfare Above All • Rashtra Hit | Jan Hit | Samajik Nyay | Samriddh Bharat",
                "राष्ट्र प्रथम, जनहित सर्वोपरि • राष्ट्र हित | जन हित | सामाजिक न्याय | समृद्ध भारत"
              )}
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-4 ml-auto">
            <button
              type="button"
              onClick={() => setSearchOpen((v) => !v)}
              className="flex items-center gap-1 hover:text-[#FF6B00] transition-colors py-1"
              aria-label={t("Search", "खोजें")}
            >
              <Search className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{t("Search", "खोजें")}</span>
            </button>

            <button
              type="button"
              onClick={handleShare}
              className="hidden sm:flex items-center gap-1 hover:text-[#FF6B00] transition-colors py-1"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>{t("Share", "साझा करें")}</span>
            </button>

            <Link
              href="/join#status"
              className="flex items-center gap-1 hover:text-[#FF6B00] transition-colors py-1"
            >
              <UserCheck className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{t("Member Status", "सदस्य स्थिति")}</span>
            </Link>

            <Link
              href="/states"
              className="flex items-center gap-1 hover:text-[#FF6B00] transition-colors py-1"
            >
              <MapPin className="w-3.5 h-3.5" />
              <span>{t("State Websites", "प्रदेश वेबसाइट")}</span>
            </Link>

            <Link
              href="/contact"
              className="hidden sm:flex items-center gap-1 hover:text-[#FF6B00] transition-colors py-1"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>{t("Contact Us", "संपर्क करें")}</span>
            </Link>

            <button
              type="button"
              onClick={toggleLang}
              className="flex items-center gap-1 bg-white/10 hover:bg-[#FF6B00] text-white px-2.5 py-0.5 rounded font-semibold transition-colors"
              aria-label="Switch Language"
            >
              <Globe className="w-3 h-3" />
              <span>{lang === "en" ? "हिन्दी" : "English"}</span>
            </button>

            <Link
              href="/admin"
              className="hidden md:inline-flex items-center text-[11px] bg-white/10 hover:bg-white/20 px-2 py-0.5 rounded text-slate-200 transition-colors"
            >
              {t("CMS Admin", "एडमिन")}
            </Link>
          </div>
        </div>

        {/* Inline Search Bar */}
        {searchOpen && (
          <div className="bg-[#13315C] border-t border-white/10 py-2.5 px-3 sm:px-6">
            <form
              onSubmit={handleSearch}
              className="max-w-3xl mx-auto flex items-center gap-2"
            >
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t(
                  "Search news, press releases, constitution, states, leadership...",
                  "समाचार, प्रेस विज्ञप्ति, संविधान, प्रदेश, नेतृत्व खोजें..."
                )}
                className="flex-1 bg-white text-slate-900 text-sm px-3.5 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-[#FF6B00]"
                autoFocus
              />
              <button
                type="submit"
                className="bg-[#FF6B00] hover:bg-[#e05e00] text-white text-sm font-semibold px-4 py-2 rounded-md transition-colors"
              >
                {t("Search", "खोजें")}
              </button>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="p-2 text-slate-300 hover:text-white"
                aria-label="Close search"
              >
                <X className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}
      </div>

      {/* Level 2: Main Header Navigation */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 h-16 sm:h-20 flex items-center justify-between gap-3">
          {/* Left: Official Party Logo & Name */}
          <Link href="/" className="flex items-center gap-2 sm:gap-2.5 shrink-0 group">
            <div className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-full overflow-hidden border border-slate-200 bg-white shadow-sm shrink-0 group-hover:scale-105 transition-transform">
              <Image
                src="/images/party-logo.png"
                alt="Rashtriya Parivartan Party (Akhand Bharat) Official Logo"
                fill
                className="object-contain p-0.5"
                priority
              />
            </div>
            <div className="leading-tight">
              <div className="text-[13px] sm:text-[15px] font-extrabold text-[#0B2241] tracking-tight whitespace-nowrap">
                राष्ट्रीय परिवर्तन पार्टी{" "}
                <span className="text-[#C8102E]">(अखंड भारत)</span>
              </div>
              <div className="text-[10px] sm:text-[11px] font-semibold text-slate-600 whitespace-nowrap">
                Rashtriya Parivartan Party (Akhand Bharat)
              </div>
            </div>
          </Link>

          {/* Right: Desktop Navigation (Single-line clean layout) */}
          <nav
            aria-label="Primary Navigation"
            className="hidden xl:flex items-center gap-0.5 text-[12px] font-semibold text-slate-800 whitespace-nowrap"
          >
            <Link
              href="/"
              className="px-2 py-2 rounded hover:text-[#C8102E] hover:bg-slate-50 transition-colors"
            >
              {t("Home", "मुखपृष्ठ")}
            </Link>

            {/* About Dropdown */}
            <div className="relative group">
              <Link
                href="/about"
                className="flex items-center gap-0.5 px-2 py-2 rounded hover:text-[#C8102E] hover:bg-slate-50 transition-colors"
              >
                <span>{t("About", "दल परिचय")}</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </Link>
              <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all duration-150 absolute left-0 top-full w-56 bg-white shadow-xl rounded-b-lg border border-slate-200 border-t-2 border-t-[#FF6B00] py-1.5 z-50">
                {ABOUT_DROPDOWN.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block px-4 py-2 text-xs font-medium text-slate-700 hover:bg-orange-50 hover:text-[#C8102E] transition-colors"
                  >
                    {t(item.en, item.hi)}
                  </Link>
                ))}
              </div>
            </div>

            <Link
              href="/organization"
              className="px-2 py-2 rounded hover:text-[#C8102E] hover:bg-slate-50 transition-colors"
            >
              {t("Organization", "संगठन")}
            </Link>

            <Link
              href="/leadership"
              className="px-2 py-2 rounded hover:text-[#C8102E] hover:bg-slate-50 transition-colors"
            >
              {t("Leadership", "नेतृत्व")}
            </Link>

            {/* Media Resources Dropdown */}
            <div className="relative group">
              <button
                type="button"
                className="flex items-center gap-0.5 px-2 py-2 rounded hover:text-[#C8102E] hover:bg-slate-50 transition-colors"
              >
                <span>{t("Media", "मीडिया")}</span>
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
              <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-all duration-150 absolute left-0 top-full w-60 bg-white shadow-xl rounded-b-lg border border-slate-200 border-t-2 border-t-[#C8102E] py-1.5 z-50">
                {MEDIA_DROPDOWN.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block px-4 py-2 text-xs font-medium text-slate-700 hover:bg-red-50 hover:text-[#C8102E] transition-colors"
                  >
                    {t(item.en, item.hi)}
                  </Link>
                ))}
              </div>
            </div>

            <Link
              href="/events"
              className="px-2 py-2 rounded hover:text-[#C8102E] hover:bg-slate-50 transition-colors"
            >
              {t("Events", "कार्यक्रम")}
            </Link>

            <Link
              href="/gallery"
              className="px-2 py-2 rounded hover:text-[#C8102E] hover:bg-slate-50 transition-colors"
            >
              {t("Gallery", "गैलरी")}
            </Link>

            <Link
              href="/constitution"
              className="px-2 py-2 rounded hover:text-[#C8102E] hover:bg-slate-50 transition-colors"
            >
              {t("Constitution", "संविधान")}
            </Link>

            <Link
              href="/join"
              className="ml-1 inline-flex items-center gap-1 bg-[#FF6B00] hover:bg-[#e05e00] text-white px-3 py-2 rounded-md shadow-sm transition-colors"
            >
              <UserPlus className="w-3.5 h-3.5 shrink-0" />
              <span>{t("Join Party", "जुड़ें")}</span>
            </Link>

            <Link
              href="/donation"
              className="ml-1 inline-flex items-center gap-1 border border-[#138808] text-[#138808] hover:bg-[#138808] hover:text-white px-2.5 py-1.5 rounded-md transition-colors"
            >
              <HeartHandshake className="w-3.5 h-3.5 shrink-0" />
              <span>{t("Donation", "सहयोग")}</span>
            </Link>
          </nav>

          {/* Hamburger Menu Button (Desktop & Mobile) */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <Link
              href="/join"
              className="hidden sm:inline-flex xl:hidden items-center gap-1 bg-[#FF6B00] text-white text-xs font-bold px-3 py-2 rounded-md"
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>{t("Join", "जुड़ें")}</span>
            </Link>
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="p-2 rounded-md border border-slate-200 text-[#0B2241] hover:bg-slate-100 transition-colors"
              aria-label={t("Open Menu", "मेनू खोलें")}
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Full Navigation Drawer (Mobile + Desktop Mega Menu) */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs">
          <div className="w-full max-w-md bg-white h-full overflow-y-auto shadow-2xl flex flex-col">
            <div className="p-4 bg-[#0B2241] text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="relative w-9 h-9 rounded-full bg-white overflow-hidden">
                  <Image
                    src="/images/party-logo.png"
                    alt="RPP Logo"
                    fill
                    className="object-contain p-0.5"
                  />
                </div>
                <div>
                  <div className="text-sm font-bold">
                    {t("Rashtriya Parivartan Party", "राष्ट्रीय परिवर्तन पार्टी")}
                  </div>
                  <div className="text-[11px] text-amber-300">
                    {t("Akhand Bharat", "अखंड भारत")}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="p-1.5 rounded hover:bg-white/10"
                aria-label="Close Menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-4 flex-1 divide-y divide-slate-100 text-sm font-semibold text-slate-800">
              <Link
                href="/"
                onClick={() => setDrawerOpen(false)}
                className="block py-3 hover:text-[#C8102E]"
              >
                {t("Home", "मुखपृष्ठ")}
              </Link>

              <div className="py-2">
                <button
                  type="button"
                  onClick={() =>
                    setOpenMobileGroup(openMobileGroup === "about" ? null : "about")
                  }
                  className="w-full flex items-center justify-between py-2 hover:text-[#C8102E]"
                >
                  <span>{t("About Party & Wings", "दल परिचय एवं प्रकोष्ठ")}</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      openMobileGroup === "about" ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openMobileGroup === "about" && (
                  <div className="pl-3 pb-2 space-y-1.5 text-xs font-medium text-slate-600">
                    {ABOUT_DROPDOWN.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setDrawerOpen(false)}
                        className="block py-1.5 hover:text-[#C8102E]"
                      >
                        {t(item.en, item.hi)}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                href="/organization"
                onClick={() => setDrawerOpen(false)}
                className="block py-3 hover:text-[#C8102E]"
              >
                {t("Party Organization", "दल संगठन")}
              </Link>

              <Link
                href="/leadership"
                onClick={() => setDrawerOpen(false)}
                className="block py-3 hover:text-[#C8102E]"
              >
                {t("National Leadership", "राष्ट्रीय नेतृत्व")}
              </Link>

              <Link
                href="/states"
                onClick={() => setDrawerOpen(false)}
                className="block py-3 hover:text-[#C8102E]"
              >
                {t("State & District Organizations", "प्रदेश एवं जिला संगठन")}
              </Link>

              <div className="py-2">
                <button
                  type="button"
                  onClick={() =>
                    setOpenMobileGroup(openMobileGroup === "media" ? null : "media")
                  }
                  className="w-full flex items-center justify-between py-2 hover:text-[#C8102E]"
                >
                  <span>{t("Media Resources", "मीडिया संसाधन")}</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      openMobileGroup === "media" ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openMobileGroup === "media" && (
                  <div className="pl-3 pb-2 space-y-1.5 text-xs font-medium text-slate-600">
                    {MEDIA_DROPDOWN.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setDrawerOpen(false)}
                        className="block py-1.5 hover:text-[#C8102E]"
                      >
                        {t(item.en, item.hi)}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                href="/events"
                onClick={() => setDrawerOpen(false)}
                className="block py-3 hover:text-[#C8102E]"
              >
                {t("Events & Activities", "कार्यक्रम एवं गतिविधियाँ")}
              </Link>

              <Link
                href="/gallery"
                onClick={() => setDrawerOpen(false)}
                className="block py-3 hover:text-[#C8102E]"
              >
                {t("Photo & Media Gallery", "फोटो एवं मीडिया गैलरी")}
              </Link>

              <Link
                href="/constitution"
                onClick={() => setDrawerOpen(false)}
                className="block py-3 hover:text-[#C8102E]"
              >
                {t("Party Constitution", "दल का संविधान")}
              </Link>

              <Link
                href="/contact"
                onClick={() => setDrawerOpen(false)}
                className="block py-3 hover:text-[#C8102E]"
              >
                {t("Contact Us", "संपर्क करें")}
              </Link>

              <Link
                href="/admin"
                onClick={() => setDrawerOpen(false)}
                className="block py-3 text-[#0B2241]"
              >
                {t("Admin CMS Dashboard", "एडमिन सीएमएस डैशबोर्ड")}
              </Link>
            </div>

            <div className="p-4 bg-slate-50 border-t border-slate-200 space-y-2.5">
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => {
                    toggleLang();
                  }}
                  className="flex items-center justify-center gap-1.5 py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold text-[#0B2241] hover:bg-slate-100"
                >
                  <Globe className="w-3.5 h-3.5 text-[#FF6B00]" />
                  <span>{lang === "en" ? "हिंदी" : lang === "hi" ? "ਪੰਜਾਬੀ" : "English"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDrawerOpen(false);
                    setSearchOpen(true);
                  }}
                  className="flex items-center justify-center gap-1.5 py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold text-[#0B2241] hover:bg-slate-100"
                >
                  <Search className="w-3.5 h-3.5 text-[#0B2241]" />
                  <span>{t("Search", "खोजें")}</span>
                </button>
              </div>
              <Link
                href="/join"
                onClick={() => setDrawerOpen(false)}
                className="block w-full text-center bg-[#FF6B00] hover:bg-[#e05e00] text-white font-bold py-2.5 rounded-xl shadow-sm"
              >
                {t("Join the Party", "पार्टी की सदस्यता लें")}
              </Link>
              <Link
                href="/donation"
                onClick={() => setDrawerOpen(false)}
                className="block w-full text-center border border-[#138808] bg-white text-[#138808] font-bold py-2.5 rounded-xl"
              >
                {t("Donation Information", "सहयोग जानकारी")}
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

