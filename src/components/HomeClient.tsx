"use client";

import React, { useEffect, useRef, useState } from "react";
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
  Compass,
  Target,
  Shield,
  HeartHandshake,
  Scale,
  TrendingUp,
} from "lucide-react";
import type { Banner, Leader, NewsItem, PartyEvent, GalleryItem } from "@/lib/types";
import { useLanguage } from "@/lib/i18n";
import { HeroSlider } from "./HeroSlider";
import { LeadershipCarousel } from "./LeadershipCarousel";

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
      en: "Rashtra Hit (National Interest)",
      hi: "राष्ट्र हित (राष्ट्रीय हित)",
      descEn:
        "National unity, the sovereignty of the nation and the integrity of Akhand Bharat come first. Every policy is measured by its effect on the strength and unity of the country. We do not believe in dividing citizens by region, language or faith, and we work to strengthen the bonds that hold the nation together.",
      descHi:
        "राष्ट्रीय एकता, देश की संप्रभुता और अखंड भारत की अखंडता सर्वोपरि है। प्रत्येक नीति को देश की शक्ति और एकता के आधार पर आंका जाता है। हम क्षेत्र, भाषा या आस्था के आधार पर नागरिकों को बाँटने में विश्वास नहीं रखते।",
      color: "border-t-[#FF6B00] from-orange-50/90 via-white to-amber-50/40 border-orange-200/80 hover:border-[#FF6B00]/70",
      iconBg: "bg-gradient-to-br from-[#FF6B00] to-amber-500 text-white",
      Icon: Shield,
    },
    {
      en: "Jan Hit (Public Welfare)",
      hi: "जन हित (जनकल्याण)",
      descEn:
        "Governance must serve people directly. This pillar stands for transparent public welfare, accessible services, timely justice and civic dignity for every citizen, whether they live in a metropolitan city or a small village. Public money must be spent honestly and visibly.",
      descHi:
        "शासन को सीधे जनता की सेवा करनी चाहिए। यह स्तंभ पारदर्शी जनकल्याण, सुलभ सेवाओं, समयबद्ध न्याय और प्रत्येक नागरिक के सम्मान के लिए खड़ा है — चाहे वह महानगर में हो या छोटे गाँव में।",
      color: "border-t-[#C8102E] from-rose-50/90 via-white to-red-50/40 border-rose-200/80 hover:border-[#C8102E]/70",
      iconBg: "bg-gradient-to-br from-[#C8102E] to-rose-500 text-white",
      Icon: HeartHandshake,
    },
    {
      en: "Samajik Nyay (Social Justice)",
      hi: "सामाजिक न्याय",
      descEn:
        "Every section of society deserves equal opportunity, dignity and empowerment. The party is committed to removing the barriers that hold people back because of their background, and to giving every citizen a real chance to participate, earn and lead.",
      descHi:
        "समाज के प्रत्येक वर्ग को समान अवसर, सम्मान और सशक्तिकरण मिलना चाहिए। दल उन बाधाओं को समाप्त करने के लिए प्रतिबद्ध है जो किसी को उसकी पृष्ठभूमि के कारण पीछे रखती हैं।",
      color: "border-t-[#138808] from-emerald-50/90 via-white to-green-50/40 border-emerald-200/80 hover:border-[#138808]/70",
      iconBg: "bg-gradient-to-br from-[#138808] to-emerald-500 text-white",
      Icon: Scale,
    },
    {
      en: "Samriddh Bharat (Prosperous India)",
      hi: "समृद्ध भारत",
      descEn:
        "A strong nation needs a strong economy. This pillar focuses on economic self-reliance, the prosperity of farmers, employment for young people, support for entrepreneurs and modern, sustainable growth that reaches every region.",
      descHi:
        "एक सशक्त राष्ट्र के लिए मजबूत अर्थव्यवस्था आवश्यक है। यह स्तंभ आर्थिक आत्मनिर्भरता, किसान समृद्धि, युवाओं के लिए रोजगार, उद्यमियों के सहयोग और आधुनिक टिकाऊ विकास पर केंद्रित है।",
      color: "border-t-[#0B2241] from-blue-50/90 via-white to-indigo-50/40 border-blue-200/80 hover:border-[#0B2241]/70",
      iconBg: "bg-gradient-to-br from-[#0B2241] to-blue-700 text-white",
      Icon: TrendingUp,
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
      <div className="bg-gradient-to-r from-[#071529] via-[#0B2241] to-[#071529] text-white border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex items-center gap-3 overflow-hidden">
          <span className="shrink-0 inline-flex items-center gap-1.5 bg-gradient-to-r from-[#C8102E] to-[#FF6B00] text-white text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full shadow-sm">
            <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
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

      {/* 4. About the Party & Core Philosophy (Balanced 2-col Intro + Full-Width 4 Pillars) */}
      <section className="py-14 sm:py-20 bg-gradient-to-b from-orange-50/40 via-white to-emerald-50/30 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-14">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              {/* Left Party Identity Card */}
              <div className="lg:col-span-5 flex flex-col justify-between text-center bg-gradient-to-br from-[#071529] via-[#0B2241] to-[#13315C] text-white rounded-3xl p-8 shadow-2xl relative overflow-hidden group">
                <div className="h-1.5 w-full tricolor-accent-line absolute top-0 left-0 right-0" />
                <div className="absolute -right-12 -top-12 w-40 h-40 rounded-full bg-[#FF6B00]/15 blur-3xl pointer-events-none" />
                <div className="absolute -left-12 -bottom-12 w-40 h-40 rounded-full bg-[#138808]/15 blur-3xl pointer-events-none" />
                <div className="space-y-4 pt-2 relative z-10">
                  <div className="relative w-36 h-36 sm:w-40 sm:h-40 mx-auto rounded-full bg-white p-2 shadow-2xl ring-8 ring-white/15 animate-float-slow">
                    <Image
                      src="/images/party-logo.png"
                      alt="Official Red Rose Emblem of Rashtriya Parivartan Party (Akhand Bharat)"
                      fill
                      className="object-contain p-2"
                    />
                  </div>
                  <div>
                    <span className="inline-block px-3.5 py-1 rounded-full bg-gradient-to-r from-[#FF6B00] to-[#C8102E] text-white text-[11px] font-extrabold tracking-wider shadow-md">
                      राष्ट्र प्रथम, जनहित सर्वोपरि
                    </span>
                    <h3 className="text-xl font-extrabold text-white mt-3">
                      राष्ट्रीय परिवर्तन पार्टी (अखंड भारत)
                    </h3>
                    <p className="text-xs font-semibold text-amber-300 mt-0.5">
                      Rashtriya Parivartan Party (Akhand Bharat)
                    </p>
                  </div>
                </div>

                <div className="mt-6 w-full grid grid-cols-2 gap-3 text-left text-xs bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/15 relative z-10">
                  <div className="p-2 rounded-xl bg-white/5 hover:bg-white/10 transition-colors">
                    <div className="text-slate-300">{t("Founded", "स्थापना")}</div>
                    <div className="font-bold text-white">{t("2009, Kanpur", "2009, कानपुर")}</div>
                  </div>
                  <div className="p-2 rounded-xl bg-white/5 hover:bg-white/10 transition-colors">
                    <div className="text-slate-300">{t("Short Name", "संक्षिप्त नाम")}</div>
                    <div className="font-bold text-amber-300">रापपा (अखंड भारत)</div>
                  </div>
                  <div className="p-2 rounded-xl bg-white/5 hover:bg-white/10 transition-colors">
                    <div className="text-slate-300">{t("Founder & President", "संस्थापक एवं अध्यक्ष")}</div>
                    <div className="font-bold text-white">{t("Shri Anendra Kumar Singh ‘Krantikari’", "श्री अनेन्द्र कुमार सिंह ‘क्रांतिकारी’")}</div>
                  </div>
                  <div className="p-2 rounded-xl bg-white/5 hover:bg-white/10 transition-colors">
                    <div className="text-slate-300">{t("HQ / Central Office", "मुख्यालय / केंद्रीय कार्यालय")}</div>
                    <div className="font-bold text-white">{t("Lucknow & Noida, UP", "लखनऊ एवं नोएडा, उ.प्र.")}</div>
                  </div>
                </div>
              </div>

              {/* Right Story + Vision & Mission */}
              <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
                <div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-50 border border-orange-200 text-xs font-extrabold uppercase tracking-wider text-[#FF6B00]">
                    <Sparkles className="w-3.5 h-3.5" />
                    {t("Nation First, Public Welfare Above All", "राष्ट्र प्रथम, जनहित सर्वोपरि")}
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2241] mt-2 leading-tight">
                    {t(
                      "Rashtra Hit | Jan Hit | Samajik Nyay | Samriddh Bharat",
                      "राष्ट्र हित | जन हित | सामाजिक न्याय | समृद्ध भारत"
                    )}
                  </h2>
                  <p className="text-sm sm:text-base text-slate-700 mt-3 leading-relaxed">
                    {t(
                      "Rashtriya Parivartan Party (Akhand Bharat) is a national political movement founded in 2009 by Shri Anendra Kumar Singh and five close friends in Kanpur. From the beginning, the party has been built on one conviction: India needs a clean, honest and people-first alternative in politics.",
                      "राष्ट्रीय परिवर्तन पार्टी (अखंड भारत) 2009 में कानपुर में श्री अनेंद्र कुमार सिंह और उनके पाँच सहयोगियों द्वारा स्थापित एक राष्ट्रीय राजनीतिक आंदोलन है। प्रारंभ से ही दल इस विश्वास पर निर्मित है कि भारत को स्वच्छ, ईमानदार और जन-प्रथम राजनीतिक विकल्प की आवश्यकता है।"
                    )}
                  </p>
                  <p className="text-sm text-slate-600 mt-2.5 leading-relaxed">
                    {t(
                      "Our work is guided by four words that define us: Rashtra Hit, Jan Hit, Samajik Nyay and Samriddh Bharat. We believe public life must rest on transparency, accountability and service, and that the strength of the nation lies in its unity, its farmers, its youth, its women and every ordinary citizen who wants a fair chance in life.",
                      "हमारा कार्य इन चार सिद्धांतों से प्रेरित है: राष्ट्र हित, जन हित, सामाजिक न्याय और समृद्ध भारत। हमारा मानना है कि सार्वजनिक जीवन पारदर्ता, जवाबदेही और सेवा पर आधारित होना चाहिए।"
                    )}
                  </p>
                </div>

                {/* Vision & Mission Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-gradient-to-br from-orange-50 via-amber-50/40 to-white border border-orange-200 border-t-4 border-t-[#FF6B00] rounded-2xl p-5 space-y-2 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 relative overflow-hidden group">
                    <Compass className="w-20 h-20 text-[#FF6B00]/10 absolute -right-3 -bottom-3 group-hover:rotate-45 transition-transform duration-700" />
                    <div className="flex items-center justify-between relative z-10">
                      <h3 className="font-extrabold text-[#0B2241] text-sm uppercase tracking-wider">
                        {t("Our Vision", "हमारा दृष्टिकोण")}
                      </h3>
                      <Compass className="w-5 h-5 text-[#FF6B00]" />
                    </div>
                    <p className="text-xs text-slate-700 leading-relaxed relative z-10">
                      {t(
                        "We envision an India that is clean, transparent, corruption-free and centred on the welfare of its people. Our goal is a developed nation by 2035, where every citizen has dignity, equal opportunity, a secure livelihood and the freedom to grow.",
                        "हम एक ऐसे स्वच्छ, पारदर्शी, भ्रष्टाचार-मुक्त और जन-केंद्रित भारत की कल्पना करते हैं जहाँ 2035 तक प्रत्येक नागरिक को सम्मान, समान अवसर और सुरक्षित आजीविका प्राप्त हो।"
                      )}
                    </p>
                  </div>
                  <div className="bg-gradient-to-br from-emerald-50 via-green-50/40 to-white border border-emerald-200 border-t-4 border-t-[#138808] rounded-2xl p-5 space-y-2 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 relative overflow-hidden group">
                    <Target className="w-20 h-20 text-[#138808]/10 absolute -right-3 -bottom-3 group-hover:scale-110 transition-transform duration-700" />
                    <div className="flex items-center justify-between relative z-10">
                      <h3 className="font-extrabold text-[#0B2241] text-sm uppercase tracking-wider">
                        {t("Our Mission", "हमारा मिशन")}
                      </h3>
                      <Target className="w-5 h-5 text-[#138808]" />
                    </div>
                    <p className="text-xs text-slate-700 leading-relaxed relative z-10">
                      {t(
                        "To build an honest, self-reliant, prosperous and secure India that leads the world. To create a politics in which every citizen can see the results of good governance in daily life, in their school, their hospital, their village and their workplace.",
                        "एक ईमानदार, आत्मनिर्भर, समृद्ध और सुरक्षित भारत का निर्माण करना जो विश्व का नेतृत्व करे — जहाँ हर नागरिक को स्कूल, अस्पताल, गाँव और कार्यस्थल में सुशासन के परिणाम दिखाई दें।"
                      )}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-1.5 bg-gradient-to-r from-[#0B2241] to-[#13315C] hover:brightness-110 text-white text-sm font-bold px-5 py-3 rounded-xl transition-all shadow-md hover:shadow-lg group"
                  >
                    <span>{t("Know Our Party", "दल को जानें")}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                  <Link
                    href="/constitution"
                    className="inline-flex items-center gap-1.5 border border-[#0B2241]/30 bg-white text-[#0B2241] hover:bg-orange-50 hover:border-[#FF6B00] text-sm font-bold px-5 py-3 rounded-xl transition-all shadow-xs"
                  >
                    <BookOpen className="w-4 h-4 text-[#FF6B00]" />
                    <span>{t("Read Party Constitution", "दल का संविधान पढ़ें")}</span>
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Founder's Message: 'Krantikari' Active Worker Resolution */}
          <Reveal delay={90}>
            <div className="bg-gradient-to-r from-[#071529] via-[#0B2241] to-[#13315C] text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-white/15 relative overflow-hidden">
              <div className="h-1.5 w-full tricolor-accent-line absolute top-0 left-0 right-0" />
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
                <div className="space-y-2.5 max-w-4xl">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-[#FF6B00] to-[#C8102E] text-white text-[11px] font-extrabold uppercase tracking-wider shadow">
                    {t("Founder's Message • ‘Krantikari’ Pledge", "संस्थापक का संदेश • ‘क्रांतिकारी’ संकल्प")}
                  </span>
                  <h3 className="text-lg sm:text-xl font-extrabold text-amber-300">
                    {t(
                      "Shri Anendra Kumar Singh ‘Krantikari’",
                      "अनेन्द्र कुमार सिंह ‘क्रांतिकारी’"
                    )}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-100 leading-relaxed">
                    {t(
                      "“All active party workers will use the title ‘Krantikari’ (Revolutionary) with their names—this will be a true tribute to our real revolutionaries. Now the nation’s Krantikari workers will not only contribute to nation-building, but National Interest Above All and Justice for the Common Citizen will be our mission.”",
                      "“क्रांतिकारी का मतलब जानते हुए सभी सक्रिय कार्यकर्ता अपने नाम के आगे ‘क्रांतिकारी’ का उपयोग करेंगे—यह हमारे सच्चे क्रांतिकारियों को असली श्रद्धांजलि होगी। अब देश में क्रांतिकारी राष्ट्र निर्माण में न सिर्फ योगदान करेंगे, अपितु राष्ट्र हित सर्वोपरि एवं आम जनता को न्याय हमारा उद्देश्य होगा।”"
                    )}
                  </p>
                </div>
                <Link
                  href="/join"
                  className="shrink-0 inline-flex items-center gap-2 bg-white hover:bg-amber-50 text-[#0B2241] text-xs sm:text-sm font-extrabold px-5 py-3 rounded-xl shadow-lg transition-all"
                >
                  <UserPlus className="w-4 h-4 text-[#C8102E]" />
                  <span>{t("Become an Active Worker", "सक्रिय कार्यकर्ता बनें")}</span>
                </Link>
              </div>
            </div>
          </Reveal>

          {/* Red Rose Symbol Philosophy & Key Governance Pledges */}
          <Reveal delay={95}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-gradient-to-br from-rose-50 via-white to-orange-50/40 border border-rose-200 border-t-4 border-t-[#C8102E] rounded-2xl p-5 space-y-2 shadow-sm hover:shadow-lg transition-all">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#C8102E]">
                  {t("Red Rose Symbol", "गुलाब का सिंबल")}
                </span>
                <h4 className="font-extrabold text-[#0B2241] text-sm">
                  {t("300m Highway Farming & Rose Exports", "हाईवे के 300 मीटर तक खेती व गुलाब निर्यात")}
                </h4>
                <p className="text-xs text-slate-700 leading-relaxed">
                  {t(
                    "No construction within 300m on either side of newly built highways—reserved for farming, with roses planted on central dividers for export.",
                    "नए हाईवे के दोनों ओर 300 मीटर तक कोई निर्माण नहीं—किसान खेती करेंगे और बीच के डिवाइडर पर गुलाब लगाकर निर्यात किया जाएगा।"
                  )}
                </p>
              </div>

              <div className="bg-gradient-to-br from-orange-50 via-white to-amber-50/40 border border-orange-200 border-t-4 border-t-[#FF6B00] rounded-2xl p-5 space-y-2 shadow-sm hover:shadow-lg transition-all">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#FF6B00]">
                  {t("Worker Culture", "कार्यकर्ता संस्कार")}
                </span>
                <h4 className="font-extrabold text-[#0B2241] text-sm">
                  {t("Rose in Every Home & No Garlands", "हर घर गुलाब एवं माला-रहित सम्मान")}
                </h4>
                <p className="text-xs text-slate-700 leading-relaxed">
                  {t(
                    "No garlands or petal showers for leaders. Every worker plants a rose at home and greets leaders by presenting one home-grown rose.",
                    "नेताओं को न माला पहनाई जाएगी, न फूलों की वर्षा—हर कार्यकर्ता घर में गुलाब लगाएगा और अपने घर से एक गुलाब लाकर भेंट करेगा।"
                  )}
                </p>
              </div>

              <div className="bg-gradient-to-br from-blue-50 via-white to-indigo-50/40 border border-blue-200 border-t-4 border-t-[#0B2241] rounded-2xl p-5 space-y-2 shadow-sm hover:shadow-lg transition-all">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#0B2241]">
                  {t("Zero Corruption", "भ्रष्टाचार पर प्रहार")}
                </span>
                <h4 className="font-extrabold text-[#0B2241] text-sm">
                  {t("60-Day Anti-Corruption Ultimatum", "60 दिनों में अवैध संपत्ति राजकोष में")}
                </h4>
                <p className="text-xs text-slate-700 leading-relaxed">
                  {t(
                    "Corrupt officials get 60 days to deposit illegal wealth into the National Treasury for Education & Healthcare—or face investigation, dismissal, asset seizure & Tihar Jail.",
                    "सत्ता में आने पर 60 दिनों में भ्रष्टाचार की संपत्ति राष्ट्रीय कोष (शिक्षा व चिकित्सा हेतु) में जमा करनी होगी—अन्यथा जांच, बर्खास्तगी व तिहाड़ जेल।"
                  )}
                </p>
              </div>

              <div className="bg-gradient-to-br from-emerald-50 via-white to-green-50/40 border border-emerald-200 border-t-4 border-t-[#138808] rounded-2xl p-5 space-y-2 shadow-sm hover:shadow-lg transition-all">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#138808]">
                  {t("Farmer & Citizen Relief", "किसान व जन राहत")}
                </span>
                <h4 className="font-extrabold text-[#0B2241] text-sm">
                  {t("₹10,000/Mo Kisan Nidhi & Challan Waiver", "₹10,000/माह किसान निधि व चालान माफ़ी")}
                </h4>
                <p className="text-xs text-slate-700 leading-relaxed">
                  {t(
                    "₹10,000/month National Kisan Samman Nidhi for village farmers owning a cow, plus full waiver of unfair challans and action against guilty officials.",
                    "गाँव में खेती व एक गाय रखने वाले किसानों को ₹10,000/माह किसान सम्मान निधि, तथा ग़लत चालान पूरे माफ़ व दोषियों पर दंडात्मक कार्यवाही।"
                  )}
                </p>
              </div>
            </div>
          </Reveal>

          {/* Full-Width 4 Pillars Grid */}
          <Reveal delay={100}>
            <div className="space-y-6 pt-2">
              <div className="text-center max-w-2xl mx-auto">
                <span className="inline-block px-3.5 py-1 rounded-full bg-rose-50 border border-rose-200 text-xs font-extrabold uppercase tracking-widest text-[#C8102E]">
                  {t("Our Foundation", "हमारे चार स्तंभ")}
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0B2241] mt-2">
                  {t("Our Four Pillars", "दल के चार प्रमुख स्तंभ")}
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {pillars.map((p, idx) => {
                  const Icon = p.Icon;
                  return (
                    <div
                      key={p.en}
                      className={`bg-gradient-to-br rounded-2xl p-6 border border-t-4 ${p.color} shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 space-y-3 group`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-black text-slate-400">0{idx + 1}</span>
                        <div className={`w-10 h-10 rounded-xl ${p.iconBg} flex items-center justify-center shadow-md group-hover:scale-110 transition-transform`}>
                          <Icon className="w-5 h-5" />
                        </div>
                      </div>
                      <h4 className="font-extrabold text-[#0B2241] text-base leading-snug">
                        {t(p.en, p.hi)}
                      </h4>
                      <p className="text-xs text-slate-700 leading-relaxed">
                        {t(p.descEn, p.descHi)}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5. Organization Structure & State Presence */}
      <Reveal delay={80}>
        <section className="py-14 sm:py-16 bg-gradient-to-br from-[#071529] via-[#0B2241] to-[#13315C] text-white relative overflow-hidden">
          <div className="h-1.5 w-full tricolor-accent-line absolute top-0 left-0 right-0" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-amber-300">
                  {t("5-Tier Organizational Architecture", "पाँच-स्तरीय संगठनात्मक ढाँचा")}
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold mt-1">
                  {t("From National Leadership to Every Booth", "राष्ट्रीय नेतृत्व से प्रत्येक बूथ तक")}
                </h2>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/organization"
                  className="inline-flex items-center gap-1.5 bg-gradient-to-r from-[#FF6B00] to-[#C8102E] hover:brightness-110 text-white text-xs sm:text-sm font-bold px-4 py-2.5 rounded-xl shadow-md transition-all"
                >
                  <Users className="w-4 h-4" />
                  <span>{t("Organization Directory", "संगठन निर्देशिका")}</span>
                </Link>
                <Link
                  href="/states"
                  className="inline-flex items-center gap-1.5 bg-white/10 hover:bg-white/20 text-white text-xs sm:text-sm font-bold px-4 py-2.5 rounded-xl border border-white/20 transition-all"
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
                  className="bg-white/10 hover:bg-white/15 backdrop-blur-xs border border-white/15 rounded-2xl p-5 hover:-translate-y-1 transition-all duration-300 group"
                >
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#FF6B00] to-[#C8102E] text-white font-extrabold text-sm flex items-center justify-center mb-3 shadow-md group-hover:scale-110 transition-transform">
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
            <div className="mt-8 pt-6 border-t border-white/15 flex flex-wrap items-center gap-2.5 text-xs">
              <span className="text-amber-300 font-bold mr-2">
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
                  className="px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-gradient-to-r hover:from-[#FF6B00] hover:to-[#C8102E] text-white font-semibold transition-all hover:scale-105"
                >
                  {t(w.en, w.hi)}
                </Link>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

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

            {/* Gallery preview card with thumbnails */}
            <div className="bg-white rounded-xl border border-slate-200 p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-orange-50 text-[#FF6B00] flex items-center justify-center">
                    <Camera className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm font-bold text-[#0B2241]">
                      {t("Photo & Media Gallery", "फोटो एवं मीडिया गैलरी")}
                    </div>
                    <div className="text-xs text-slate-500">
                      {gallery.length > 0
                        ? t(`${gallery.length}+ official items`, `${gallery.length}+ आधिकारिक आइटम`)
                        : t("Awaiting official media uploads", "आधिकारिक मीडिया अपलोड की प्रतीक्षा में")}
                    </div>
                  </div>
                </div>
                <Link
                  href="/gallery"
                  className="text-xs font-bold text-[#0B2241] hover:text-[#C8102E]"
                >
                  {t("Explore →", "देखें →")}
                </Link>
              </div>
              {gallery.length > 0 && (
                <div className="grid grid-cols-3 gap-2">
                  {gallery.slice(0, 3).map((g) => (
                    <Link
                      key={g.id}
                      href="/gallery"
                      className="relative aspect-[4/3] rounded-lg overflow-hidden border border-slate-200 bg-slate-100 group"
                    >
                      <Image
                        src={g.media_url}
                        alt={t(g.title_en, g.title_hi)}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform"
                      />
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Join the Party CTA Section (BJP.org "JOIN THE JOURNEY" style) */}
      <Reveal delay={80}>
        <section className="relative py-16 sm:py-20 bg-gradient-to-br from-[#071529] via-[#0B2241] to-[#111827] text-white overflow-hidden">
          <div className="h-1.5 w-full tricolor-accent-line absolute top-0 left-0 right-0" />
          <div className="absolute -left-16 top-1/3 w-56 h-56 rounded-full bg-[#FF6B00]/15 blur-3xl pointer-events-none" />
          <div className="pointer-events-none hidden lg:block absolute -right-16 top-1/2 -translate-y-1/2 w-[380px] h-[380px] opacity-10">
            <Image src="/images/party-logo.png" alt="" fill className="object-contain" />
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
            <div className="lg:col-span-4 flex justify-center">
              <div className="relative w-44 h-44 sm:w-52 sm:h-52 rounded-full bg-white p-3 shadow-2xl ring-8 ring-[#FF6B00]/30 animate-float-slow">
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
                "Every citizen who believes in clean politics and national progress can join the party. Membership is open to all Indian citizens aged 18 and above. Choose Primary, Active or Lifetime membership, or register as a volunteer or worker.",
                "स्वच्छ राजनीति और राष्ट्रीय प्रगति में विश्वास रखने वाला प्रत्येक नागरिक दल से जुड़ सकता है। 18 वर्ष या उससे अधिक आयु के सभी भारतीय नागरिकों के लिए सदस्यता खुली है। प्राथमिक, सक्रिय या आजीवन सदस्यता चुनें, अथवा स्वयंसेवक/कार्यकर्ता के रूप में पंजीकरण करें।"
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
      </Reveal>
    </div>
  );
}

