"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { MapPin, Mail, Phone, ArrowUp } from "lucide-react";
import { FacebookIcon, InstagramIcon, YoutubeIcon, TwitterXIcon } from "./BrandIcons";
import { useLanguage } from "@/lib/i18n";

export function SiteFooter() {
  const { t } = useLanguage();

  const scrollToTop = () => {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-[#121826] text-slate-200 mt-auto relative">
      <div className="h-1.5 w-full tricolor-accent-line" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-12 pb-10">
        {/* Top Row: SITE NAVIGATOR Heading + Party Identity */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 mb-8 border-b border-white/10">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black tracking-wider uppercase text-white">
              {t("SITE NAVIGATOR", "साइट नेविगेटर")}
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              {t(
                "Official Digital Portal — Rashtriya Parivartan Party (Akhand Bharat)",
                "आधिकारिक डिजिटल पोर्टल — राष्ट्रीय परिवर्तन पार्टी (अखंड भारत)"
              )}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative w-11 h-11 rounded-full bg-white overflow-hidden shrink-0">
              <Image
                src="/images/party-logo.png"
                alt="Rashtriya Parivartan Party (Akhand Bharat) Emblem"
                fill
                className="object-contain p-0.5"
              />
            </div>
            <div className="leading-tight">
              <div className="text-sm font-extrabold text-white">
                राष्ट्रीय परिवर्तन पार्टी (अखंड भारत)
              </div>
              <div className="text-[11px] text-amber-300 font-semibold">
                Rashtriya Parivartan Party (Akhand Bharat)
              </div>
            </div>
          </div>
        </div>

        {/* 4-Column BJP.org Style Site Navigator */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Column 1: The Party & Documents */}
          <div className="space-y-6">
            <div>
              <h3 className="text-base font-extrabold text-[#FF6B00] mb-3">
                {t("The Party", "दल परिचय")}
              </h3>
              <div className="text-[11px] font-bold uppercase tracking-wider text-sky-400/90 mb-2">
                {t("ABOUT THE PARTY", "दल के बारे में")}
              </div>
              <ul className="space-y-1.5 text-xs text-slate-300">
                <li><Link href="/about" className="hover:text-[#FF6B00] transition-colors">{t("About the Party", "दल का परिचय")}</Link></li>
                <li><Link href="/about#vision" className="hover:text-[#FF6B00] transition-colors">{t("Philosophy, Vision & Mission", "दर्शन, दृष्टिकोण एवं मिशन")}</Link></li>
                <li><Link href="/constitution" className="hover:text-[#FF6B00] transition-colors">{t("Party Constitution", "दल का संविधान")}</Link></li>
                <li><Link href="/privacy-policy" className="hover:text-[#FF6B00] transition-colors">{t("Privacy Policy", "गोपनीयता नीति")}</Link></li>
                <li><Link href="/terms" className="hover:text-[#FF6B00] transition-colors">{t("Terms & Conditions", "नियम एवं शर्तें")}</Link></li>
              </ul>
            </div>

            <div className="space-y-1.5 text-xs text-slate-300 pt-2 border-t border-white/10">
              <div className="text-[11px] font-bold uppercase tracking-wider text-sky-400/90 mb-1.5">
                {t("HEADQUARTERS", "मुख्यालय")}
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#FF6B00] shrink-0 mt-0.5" />
                <span><strong>{t("National HQ:", "राष्ट्रीय मुख्यालय:")}</strong> {t("Lucknow, UP", "लखनऊ, उ.प्र.")}</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#138808] shrink-0 mt-0.5" />
                <span><strong>{t("Central Office:", "केंद्रीय कार्यालय:")}</strong> {t("Noida, Gautam Buddha Nagar, UP", "नोएडा, गौतम बुद्ध नगर, उ.प्र.")}</span>
              </div>
            </div>
          </div>

          {/* Column 2: Leadership & Wings (Morcha) */}
          <div className="space-y-6">
            <div>
              <h3 className="text-base font-extrabold text-[#FF6B00] mb-3">
                {t("Leadership", "नेतृत्व")}
              </h3>
              <div className="text-[11px] font-bold uppercase tracking-wider text-sky-400/90 mb-2">
                {t("FOUNDER & PRESIDENTS", "संस्थापक एवं अध्यक्ष")}
              </div>
              <ul className="space-y-1.5 text-xs text-slate-300">
                <li><Link href="/leadership" className="hover:text-[#FF6B00] transition-colors">{t("Shri Anendra Kumar Singh", "श्री अनेंद्र कुमार सिंह")}</Link></li>
                <li><Link href="/leadership" className="hover:text-[#FF6B00] transition-colors">{t("National Leadership Directory", "राष्ट्रीय नेतृत्व निर्देशिका")}</Link></li>
                <li><Link href="/organization" className="hover:text-[#FF6B00] transition-colors">{t("National & State Office Bearers", "राष्ट्रीय एवं प्रदेश पदाधिकारी")}</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-extrabold text-[#FF6B00] mb-2">
                {t("Councils & Wings", "परिषद एवं प्रकोष्ठ")}
              </h4>
              <ul className="space-y-1.5 text-xs text-slate-300">
                <li><Link href="/wings/national-council" className="hover:text-[#FF6B00] transition-colors">{t("National Council", "राष्ट्रीय परिषद")}</Link></li>
                <li><Link href="/wings/national-executive" className="hover:text-[#FF6B00] transition-colors">{t("National Executive", "राष्ट्रीय कार्यकारिणी")}</Link></li>
                <li><Link href="/wings/womens-wing" className="hover:text-[#FF6B00] transition-colors">{t("Women's Wing (Mahila Morcha)", "महिला प्रकोष्ठ")}</Link></li>
                <li><Link href="/wings/youth-wing" className="hover:text-[#FF6B00] transition-colors">{t("Youth Wing (Yuva Morcha)", "युवा प्रकोष्ठ")}</Link></li>
                <li><Link href="/wings/farmers-wing" className="hover:text-[#FF6B00] transition-colors">{t("Farmers' Wing (Kisan Morcha)", "किसान प्रकोष्ठ")}</Link></li>
                <li><Link href="/wings/departments" className="hover:text-[#FF6B00] transition-colors">{t("Cells & Departments", "प्रकोष्ठ एवं विभाग")}</Link></li>
              </ul>
            </div>
          </div>

          {/* Column 3: Media Resources & Quick Action Buttons */}
          <div className="space-y-5">
            <div>
              <h3 className="text-base font-extrabold text-[#FF6B00] mb-3">
                {t("Media Resources", "मीडिया संसाधन")}
              </h3>
              <ul className="space-y-1.5 text-xs text-slate-300">
                <li><Link href="/media/press-releases" className="hover:text-[#FF6B00] transition-colors">{t("Press Releases", "प्रेस विज्ञप्ति")}</Link></li>
                <li><Link href="/media/latest-news" className="hover:text-[#FF6B00] transition-colors">{t("Latest News", "ताज़ा समाचार")}</Link></li>
                <li><Link href="/media/speeches" className="hover:text-[#FF6B00] transition-colors">{t("Speeches & Statements", "भाषण एवं वक्तव्य")}</Link></li>
                <li><Link href="/media/interviews" className="hover:text-[#FF6B00] transition-colors">{t("Interviews", "साक्षात्कार")}</Link></li>
                <li><Link href="/gallery" className="hover:text-[#FF6B00] transition-colors">{t("Photo & Media Gallery", "फोटो एवं मीडिया गैलरी")}</Link></li>
                <li><Link href="/media/video-gallery" className="hover:text-[#FF6B00] transition-colors">{t("Video Gallery", "वीडियो गैलरी")}</Link></li>
                <li><Link href="/media/publications" className="hover:text-[#FF6B00] transition-colors">{t("Party Publications", "दल के प्रकाशन")}</Link></li>
              </ul>
            </div>

            <div className="space-y-2 pt-1">
              <Link
                href="/states"
                className="block w-full text-center py-2.5 px-4 rounded-md bg-[#4F46E5] hover:bg-[#4338CA] text-white text-xs font-extrabold tracking-wide transition-colors"
              >
                {t("State Websites", "प्रदेश वेबसाइट")}
              </Link>
              <Link
                href="/join"
                className="block w-full text-center py-2.5 px-4 rounded-md bg-[#FF6B00] hover:bg-[#e05e00] text-white text-xs font-extrabold tracking-wide transition-colors"
              >
                {t("Join RPP", "पार्टी से जुड़ें")}
              </Link>
              <Link
                href="/donation"
                className="block w-full text-center py-2.5 px-4 rounded-md bg-[#C8102E] hover:bg-[#a60d26] text-white text-xs font-extrabold tracking-wide transition-colors"
              >
                {t("Make a Donation", "सहयोग करें")}
              </Link>
            </div>
          </div>

          {/* Column 4: Organisation & Portal Buttons */}
          <div className="space-y-5">
            <div>
              <h3 className="text-base font-extrabold text-[#FF6B00] mb-3">
                {t("Organisation", "संगठन")}
              </h3>
              <ul className="space-y-1.5 text-xs text-slate-300">
                <li><Link href="/organization" className="hover:text-[#FF6B00] transition-colors">{t("5-Tier Organization Chart", "पाँच-स्तरीय संगठन चार्ट")}</Link></li>
                <li><Link href="/organization" className="hover:text-[#FF6B00] transition-colors">{t("District & Assembly Units", "जिला एवं विधानसभा इकाइयाँ")}</Link></li>
                <li><Link href="/events" className="hover:text-[#FF6B00] transition-colors">{t("Upcoming & Past Events", "कार्यक्रम एवं गतिविधियाँ")}</Link></li>
                <li><Link href="/contact" className="hover:text-[#FF6B00] transition-colors">{t("Contact Us", "संपर्क करें")}</Link></li>
              </ul>
            </div>

            <div className="space-y-2 pt-1">
              <Link
                href="/join#status"
                className="block w-full text-center py-2.5 px-4 rounded-md bg-[#0EA5E9] hover:bg-[#0284C7] text-white text-xs font-extrabold tracking-wide transition-colors"
              >
                {t("Active Membership Status", "सदस्यता स्थिति जाँचें")}
              </Link>
              <Link
                href="/events"
                className="block w-full text-center py-2.5 px-4 rounded-md bg-[#138808] hover:bg-[#0f6c06] text-white text-xs font-extrabold tracking-wide transition-colors"
              >
                {t("Events & Programmes", "कार्यक्रम पोर्टल")}
              </Link>
            </div>

            <div className="flex items-center gap-2.5 pt-2">
              <Link href="/contact#social" aria-label="Facebook" className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#1877F2] flex items-center justify-center transition-colors">
                <FacebookIcon className="w-4 h-4" />
              </Link>
              <Link href="/contact#social" aria-label="X Twitter" className="w-8 h-8 rounded-full bg-white/10 hover:bg-black flex items-center justify-center transition-colors">
                <TwitterXIcon className="w-4 h-4" />
              </Link>
              <Link href="/contact#social" aria-label="Instagram" className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#E1306C] flex items-center justify-center transition-colors">
                <InstagramIcon className="w-4 h-4" />
              </Link>
              <Link href="/contact#social" aria-label="YouTube" className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#FF0000] flex items-center justify-center transition-colors">
                <YoutubeIcon className="w-4 h-4" />
              </Link>
              <Link href="/contact" aria-label="Email" className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#FF6B00] flex items-center justify-center transition-colors">
                <Mail className="w-4 h-4" />
              </Link>
              <Link href="/contact" aria-label="Phone" className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#138808] flex items-center justify-center transition-colors">
                <Phone className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal + AutomateX Credit Bar */}
      <div className="border-t border-white/10 bg-[#0B0F19]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-400">
          <div>
            © {new Date().getFullYear()} राष्ट्रीय परिवर्तन पार्टी (अखंड भारत) | Rashtriya Parivartan Party (Akhand Bharat). {t("All Rights Reserved.", "सर्वाधिकार सुरक्षित।")}
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <span>
              {t("Short Name:", "संक्षिप्त नाम:")}{" "}
              <span className="text-slate-200 font-semibold">रापपा (अखंड भारत)</span>
            </span>
            <span className="text-white/20">|</span>
            <span>
              {t("Developed & Maintained by", "निर्मित एवं अनुरक्षित:")}{" "}
              <a
                href="https://automatexai.co.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-300 hover:text-[#FF6B00] font-bold underline-offset-2 hover:underline transition-colors"
              >
                AutomateX
              </a>
            </span>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="w-7 h-7 rounded-full bg-[#FF6B00] hover:bg-[#e05e00] text-white flex items-center justify-center transition-colors"
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
