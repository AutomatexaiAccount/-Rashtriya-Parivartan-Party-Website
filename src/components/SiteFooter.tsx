"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { MapPin, Mail, Phone } from "lucide-react";
import { FacebookIcon, InstagramIcon, YoutubeIcon, TwitterXIcon } from "./BrandIcons";
import { useLanguage } from "@/lib/i18n";

export function SiteFooter() {
  const { t } = useLanguage();

  return (
    <footer className="bg-[#0B2241] text-slate-200 mt-auto">
      <div className="h-1.5 w-full tricolor-accent-line" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Column 1: Party Identity */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="relative w-12 h-12 rounded-full bg-white overflow-hidden shrink-0">
              <Image
                src="/images/party-logo.png"
                alt="Rashtriya Parivartan Party (Akhand Bharat) Emblem"
                fill
                className="object-contain p-0.5"
              />
            </div>
            <div>
              <h3 className="text-base font-bold text-white leading-snug">
                राष्ट्रीय परिवर्तन पार्टी (अखंड भारत)
              </h3>
              <p className="text-xs text-amber-300 font-medium">
                Rashtriya Parivartan Party (Akhand Bharat)
              </p>
            </div>
          </div>
          <p className="text-xs leading-relaxed text-slate-300">
            {t(
              "Founded by Shri Anendra Kumar Singh, committed to Rashtra Hit, Jan Hit, Samajik Nyay, and Samriddh Bharat.",
              "श्री अनेंद्र कुमार सिंह द्वारा संस्थापित — राष्ट्र हित, जन हित, सामाजिक न्याय और समृद्ध भारत के लिए समर्पित।"
            )}
          </p>
          <div className="space-y-1.5 text-xs text-slate-300 pt-1">
            <div className="flex items-start gap-2">
              <MapPin className="w-3.5 h-3.5 text-[#FF6B00] shrink-0 mt-0.5" />
              <span>
                <strong>{t("National HQ:", "राष्ट्रीय मुख्यालय:")}</strong>{" "}
                {t("Lucknow, Uttar Pradesh, India", "लखनऊ, उत्तर प्रदेश, भारत")}
              </span>
            </div>
            <div className="flex items-start gap-2">
              <MapPin className="w-3.5 h-3.5 text-[#138808] shrink-0 mt-0.5" />
              <span>
                <strong>{t("Central Office:", "केंद्रीय कार्यालय:")}</strong>{" "}
                {t(
                  "Noida, Gautam Buddha Nagar, Uttar Pradesh",
                  "नोएडा, गौतम बुद्ध नगर, उत्तर प्रदेश"
                )}
              </span>
            </div>
          </div>
        </div>

        {/* Column 2: The Party */}
        <div>
          <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-b border-white/15 pb-2">
            {t("The Party", "दल परिचय")}
          </h4>
          <ul className="space-y-2 text-xs">
            <li>
              <Link href="/about" className="hover:text-[#FF6B00] transition-colors">
                {t("About Party", "दल के बारे में")}
              </Link>
            </li>
            <li>
              <Link href="/constitution" className="hover:text-[#FF6B00] transition-colors">
                {t("Party Constitution", "दल का संविधान")}
              </Link>
            </li>
            <li>
              <Link href="/leadership" className="hover:text-[#FF6B00] transition-colors">
                {t("National Leadership", "राष्ट्रीय नेतृत्व")}
              </Link>
            </li>
            <li>
              <Link href="/organization" className="hover:text-[#FF6B00] transition-colors">
                {t("Party Organization", "दल संगठन")}
              </Link>
            </li>
            <li>
              <Link href="/wings/national-council" className="hover:text-[#FF6B00] transition-colors">
                {t("National Council & Wings", "राष्ट्रीय परिषद एवं प्रकोष्ठ")}
              </Link>
            </li>
            <li>
              <Link href="/states" className="hover:text-[#FF6B00] transition-colors">
                {t("State Organizations", "प्रदेश संगठन")}
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3: Media & Events */}
        <div>
          <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-b border-white/15 pb-2">
            {t("Media & Events", "मीडिया एवं कार्यक्रम")}
          </h4>
          <ul className="space-y-2 text-xs">
            <li>
              <Link href="/media/latest-news" className="hover:text-[#FF6B00] transition-colors">
                {t("Latest News", "ताज़ा समाचार")}
              </Link>
            </li>
            <li>
              <Link href="/media/press-releases" className="hover:text-[#FF6B00] transition-colors">
                {t("Press Releases", "प्रेस विज्ञप्ति")}
              </Link>
            </li>
            <li>
              <Link href="/events" className="hover:text-[#FF6B00] transition-colors">
                {t("Events & Programmes", "कार्यक्रम एवं गतिविधियाँ")}
              </Link>
            </li>
            <li>
              <Link href="/media/photo-gallery" className="hover:text-[#FF6B00] transition-colors">
                {t("Photo & Video Gallery", "फोटो एवं वीडियो गैलरी")}
              </Link>
            </li>
            <li>
              <Link href="/media/publications" className="hover:text-[#FF6B00] transition-colors">
                {t("Party Publications", "दल के प्रकाशन")}
              </Link>
            </li>
            <li>
              <Link href="/media/speeches" className="hover:text-[#FF6B00] transition-colors">
                {t("Speeches & Statements", "भाषण एवं वक्तव्य")}
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 4: Connect & Legal */}
        <div>
          <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-b border-white/15 pb-2">
            {t("Get Involved", "सहभागिता एवं संपर्क")}
          </h4>
          <ul className="space-y-2 text-xs mb-5">
            <li>
              <Link href="/join" className="hover:text-[#FF6B00] transition-colors font-semibold text-amber-300">
                {t("Join the Party (Membership)", "पार्टी की सदस्यता लें")}
              </Link>
            </li>
            <li>
              <Link href="/donation" className="hover:text-[#FF6B00] transition-colors">
                {t("Donation Information", "सहयोग जानकारी")}
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-[#FF6B00] transition-colors">
                {t("Contact Us", "संपर्क करें")}
              </Link>
            </li>
            <li>
              <Link href="/privacy-policy" className="hover:text-[#FF6B00] transition-colors">
                {t("Privacy Policy", "गोपनीयता नीति")}
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-[#FF6B00] transition-colors">
                {t("Terms & Conditions", "नियम एवं शर्तें")}
              </Link>
            </li>
          </ul>

          <div className="flex items-center gap-2.5">
            <Link
              href="/contact#social"
              aria-label="Facebook"
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#1877F2] flex items-center justify-center transition-colors"
            >
              <FacebookIcon className="w-4 h-4" />
            </Link>
            <Link
              href="/contact#social"
              aria-label="X Twitter"
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-black flex items-center justify-center transition-colors"
            >
              <TwitterXIcon className="w-4 h-4" />
            </Link>
            <Link
              href="/contact#social"
              aria-label="Instagram"
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#E1306C] flex items-center justify-center transition-colors"
            >
              <InstagramIcon className="w-4 h-4" />
            </Link>
            <Link
              href="/contact#social"
              aria-label="YouTube"
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#FF0000] flex items-center justify-center transition-colors"
            >
              <YoutubeIcon className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              aria-label="Email"
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#FF6B00] flex items-center justify-center transition-colors"
            >
              <Mail className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              aria-label="Phone"
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#138808] flex items-center justify-center transition-colors"
            >
              <Phone className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 bg-[#071830]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-slate-400">
          <div>
            © {new Date().getFullYear()} राष्ट्रीय परिवर्तन पार्टी (अखंड भारत) | Rashtriya Parivartan Party (Akhand Bharat). {t("All Rights Reserved.", "सर्वाधिकार सुरक्षित।")}
          </div>
          <div>
            {t("Short Name:", "संक्षिप्त नाम:")} <span className="text-slate-200 font-semibold">रापपा (अखंड भारत)</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

