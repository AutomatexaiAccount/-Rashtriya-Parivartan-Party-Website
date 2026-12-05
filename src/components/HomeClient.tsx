"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Calendar,
  FileText,
  Newspaper,
  Users,
  ShieldCheck,
  MapPin,
  BookOpen,
  UserPlus,
  CheckCircle2,
  Camera,
  Video,
  Sparkles,
} from "lucide-react";
import type { Banner, Leader, NewsItem, PartyEvent, GalleryItem } from "@/lib/types";
import { useLanguage } from "@/lib/i18n";
import { HeroSlider } from "./HeroSlider";
import { LeadershipCarousel } from "./LeadershipCarousel";

interface HomeClientProps {
  banners: Banner[];
  leaders: Leader[];
  news: NewsItem[];
  events: PartyEvent[];
  gallery: GalleryItem[];
  statesCount: number;
}

export function HomeClient({
  banners,
  leaders,
  news,
  events,
  gallery,
  statesCount,
}: HomeClientProps) {
  const { t } = useLanguage();

  const pillars = [
    {
      en: "Rashtra Hit",
      hi: "राष्ट्र हित",
      descEn: "National unity, sovereignty, and integrity of Akhand Bharat above all.",
      descHi: "अखंड भारत की राष्ट्रीय एकता, संप्रभुता और अखंडता सर्वोपरि।",
      color: "border-t-[#FF6B00]",
    },
    {
      en: "Jan Hit",
      hi: "जन हित",
      descEn: "People-centric governance, transparent public welfare, and civic dignity.",
      descHi: "जन-केंद्रित सुशासन, पारदर्शी जनकल्याण और नागरिक सम्मान।",
      color: "border-t-[#C8102E]",
    },
    {
      en: "Samajik Nyay",
      hi: "सामाजिक न्याय",
      descEn: "Equal opportunity, dignity, and empowerment for every section of society.",
      descHi: "समाज के प्रत्येक वर्ग के लिए समान अवसर, सम्मान और सशक्तिकरण।",
      color: "border-t-[#138808]",
    },
    {
      en: "Samriddh Bharat",
      hi: "समृद्ध भारत",
      descEn: "Economic self-reliance, farmer prosperity, youth employment, and modern growth.",
      descHi: "आर्थिक आत्मनिर्भरता, किसान समृद्धि, युवा रोजगार और आधुनिक विकास।",
      color: "border-t-[#0B2241]",
    },
  ];

  const orgTiers = [
    { en: "National Level", hi: "राष्ट्रीय स्तर", rolesEn: "National President, Executive President, General Secretary, Treasurer, Spokesperson", rolesHi: "राष्ट्रीय अध्यक्ष, कार्यकारी अध्यक्ष, महासचिव, कोषाध्यक्ष, प्रवक्ता" },
    { en: "State Level", hi: "प्रदेश स्तर", rolesEn: "State President, State General Secretary, State Secretary, State Treasurer", rolesHi: "प्रदेश अध्यक्ष, प्रदेश महासचिव, प्रदेश सचिव, प्रदेश कोषाध्यक्ष" },
    { en: "District Level", hi: "जिला स्तर", rolesEn: "District President, District General Secretary, District Secretary", rolesHi: "जिला अध्यक्ष, जिला महासचिव, जिला सचिव" },
    { en: "Assembly Level", hi: "विधानसभा स्तर", rolesEn: "Assembly President, Assembly In-charge", rolesHi: "विधानसभा अध्यक्ष, विधानसभा प्रभारी" },
    { en: "Booth Level", hi: "बूथ स्तर", rolesEn: "Booth President, Booth Secretary", rolesHi: "बूथ अध्यक्ष, बूथ सचिव" },
  ];

  return (
    <div>
      {/* 1. Hero Full-Width Banner Slider */}
      <HeroSlider banners={banners} />

      {/* 2. Latest Updates Ticker Bar */}
      <div className="bg-[#0B2241] text-white border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex items-center gap-3 overflow-hidden">
          <span className="shrink-0 bg-[#C8102E] text-white text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded">
            {t("Latest Updates", "ताज़ा अपडेट")}
          </span>
          <div className="text-xs sm:text-sm text-slate-100 truncate">
            {news.length > 0 ? (
              <Link href={`/media/article/${news[0].slug}`} className="hover:text-[#FF6B00] transition-colors">
                {t(news[0].title_en, news[0].title_hi)} — {news[0].published_date}
              </Link>
            ) : (
              <span>
                {t(
                  "Welcome to the Official Portal of Rashtriya Parivartan Party (Akhand Bharat) — Membership & Organizational Portal is now live.",
                  "राष्ट्रीय परिवर्तन पार्टी (अखंड भारत) के आधिकारिक पोर्टल पर आपका स्वागत है — सदस्यता एवं संगठनात्मक पोर्टल अब सक्रिय है।"
                )}
              </span>
            )}
          </div>
          <Link
            href="/media/latest-news"
            className="ml-auto shrink-0 text-xs font-bold text-[#FF6B00] hover:underline flex items-center gap-1"
          >
            <span>{t("All Updates", "सभी अपडेट")}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* 3. Leadership Carousel (BJP.org "Party Presidents" style) */}
      <LeadershipCarousel leaders={leaders} />

      {/* 4. About the Party & Core Philosophy */}
      <section className="py-14 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-5 flex flex-col items-center text-center bg-gradient-to-br from-slate-50 via-white to-orange-50/50 border border-slate-200 rounded-2xl p-8 shadow-sm">
              <div className="relative w-40 h-40 sm:w-48 sm:h-48 mb-5">
                <Image
                  src="/images/party-logo.png"
                  alt="Official Red Rose Emblem of Rashtriya Parivartan Party (Akhand Bharat)"
                  fill
                  className="object-contain"
                />
              </div>
              <h3 className="text-xl font-extrabold text-[#0B2241]">
                राष्ट्रीय परिवर्तन पार्टी (अखंड भारत)
              </h3>
              <p className="text-sm font-semibold text-[#C8102E] mt-1">
                Rashtriya Parivartan Party (Akhand Bharat)
              </p>
              <div className="mt-4 w-full grid grid-cols-2 gap-3 text-left text-xs bg-white p-3.5 rounded-xl border border-slate-200">
                <div>
                  <div className="text-slate-500">{t("Founder", "संस्थापक")}</div>
                  <div className="font-bold text-[#0B2241]">Shri Anendra Kumar Singh</div>
                </div>
                <div>
                  <div className="text-slate-500">{t("Short Name", "संक्षिप्त नाम")}</div>
                  <div className="font-bold text-[#C8102E]">रापपा (अखंड भारत)</div>
                </div>
                <div>
                  <div className="text-slate-500">{t("National HQ", "राष्ट्रीय मुख्यालय")}</div>
                  <div className="font-bold text-[#0B2241]">{t("Lucknow, UP", "लखनऊ, उ.प्र.")}</div>
                </div>
                <div>
                  <div className="text-slate-500">{t("Central Office", "केंद्रीय कार्यालय")}</div>
                  <div className="font-bold text-[#0B2241]">{t("Noida, UP", "नोएडा, उ.प्र.")}</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#FF6B00]">
                  <Sparkles className="w-4 h-4" />
                  {t("About the Party", "दल का परिचय")}
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2241] mt-1">
                  {t(
                    "Our Ideology, Vision & Constitutional Commitment",
                    "हमारी विचारधारा, दृष्टिकोण एवं संवैधानिक प्रतिबद्धता"
                  )}
                </h2>
                <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
                  {t(
                    "Rashtriya Parivartan Party (Akhand Bharat) is a national political movement founded by Shri Anendra Kumar Singh with its National Headquarters in Lucknow and Central Office in Noida, Uttar Pradesh. We stand for transformative governance rooted in national interest, public welfare, social justice, and a prosperous India.",
                    "राष्ट्रीय परिवर्तन पार्टी (अखंड भारत) श्री अनेंद्र कुमार सिंह द्वारा स्थापित एक राष्ट्रीय राजनीतिक आंदोलन है, जिसका राष्ट्रीय मुख्यालय लखनऊ तथा केंद्रीय कार्यालय नोएडा, उत्तर प्रदेश में स्थित है। हम राष्ट्र हित, जन हित, सामाजिक न्याय और समृद्ध भारत पर आधारित परिवर्तनकारी शासन के लिए प्रतिबद्ध हैं।"
                  )}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {pillars.map((p) => (
                  <div
                    key={p.en}
                    className={`bg-slate-50 rounded-xl p-4 border border-slate-200 border-t-4 ${p.color}`}
                  >
                    <h4 className="font-extrabold text-[#0B2241] text-base">
                      {t(p.en, p.hi)}
                    </h4>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      {t(p.descEn, p.descHi)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1.5 bg-[#0B2241] hover:bg-[#13315C] text-white text-sm font-bold px-5 py-2.5 rounded-md transition-colors"
                >
                  <span>{t("Know Our Party", "दल को जानें")}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/constitution"
                  className="inline-flex items-center gap-1.5 border border-[#0B2241] text-[#0B2241] hover:bg-slate-50 text-sm font-bold px-5 py-2.5 rounded-md transition-colors"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>{t("Read Party Constitution", "दल का संविधान पढ़ें")}</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Organization Structure & State Presence */}
      <section className="py-14 sm:py-16 bg-[#0B2241] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#FF6B00]">
                {t("5-Tier Organizational Architecture", "पाँच-स्तरीय संगठनात्मक ढाँचा")}
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold mt-1">
                {t("From National Leadership to Every Booth", "राष्ट्रीय नेतृत्व से प्रत्येक बूथ तक")}
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/organization"
                className="inline-flex items-center gap-1.5 bg-[#FF6B00] hover:bg-[#e05e00] text-white text-xs sm:text-sm font-bold px-4 py-2.5 rounded-md"
              >
                <Users className="w-4 h-4" />
                <span>{t("Organization Directory", "संगठन निर्देशिका")}</span>
              </Link>
              <Link
                href="/states"
                className="inline-flex items-center gap-1.5 bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-bold px-4 py-2.5 rounded-md border border-white/20"
              >
                <MapPin className="w-4 h-4" />
                <span>
                  {t(`Explore ${statesCount} States & UTs`, `${statesCount} प्रदेश एवं केंद्र शासित प्रदेश`)}
                </span>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {orgTiers.map((tier, i) => (
              <div
                key={tier.en}
                className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors"
              >
                <div className="w-8 h-8 rounded-full bg-[#FF6B00] text-white font-extrabold text-sm flex items-center justify-center mb-3">
                  {i + 1}
                </div>
                <h3 className="font-bold text-base text-white">
                  {t(tier.en, tier.hi)}
                </h3>
                <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                  {t(tier.rolesEn, tier.rolesHi)}
                </p>
              </div>
            ))}
          </div>

          {/* Wings Quick Strip */}
          <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center gap-2.5 text-xs">
            <span className="text-slate-300 font-semibold mr-2">
              {t("Party Councils & Wings:", "परिषद एवं प्रकोष्ठ:")}
            </span>
            {[
              { href: "/wings/national-council", en: "National Council", hi: "राष्ट्रीय परिषद" },
              { href: "/wings/national-executive", en: "National Executive", hi: "राष्ट्रीय कार्यकारिणी" },
              { href: "/wings/womens-wing", en: "Women's Wing", hi: "महिला प्रकोष्ठ" },
              { href: "/wings/youth-wing", en: "Youth Wing", hi: "युवा प्रकोष्ठ" },
              { href: "/wings/farmers-wing", en: "Farmers' Wing", hi: "किसान प्रकोष्ठ" },
              { href: "/wings/departments", en: "Cells & Departments", hi: "प्रकोष्ठ एवं विभाग" },
            ].map((w) => (
              <Link
                key={w.href}
                href={w.href}
                className="px-3 py-1.5 rounded-full bg-white/10 hover:bg-[#C8102E] text-white font-medium transition-colors"
              >
                {t(w.en, w.hi)}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Media Resources & Events */}
      <section className="py-14 sm:py-16 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* News & Press Releases */}
          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#C8102E]">
                  {t("Media Resources", "मीडिया संसाधन")}
                </span>
                <h2 className="text-2xl font-extrabold text-[#0B2241]">
                  {t("News, Press Releases & Statements", "समाचार, प्रेस विज्ञप्ति एवं वक्तव्य")}
                </h2>
              </div>
              <Link
                href="/media/press-releases"
                className="text-xs font-bold text-[#C8102E] hover:underline flex items-center gap-1"
              >
                <span>{t("View All", "सभी देखें")}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {news.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {news.slice(0, 4).map((item) => (
                  <article
                    key={item.id}
                    className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-md transition-shadow flex flex-col"
                  >
                    <div className="relative h-40 bg-slate-100">
                      <Image
                        src={item.image_url || "/images/president-banner.jpeg"}
                        alt={t(item.title_en, item.title_hi)}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="p-4 flex-1 flex flex-col justify-between space-y-2">
                      <div>
                        <span className="text-[11px] font-semibold text-[#FF6B00]">
                          {item.published_date}
                        </span>
                        <h3 className="text-sm font-bold text-[#0B2241] mt-1 line-clamp-2">
                          {t(item.title_en, item.title_hi)}
                        </h3>
                      </div>
                      <Link
                        href={`/media/article/${item.slug}`}
                        className="text-xs font-bold text-[#C8102E] hover:underline inline-flex items-center gap-1"
                      >
                        <span>{t("Read More", "और पढ़ें")}</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <Newspaper className="w-6 h-6 text-[#C8102E] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-bold text-[#0B2241]">
                      {t(
                        "Official Media & Press Portal Ready",
                        "आधिकारिक मीडिया एवं प्रेस पोर्टल तैयार"
                      )}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1">
                      {t(
                        "Official press releases, speeches, interviews, publications, and news updates will appear here as soon as they are published by the party media cell via the Admin Dashboard.",
                        "दल के मीडिया प्रकोष्ठ द्वारा एडमिन डैशबोर्ड से प्रकाशित किए जाने पर आधिकारिक प्रेस विज्ञप्तियाँ, भाषण, साक्षात्कार, प्रकाशन और समाचार यहाँ प्रदर्शित होंगे।"
                      )}
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2">
                  {[
                    { href: "/media/press-releases", icon: FileText, en: "Press Releases", hi: "प्रेस विज्ञप्ति" },
                    { href: "/media/speeches", icon: Newspaper, en: "Speeches", hi: "भाषण" },
                    { href: "/media/photo-gallery", icon: Camera, en: "Photo Gallery", hi: "फोटो गैलरी" },
                    { href: "/media/video-gallery", icon: Video, en: "Video Gallery", hi: "वीडियो गैलरी" },
                  ].map((m) => {
                    const Icon = m.icon;
                    return (
                      <Link
                        key={m.href}
                        href={m.href}
                        className="flex items-center gap-2 p-2.5 rounded-lg bg-slate-50 hover:bg-orange-50 border border-slate-200 text-xs font-semibold text-[#0B2241]"
                      >
                        <Icon className="w-4 h-4 text-[#FF6B00]" />
                        <span>{t(m.en, m.hi)}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Upcoming Events */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#138808]">
                  {t("Events & Programmes", "कार्यक्रम एवं गतिविधियाँ")}
                </span>
                <h2 className="text-2xl font-extrabold text-[#0B2241]">
                  {t("Upcoming Activities", "आगामी कार्यक्रम")}
                </h2>
              </div>
              <Link
                href="/events"
                className="text-xs font-bold text-[#138808] hover:underline flex items-center gap-1"
              >
                <span>{t("All Events", "सभी कार्यक्रम")}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {events.length > 0 ? (
              <div className="space-y-3">
                {events.slice(0, 3).map((ev) => (
                  <Link
                    key={ev.id}
                    href={`/events/${ev.slug}`}
                    className="block bg-white rounded-xl border border-slate-200 p-4 hover:border-[#138808] transition-colors shadow-xs"
                  >
                    <div className="flex items-center gap-2 text-xs font-bold text-[#138808]">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{ev.event_date}</span>
                      {ev.event_time && <span>• {ev.event_time}</span>}
                    </div>
                    <h3 className="text-sm font-bold text-[#0B2241] mt-1">
                      {t(ev.title_en, ev.title_hi)}
                    </h3>
                    <p className="text-xs text-slate-600 mt-1">
                      {t(ev.venue_en, ev.venue_hi)}
                    </p>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-3">
                <div className="flex items-start gap-3">
                  <Calendar className="w-6 h-6 text-[#138808] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-bold text-[#0B2241]">
                      {t("Upcoming Event Schedule Pending", "आगामी कार्यक्रम अनुसूची प्रतीक्षारत")}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 mt-1">
                      {t(
                        "National conferences, state-level meetings, district meetings, and public programmes will be listed here once officially scheduled.",
                        "राष्ट्रीय अधिवेशन, प्रदेश बैठकें, जिला बैठकें और जन-कार्यक्रम आधिकारिक रूप से निर्धारित होने पर यहाँ प्रदर्शित किए जाएँगे।"
                      )}
                    </p>
                  </div>
                </div>
                <Link
                  href="/events"
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#138808] hover:underline"
                >
                  <span>{t("Go to Events Portal", "कार्यक्रम पोर्टल पर जाएँ")}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            )}

            {/* Gallery preview count */}
            <div className="bg-white rounded-xl border border-slate-200 p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-orange-50 text-[#FF6B00] flex items-center justify-center">
                  <Camera className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-sm font-bold text-[#0B2241]">
                    {t("Photo & Video Gallery", "फोटो एवं वीडियो गैलरी")}
                  </div>
                  <div className="text-xs text-slate-500">
                    {gallery.length > 0
                      ? t(`${gallery.length} published items`, `${gallery.length} प्रकाशित आइटम`)
                      : t("Awaiting official media uploads", "आधिकारिक मीडिया अपलोड की प्रतीक्षा में")}
                  </div>
                </div>
              </div>
              <Link
                href="/media/photo-gallery"
                className="text-xs font-bold text-[#0B2241] hover:text-[#C8102E]"
              >
                {t("Explore →", "देखें →")}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Join the Party CTA Section (BJP.org "JOIN THE JOURNEY" style) */}
      <section className="relative py-16 sm:py-20 bg-[#111827] text-white overflow-hidden">
        <div className="pointer-events-none hidden lg:block absolute -right-16 top-1/2 -translate-y-1/2 w-[380px] h-[380px] opacity-10">
          <Image src="/images/party-logo.png" alt="" fill className="object-contain" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
          <div className="lg:col-span-4 flex justify-center">
            <div className="relative w-44 h-44 sm:w-52 sm:h-52 rounded-full bg-white p-3 shadow-2xl ring-8 ring-[#FF6B00]/25">
              <Image
                src="/images/party-logo.png"
                alt="Official Red Rose Emblem"
                fill
                className="object-contain p-3"
              />
            </div>
          </div>

          <div className="lg:col-span-8 space-y-4">
            <div className="inline-flex items-center gap-1.5 bg-white/10 px-3 py-1 rounded-full text-xs font-bold text-amber-300">
              <UserPlus className="w-3.5 h-3.5" />
              <span>{t("Membership Drive", "सदस्यता अभियान")}</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white">
              {t("JOIN THE JOURNEY", "परिवर्तन यात्रा से जुड़ें")}
            </h2>
            <p className="text-base sm:text-lg font-medium text-slate-200">
              {t("Be the change you want to see.", "वह बदलाव बनें जो आप देखना चाहते हैं।")}
            </p>
            <p className="text-sm text-slate-300 max-w-2xl leading-relaxed">
              {t(
                "Join Rashtriya Parivartan Party (Akhand Bharat) for Rashtra Hit, Jan Hit, Samajik Nyay, and Samriddh Bharat. Submit your membership application online and receive a unique application number.",
                "राष्ट्र हित, जन हित, सामाजिक न्याय और समृद्ध भारत के लिए राष्ट्रीय परिवर्तन पार्टी (अखंड भारत) से जुड़ें। ऑनलाइन सदस्यता आवेदन करें और विशिष्ट आवेदन संख्या प्राप्त करें।"
              )}
            </p>

            <div className="flex flex-wrap gap-2.5 pt-1 text-xs font-bold">
              <span className="inline-flex items-center gap-1 bg-white/10 px-3 py-1.5 rounded-md">
                <CheckCircle2 className="w-3.5 h-3.5 text-amber-300" />
                {t("Primary: ₹100 / year", "प्राथमिक: ₹100 / वर्ष")}
              </span>
              <span className="inline-flex items-center gap-1 bg-white/10 px-3 py-1.5 rounded-md">
                <CheckCircle2 className="w-3.5 h-3.5 text-amber-300" />
                {t("Active: ₹500 / year", "सक्रिय: ₹500 / वर्ष")}
              </span>
              <span className="inline-flex items-center gap-1 bg-white/10 px-3 py-1.5 rounded-md">
                <CheckCircle2 className="w-3.5 h-3.5 text-amber-300" />
                {t("Lifetime: ₹11,000", "आजीवन: ₹11,000")}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-3 max-w-xl">
              <Link
                href="/join#membership-form"
                className="py-3.5 px-4 bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-extrabold text-xs sm:text-sm uppercase tracking-wider rounded-md shadow-lg text-center transition-transform hover:-translate-y-0.5"
              >
                {t("Join as Volunteer", "स्वयंसेवक बनें")}
              </Link>
              <Link
                href="/join"
                className="py-3.5 px-4 bg-[#E11D48] hover:bg-[#BE123C] text-white font-extrabold text-xs sm:text-sm uppercase tracking-wider rounded-md shadow-lg text-center transition-transform hover:-translate-y-0.5"
              >
                {t("Become a Member", "सदस्य बनें")}
              </Link>
              <Link
                href="/donation"
                className="py-3.5 px-4 bg-[#FF6B00] hover:bg-[#e05e00] text-white font-extrabold text-xs sm:text-sm uppercase tracking-wider rounded-md shadow-lg text-center transition-transform hover:-translate-y-0.5 flex items-center justify-center gap-1.5"
              >
                <span>{t("Make a Donation", "सहयोग करें")}</span>
              </Link>
            </div>

            <div className="pt-1">
              <Link
                href="/join#status"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-300 hover:text-white transition-colors"
              >
                <ShieldCheck className="w-4 h-4" />
                <span>{t("Already applied? Track Application Status →", "पहले से आवेदन किया है? स्थिति जाँचें →")}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

