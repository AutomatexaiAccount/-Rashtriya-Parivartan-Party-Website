"use client";

import React, { useState } from "react";
import { Share2, X } from "lucide-react";
import { FacebookIcon, InstagramIcon, YoutubeIcon, TwitterXIcon } from "./BrandIcons";
import { useLanguage } from "@/lib/i18n";

interface SocialLinks {
  facebook_url?: string;
  instagram_url?: string;
  youtube_url?: string;
  twitter_url?: string;
}

export function SocialSidebar({ links }: { links?: SocialLinks }) {
  const { t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);

  const items = [
    {
      name: "Facebook",
      href: links?.facebook_url || "",
      icon: FacebookIcon,
      bg: "bg-[#1877F2]",
    },
    {
      name: "X (Twitter)",
      href: links?.twitter_url || "",
      icon: TwitterXIcon,
      bg: "bg-[#0F172A]",
    },
    {
      name: "Instagram",
      href: links?.instagram_url || "",
      icon: InstagramIcon,
      bg: "bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF]",
    },
    {
      name: "YouTube",
      href: links?.youtube_url || "",
      icon: YoutubeIcon,
      bg: "bg-[#FF0000]",
    },
  ];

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
        // fallback
      }
    }
    if (navigator.clipboard && url) {
      await navigator.clipboard.writeText(url);
      alert(t("Website link copied to clipboard!", "वेबसाइट लिंक क्लिपबोर्ड पर कॉपी हो गया!"));
    }
  };

  return (
    <>
      {/* Desktop Right-Side Floating Sidebar (BJP.org inspired) */}
      <aside
        aria-label={t("Official Social Media", "आधिकारिक सोशल मीडिया")}
        className="hidden lg:flex fixed right-0 top-1/2 -translate-y-1/2 z-40 flex-col shadow-xl rounded-l-xl overflow-hidden border border-r-0 border-slate-200 bg-white/95 backdrop-blur"
      >
        {items.map((item) => {
          const Icon = item.icon;
          const isConfigured = Boolean(item.href);
          return isConfigured ? (
            <a
              key={item.name}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              title={item.name}
              aria-label={item.name}
              className={`w-11 h-11 flex items-center justify-center text-white ${item.bg} hover:w-12 transition-all duration-200`}
            >
              <Icon className="w-5 h-5" />
            </a>
          ) : (
            <a
              key={item.name}
              href="/contact#social"
              title={`${item.name} — ${t("Official link pending party verification", "आधिकारिक लिंक सत्यापन लंबित")}`}
              aria-label={`${item.name} (${t("Pending", "लंबित")})`}
              className="w-11 h-11 flex items-center justify-center text-slate-600 bg-slate-100 hover:bg-[#0B2241] hover:text-white transition-all duration-200 border-b border-slate-200 last:border-b-0"
            >
              <Icon className="w-4 h-4" />
            </a>
          );
        })}
        <button
          type="button"
          onClick={handleShare}
          title={t("Share Website", "वेबसाइट साझा करें")}
          aria-label={t("Share Website", "वेबसाइट साझा करें")}
          className="w-11 h-11 flex items-center justify-center bg-[#FF6B00] text-white hover:bg-[#e05e00] transition-colors"
        >
          <Share2 className="w-4 h-4" />
        </button>
      </aside>

      {/* Mobile Compact Expandable FAB (never blocks page content) */}
      <div className="lg:hidden fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2">
        {mobileOpen && (
          <div className="flex flex-col gap-2 bg-[#0B2241]/95 backdrop-blur p-2 rounded-2xl shadow-xl border border-white/15">
            {items.map((item) => {
              const Icon = item.icon;
              const isConfigured = Boolean(item.href);
              return (
                <a
                  key={item.name}
                  href={isConfigured ? item.href : "/contact#social"}
                  target={isConfigured ? "_blank" : undefined}
                  rel={isConfigured ? "noopener noreferrer" : undefined}
                  aria-label={item.name}
                  className={`w-9 h-9 rounded-full flex items-center justify-center text-white ${item.bg}`}
                >
                  <Icon className="w-4 h-4" />
                </a>
              );
            })}
            <button
              type="button"
              onClick={handleShare}
              aria-label={t("Share", "साझा करें")}
              className="w-9 h-9 rounded-full flex items-center justify-center bg-white text-[#0B2241]"
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        )}

        <button
          type="button"
          onClick={() => setMobileOpen((v) => !v)}
          aria-label={t("Social & Share", "सोशल मीडिया और शेयर")}
          className="w-11 h-11 rounded-full bg-[#FF6B00] hover:bg-[#e05e00] text-white shadow-lg flex items-center justify-center border-2 border-white"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Share2 className="w-5 h-5" />}
        </button>
      </div>
    </>
  );
}
