"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Award,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Compass,
  Gavel,
  Megaphone,
  Cpu,
  GraduationCap,
  HeartPulse,
  Leaf,
  LineChart,
  ShieldAlert,
  Search,
  Shield,
  Users,
  MapPin,
  Sparkles,
  Quote,
  Building2,
} from "lucide-react";
import type { Leader, StateOrg } from "@/lib/types";

const PHILOSOPHY_CARDS = [
  { num: "01", en: "Nation First", hi: "राष्ट्र प्रथम", desc: "National interest and the welfare of the country remain central to the party's guiding philosophy.", border: "border-t-[#FF6B00]" },
  { num: "02", en: "Public Welfare", hi: "जनकल्याण", desc: "Public welfare, dignity and justice are important guiding principles.", border: "border-t-[#C8102E]" },
  { num: "03", en: "Social Justice", hi: "सामाजिक न्याय", desc: "Promoting equality, fairness and respect for every citizen.", border: "border-t-[#138808]" },
  { num: "04", en: "Responsible Leadership", hi: "जिम्मेदार नेतृत्व", desc: "Leadership based on accountability, discipline and institutional responsibility.", border: "border-t-[#0B2241]" },
  { num: "05", en: "Organisational Unity", hi: "संगठनात्मक एकता", desc: "Building coordination and cooperation across organisational levels.", border: "border-t-indigo-600" },
  { num: "06", en: "Nation Building", hi: "राष्ट्र निर्माण", desc: "Encouraging constructive participation in India's development.", border: "border-t-amber-600" },
];

const NATIONAL_DESIGNATIONS = [
  { en: "National President", hi: "राष्ट्रीय अध्यक्ष", filled: true },
  { en: "National Executive President", hi: "राष्ट्रीय कार्यकारी अध्यक्ष", filled: false },
  { en: "National General Secretary", hi: "राष्ट्रीय महासचिव", filled: false },
  { en: "National Secretary", hi: "राष्ट्रीय सचिव", filled: false },
  { en: "National Treasurer", hi: "राष्ट्रीय कोषाध्यक्ष", filled: false },
  { en: "National Spokesperson", hi: "राष्ट्रीय प्रवक्ता", filled: false },
];

const CELLS = [
  { en: "Legal Affairs Cell", hi: "विधिक प्रकोष्ठ", desc: "Legal coordination, constitutional awareness and legal-related organisational matters.", Icon: Gavel, color: "text-indigo-600 bg-indigo-50 border-indigo-200" },
  { en: "Media & Communication Cell", hi: "मीडिया एवं संचार प्रकोष्ठ", desc: "Media coordination, press communication and official public information.", Icon: Megaphone, color: "text-[#C8102E] bg-rose-50 border-rose-200" },
  { en: "Information Technology Cell", hi: "सूचना प्रौद्योगिकी प्रकोष्ठ", desc: "Digital infrastructure, technology, website and digital platform development.", Icon: Cpu, color: "text-sky-600 bg-sky-50 border-sky-200" },
  { en: "Education Cell", hi: "शिक्षा प्रकोष्ठ", desc: "Education-related issues, learning opportunities and policy discussions.", Icon: GraduationCap, color: "text-[#FF6B00] bg-orange-50 border-orange-200" },
  { en: "Healthcare Cell", hi: "स्वास्थ्य प्रकोष्ठ", desc: "Public healthcare concerns and healthcare-related policy discussions.", Icon: HeartPulse, color: "text-red-600 bg-red-50 border-red-200" },
  { en: "Environment Cell", hi: "पर्यावरण प्रकोष्ठ", desc: "Environmental awareness, conservation and sustainable development.", Icon: Leaf, color: "text-[#138808] bg-emerald-50 border-emerald-200" },
  { en: "Economic Policy Cell", hi: "आर्थिक नीति प्रकोष्ठ", desc: "Economic development, entrepreneurship, employment and financial growth discussions.", Icon: LineChart, color: "text-amber-600 bg-amber-50 border-amber-200" },
  { en: "National Security Cell", hi: "राष्ट्रीय सुरक्षा प्रकोष्ठ", desc: "National security-related awareness, policy discussions and research.", Icon: ShieldAlert, color: "text-[#0B2241] bg-slate-100 border-slate-300" },
];

export function LeadershipClient({
  leaders,
  states,
}: {
  leaders: Leader[];
  states: StateOrg[];
}) {
  const president = leaders.find((l) => l.category === "national_president") || leaders[0];

  const [search, setSearch] = useState("");
  const [levelFilter, setLevelFilter] = useState("all");
  const [stateFilter, setStateFilter] = useState("all");
  const [visibleSections, setVisibleSections] = useState<Record<string, boolean>>({});
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.target.id) {
            setVisibleSections((prev) => ({ ...prev, [entry.target.id]: true }));
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );
    Object.values(sectionRefs.current).forEach((el) => {
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const revealClass = (id: string) =>
    `transition-all duration-700 ease-out ${
      visibleSections[id] ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
    }`;

  const filteredLeaders = useMemo(() => {
    const q = search.trim().toLowerCase();
    return leaders.filter((l) => {
      if (levelFilter !== "all") {
        if (levelFilter === "national" && !l.category.startsWith("national")) return false;
        if (levelFilter === "state" && l.category !== "state_president") return false;
        if (levelFilter === "district" && !l.district_name) return false;
        if (
          !["national", "state", "district"].includes(levelFilter) &&
          !l.designation_en.toLowerCase().includes(levelFilter)
        ) {
          return false;
        }
      }
      if (stateFilter !== "all" && l.state_name !== stateFilter) return false;
      if (!q) return true;
      return (
        l.name_en.toLowerCase().includes(q) ||
        l.name_hi.toLowerCase().includes(q) ||
        l.designation_en.toLowerCase().includes(q) ||
        l.designation_hi.toLowerCase().includes(q) ||
        (l.state_name || "").toLowerCase().includes(q) ||
        (l.district_name || "").toLowerCase().includes(q)
      );
    });
  }, [leaders, search, levelFilter, stateFilter]);

  return (
    <div className="bg-slate-50/70">
      {/* 1. CINEMATIC HERO SECTION */}
      <section className="relative bg-gradient-to-br from-[#061224] via-[#0B2241] to-[#13315C] text-white overflow-hidden">
        <div className="h-1.5 w-full tricolor-accent-line" />
        <div className="absolute -left-20 top-1/4 w-72 h-72 rounded-full bg-[#FF6B00]/15 blur-3xl pointer-events-none" />
        <div className="absolute -right-20 bottom-0 w-72 h-72 rounded-full bg-[#138808]/15 blur-3xl pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 sm:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5 animate-fade-in-up">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-extrabold uppercase tracking-widest text-amber-300">
              <Sparkles className="w-3.5 h-3.5" />
              <span>OFFICIAL PARTY LEADERSHIP</span>
            </span>

            <h1 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
              LEADERSHIP WITH VISION.{" "}
              <span className="text-[#FF6B00] block sm:inline">SERVICE WITH PURPOSE.</span>
            </h1>
            <p className="text-lg sm:text-2xl font-bold text-amber-200">
              नेतृत्व में दृष्टि। सेवा में संकल्प।
            </p>

            <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl">
              Rashtriya Parivartan Party (Akhand Bharat) is guided by a vision of responsible leadership, national development, public welfare and social justice. Our leadership framework aims to bring together dedicated individuals through a structured national-to-grassroots organisational system.
            </p>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl">
              राष्ट्रीय परिवर्तन पार्टी (अखंड भारत) का नेतृत्व जिम्मेदार नेतृत्व, राष्ट्र निर्माण, जनकल्याण और सामाजिक न्याय के संकल्प से प्रेरित है।
            </p>

            <div className="inline-block px-4 py-2 rounded-xl bg-white/10 border border-white/15 text-xs font-bold text-amber-300">
              राष्ट्र प्रथम, जनहित सर्वोपरि • Nation First, Public Welfare Above All
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="#directory"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-[#FF6B00] to-[#C8102E] hover:brightness-110 text-white text-xs sm:text-sm font-bold px-6 py-3 rounded-xl shadow-lg transition-all"
              >
                <span>Explore Leadership</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#founders-message"
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/25 text-white text-xs sm:text-sm font-bold px-6 py-3 rounded-xl transition-all"
              >
                <span>Founder&apos;s Message</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-72 sm:w-80 aspect-[4/5] rounded-3xl overflow-hidden border-4 border-white/25 shadow-2xl ring-4 ring-[#FF6B00]/40 bg-amber-50 animate-float-slow">
              <Image
                src="/images/president-portrait.jpg"
                alt="Shri Anendra Kumar Singh ‘Krantikari’ — Founder & National President"
                fill
                priority
                className="object-cover object-top"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#071529]/95 via-[#071529]/60 to-transparent p-4 text-center">
                <div className="text-sm font-extrabold text-white">
                  Shri Anendra Kumar Singh &lsquo;Krantikari&rsquo;
                </div>
                <div className="text-[11px] font-semibold text-amber-300">
                  संस्थापक एवं राष्ट्रीय अध्यक्ष • Founder &amp; National President
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DUAL SLIDING MARQUEE STRIPS */}
      <div className="bg-[#C8102E] text-white py-2.5 overflow-hidden border-y border-white/15">
        <div className="animate-marquee text-xs font-extrabold tracking-widest uppercase whitespace-nowrap">
          <span className="mx-6">NATION FIRST • PUBLIC WELFARE ABOVE ALL • SOCIAL JUSTICE • RESPONSIBLE LEADERSHIP • SAMRIDDH BHARAT</span>
          <span className="mx-6">NATION FIRST • PUBLIC WELFARE ABOVE ALL • SOCIAL JUSTICE • RESPONSIBLE LEADERSHIP • SAMRIDDH BHARAT</span>
        </div>
      </div>
      <div className="bg-[#0B2241] text-amber-200 py-2 overflow-hidden border-b border-white/10">
        <div className="animate-marquee text-xs font-bold tracking-wider whitespace-nowrap">
          <span className="mx-6">राष्ट्र प्रथम • जनहित सर्वोपरि • सामाजिक न्याय • जिम्मेदार नेतृत्व • समृद्ध भारत</span>
          <span className="mx-6">राष्ट्र प्रथम • जनहित सर्वोपरि • सामाजिक न्याय • जिम्मेदार नेतृत्व • समृद्ध भारत</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-14">
        {/* 2. FOUNDER & NATIONAL PRESIDENT – FEATURED PROFILE */}
        <section
          id="founder-profile"
          ref={(el) => { sectionRefs.current["founder-profile"] = el; }}
          className={`bg-white border border-orange-200/70 rounded-3xl overflow-hidden shadow-md hover:shadow-xl grid grid-cols-1 lg:grid-cols-12 ${revealClass("founder-profile")}`}
        >
          <div className="lg:col-span-4 relative min-h-[360px] bg-amber-50">
            <Image
              src={president?.photo_url || "/images/president-portrait.jpg"}
              alt="Shri Anendra Kumar Singh ‘Krantikari’"
              fill
              className="object-cover object-top"
            />
          </div>
          <div className="lg:col-span-8 p-6 sm:p-10 space-y-5">
            <div className="inline-flex items-center gap-1.5 bg-[#C8102E] text-white text-xs font-bold uppercase px-3 py-1 rounded-full">
              <Award className="w-3.5 h-3.5" />
              <span>संस्थापक एवं राष्ट्रीय अध्यक्ष | Founder &amp; National President</span>
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2241]">
                Shri Anendra Kumar Singh &lsquo;Krantikari&rsquo;
              </h2>
              <p className="text-lg font-bold text-[#FF6B00] mt-0.5">
                श्री अनेन्द्र कुमार सिंह ‘क्रांतिकारी’
              </p>
            </div>
            <div className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
              <p>
                Shri Anendra Kumar Singh &lsquo;Krantikari&rsquo; is the Founder and National President of Rashtriya Parivartan Party (Akhand Bharat), established in 2009 in Kanpur, Uttar Pradesh. As the founder of the party, he represents its organisational foundation, developing the party&apos;s organisational framework and upholding national interest, public welfare and social justice.
              </p>
              <p className="text-slate-600">
                श्री अनेन्द्र कुमार सिंह ‘क्रांतिकारी’ राष्ट्रीय परिवर्तन पार्टी (अखंड भारत) के संस्थापक एवं राष्ट्रीय अध्यक्ष हैं। पार्टी की स्थापना वर्ष 2009 में कानपुर, उत्तर प्रदेश में हुई थी। पार्टी की व्यापक सोच उसके आदर्श वाक्य में व्यक्त होती है: राष्ट्र प्रथम, जनहित सर्वोपरि।
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs">
              {[
                "Overall National Leadership",
                "Organisational Development",
                "National-Level Strategic Direction",
                "Guidance to National & State Units",
                "Coordination with Party Bodies",
                "Presiding over National Executive & Council",
              ].map((resp) => (
                <div key={resp} className="flex items-start gap-2 bg-slate-50 border border-slate-200 rounded-xl p-3 font-semibold text-[#0B2241]">
                  <CheckCircle2 className="w-4 h-4 text-[#138808] shrink-0 mt-0.5" />
                  <span>{resp}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href={`/leadership/${president?.id || 1}`}
                className="inline-flex items-center gap-2 bg-[#0B2241] hover:bg-[#13315C] text-white text-xs sm:text-sm font-bold px-5 py-2.5 rounded-xl transition-colors"
              >
                <span>View Full Official Profile</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href="#founders-message"
                className="inline-flex items-center gap-2 border border-slate-300 hover:border-[#FF6B00] text-[#0B2241] text-xs sm:text-sm font-bold px-5 py-2.5 rounded-xl transition-colors"
              >
                <span>Read Founder&apos;s Message</span>
              </a>
              <Link
                href="/organization"
                className="inline-flex items-center gap-2 border border-slate-300 hover:border-[#0B2241] text-[#0B2241] text-xs sm:text-sm font-bold px-5 py-2.5 rounded-xl transition-colors"
              >
                <span>Explore Organisation</span>
              </Link>
            </div>
          </div>
        </section>

        {/* 3. FOUNDER'S STORY & TIMELINE */}
        <section className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#FF6B00]">
              एक विचार से संगठन तक • The Foundation of a Vision
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2241] mt-1">
              Party Foundation &amp; Early Journey
            </h2>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed max-w-4xl">
              Rashtriya Parivartan Party (Akhand Bharat) traces its foundation to 2009, when Shri Anendra Kumar Singh and five friends initiated the party in Kanpur, Uttar Pradesh, alongside the early initiative &ldquo;Mission Bhrashtachar Mukt Bharat&rdquo;.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { step: "2009", title: "Foundation in Kanpur", desc: "Founded in Kanpur, Uttar Pradesh by Shri Anendra Kumar Singh & five friends." },
              { step: "Early Initiative", title: "Mission Bhrashtachar Mukt Bharat", desc: "Early effort to communicate anti-corruption ideas and build organisational identity." },
              { step: "Development", title: "Organisational Vision", desc: "Centred on national interest, public welfare, social justice and nation-building." },
              { step: "Present", title: "Organisational Framework", desc: "Structured national-to-grassroots framework connecting all levels." },
            ].map((m) => (
              <div key={m.title} className="bg-slate-50 border border-slate-200 border-t-4 border-t-[#FF6B00] rounded-2xl p-4 space-y-1.5">
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#0B2241] text-white text-[10px] font-bold">
                  {m.step}
                </span>
                <h3 className="font-extrabold text-[#0B2241] text-sm">{m.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{m.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 4. FOUNDER'S MESSAGE – CINEMATIC QUOTATION */}
        <section
          id="founders-message"
          className="scroll-mt-24 bg-gradient-to-br from-[#071529] via-[#0B2241] to-[#13315C] text-white rounded-3xl p-6 sm:p-10 shadow-xl relative overflow-hidden"
        >
          <div className="h-1.5 w-full tricolor-accent-line absolute top-0 left-0 right-0" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-3 flex justify-center">
              <div className="relative w-40 h-40 rounded-full overflow-hidden border-4 border-[#FF6B00] shadow-xl">
                <Image
                  src="/images/president-portrait.jpg"
                  alt="Shri Anendra Kumar Singh ‘Krantikari’"
                  fill
                  className="object-cover object-top"
                />
              </div>
            </div>
            <div className="lg:col-span-9 space-y-4">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-amber-300">
                <Quote className="w-5 h-5" />
                <span>A Message of Commitment • क्रांतिकारी संकल्प</span>
              </div>
              <blockquote className="text-base sm:text-xl font-bold text-white leading-relaxed">
                &ldquo;क्रांतिकारी का मतलब जानते हुए सभी सक्रिय कार्यकर्ता अपने नाम के आगे ‘क्रांतिकारी’ का उपयोग करेंगे—यह हमारे सच्चे क्रांतिकारियों को असली श्रद्धांजलि होगी। अब देश में क्रांतिकारी राष्ट्र निर्माण में न सिर्फ योगदान करेंगे, अपितु राष्ट्र हित सर्वोपरि एवं आम जनता को न्याय हमारा उद्देश्य होगा।&rdquo;
              </blockquote>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed italic">
                &ldquo;All active workers will use the title ‘Krantikari’ (Revolutionary) with their names as a true tribute to our real revolutionaries—contributing not only to nation-building, but upholding National Interest Above All and Justice for the Common Citizen.&rdquo;
              </p>
              <div className="pt-1 text-xs font-bold text-amber-300">
                — Shri Anendra Kumar Singh &lsquo;Krantikari&rsquo; • Founder &amp; National President
              </div>
            </div>
          </div>
        </section>

        {/* 5. LEADERSHIP PHILOSOPHY */}
        <section
          id="philosophy-sec"
          ref={(el) => { sectionRefs.current["philosophy-sec"] = el; }}
          className={`space-y-6 ${revealClass("philosophy-sec")}`}
        >
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#C8102E]">
              हमारे नेतृत्व के मूल सिद्धांत
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2241] mt-1">
              Our Leadership Philosophy
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {PHILOSOPHY_CARDS.map((c) => (
              <div
                key={c.num}
                className={`bg-gradient-to-br from-white to-orange-50/30 border border-slate-200 border-t-4 ${c.border} rounded-2xl p-5 shadow-sm hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 space-y-2`}
              >
                <span className="text-xs font-black text-slate-400">{c.num}</span>
                <h3 className="font-extrabold text-[#0B2241] text-base">
                  {c.en} – <span className="text-[#FF6B00]">{c.hi}</span>
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">{c.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 6. NATIONAL LEADERSHIP DESIGNATIONS */}
        <section className="space-y-5">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#FF6B00]">
              राष्ट्रीय नेतृत्व
            </span>
            <h2 className="text-2xl font-extrabold text-[#0B2241] mt-1">National Leadership Framework</h2>
            <p className="text-sm text-slate-600 mt-1">
              Central leadership positions providing national-level direction, coordination and guidance.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {NATIONAL_DESIGNATIONS.map((d) => (
              <div key={d.en} className="bg-white border border-slate-200 rounded-2xl p-5 flex items-center justify-between gap-3 shadow-xs">
                <div>
                  <div className="font-extrabold text-[#0B2241] text-sm">{d.en}</div>
                  <div className="text-xs text-slate-500">{d.hi}</div>
                </div>
                {d.filled ? (
                  <Link
                    href={`/leadership/${president?.id || 1}`}
                    className="px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[11px] font-bold shrink-0"
                  >
                    Officially Appointed
                  </Link>
                ) : (
                  <span className="px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-[11px] font-bold shrink-0">
                    To Be Appointed
                  </span>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* 7. WINGS & SPECIALISED CELLS */}
        <section className="space-y-6">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#C8102E]">
              राष्ट्रीय मोर्चा एवं प्रकोष्ठ नेतृत्व
            </span>
            <h2 className="text-2xl font-extrabold text-[#0B2241] mt-1">
              Party Wings &amp; Specialised Cells
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { title: "Mahila Morcha – Women's Wing", hi: "महिला मोर्चा", href: "/wings/womens-wing", desc: "Dedicated platform for women's participation, leadership development, empowerment and welfare." },
              { title: "Yuva Morcha – Youth Wing", hi: "युवा मोर्चा", href: "/wings/youth-wing", desc: "Encouraging youth participation in leadership, education, skill development and innovation." },
              { title: "Kisan Morcha – Farmers' Wing", hi: "किसान मोर्चा", href: "/wings/farmers-wing", desc: "Platform for farmers' welfare, agricultural development and rural opportunities." },
            ].map((w) => (
              <div key={w.title} className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3 shadow-xs">
                <div className="flex items-center justify-between gap-2">
                  <Users className="w-5 h-5 text-[#FF6B00]" />
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-[10px] font-bold text-amber-800">
                    Wing Leadership: To Be Appointed
                  </span>
                </div>
                <h3 className="font-extrabold text-[#0B2241] text-base">{w.title}</h3>
                <div className="text-xs font-semibold text-slate-500">{w.hi}</div>
                <p className="text-xs text-slate-600 leading-relaxed">{w.desc}</p>
                <Link href={w.href} className="inline-flex items-center gap-1 text-xs font-bold text-[#C8102E] hover:underline">
                  <span>View Wing Page</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {CELLS.map(({ en, hi, desc, Icon, color }) => (
              <div key={en} className="bg-white border border-slate-200 rounded-2xl p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <div className={`w-9 h-9 rounded-xl border flex items-center justify-center ${color}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-[10px] font-bold text-amber-800 bg-amber-50 px-2 py-0.5 rounded-full">
                    To Be Appointed
                  </span>
                </div>
                <div className="font-extrabold text-[#0B2241] text-sm">{en}</div>
                <div className="text-[11px] font-semibold text-slate-500">{hi}</div>
                <p className="text-xs text-slate-600 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 8. INTERNAL DEMOCRACY & APPOINTMENT STATUS */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-4 shadow-xs">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <h2 className="text-xl font-extrabold text-[#0B2241] flex items-center gap-2">
                <Shield className="w-5 h-5 text-[#138808]" />
                <span>Democratic Leadership &amp; Governance</span>
              </h2>
              <Link href="/constitution" className="text-xs font-bold text-[#C8102E] hover:underline inline-flex items-center gap-1">
                <BookOpen className="w-3.5 h-3.5" />
                <span>Read the Party Constitution</span>
              </Link>
            </div>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
              <li><strong>Internal Organisational Elections:</strong> Internal elections for organisational posts every five years.</li>
              <li><strong>National Election Committee:</strong> Oversees internal organisational elections.</li>
              <li><strong>Candidate Selection Committees:</strong> Established at national and state levels.</li>
              <li><strong>Constitutional Amendments:</strong> National Council may amend the Constitution by a two-thirds majority.</li>
            </ul>
          </div>

          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-4 shadow-xs">
            <h2 className="text-xl font-extrabold text-[#0B2241]">Leadership Appointment Status</h2>
            <div className="grid grid-cols-2 gap-2.5 text-xs font-bold">
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800">Officially Appointed</div>
              <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-800">To Be Appointed</div>
              <div className="p-3 rounded-xl bg-blue-50 border border-blue-200 text-blue-800">Profile Under Preparation</div>
              <div className="p-3 rounded-xl bg-slate-100 border border-slate-200 text-slate-700">Official Information Awaited</div>
            </div>
          </div>
        </section>

        {/* 9. SEARCHABLE LEADERSHIP DIRECTORY */}
        <section id="directory" className="scroll-mt-24 space-y-5">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#FF6B00]">
              Verified Directory
            </span>
            <h2 className="text-2xl font-extrabold text-[#0B2241] mt-1">
              Leadership Search &amp; Filter Directory
            </h2>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-4 grid grid-cols-1 md:grid-cols-3 gap-3 shadow-xs">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by name, designation, state, district..."
                className="w-full pl-9 pr-3 py-2.5 border border-slate-300 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#FF6B00]"
              />
            </div>

            <select
              value={levelFilter}
              onChange={(e) => setLevelFilter(e.target.value)}
              aria-label="Filter by Leadership Level"
              className="px-3 py-2.5 border border-slate-300 rounded-xl text-xs sm:text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#FF6B00]"
            >
              <option value="all">All Leadership Levels</option>
              <option value="national">National</option>
              <option value="zonal">Zonal</option>
              <option value="state">State</option>
              <option value="divisional">Divisional</option>
              <option value="district">District</option>
              <option value="morcha">Party Wings</option>
              <option value="cell">Specialised Cells</option>
            </select>

            <select
              value={stateFilter}
              onChange={(e) => setStateFilter(e.target.value)}
              aria-label="Filter by State or UT"
              className="px-3 py-2.5 border border-slate-300 rounded-xl text-xs sm:text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#FF6B00]"
            >
              <option value="all">All States / UTs</option>
              {states.map((s) => (
                <option key={s.slug} value={s.name_en}>
                  {s.name_en}
                </option>
              ))}
            </select>
          </div>

          {filteredLeaders.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredLeaders.map((l) => (
                <Link
                  key={l.id}
                  href={`/leadership/${l.id}`}
                  className="bg-white border border-slate-200 rounded-2xl p-4 flex items-center gap-4 shadow-xs hover:shadow-md transition-all"
                >
                  <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-slate-100 shrink-0">
                    <Image
                      src={l.photo_url || "/images/president-portrait.jpg"}
                      alt={l.name_en}
                      fill
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[11px] font-bold uppercase text-[#C8102E]">
                      {l.designation_en}
                    </span>
                    <h3 className="font-extrabold text-[#0B2241] truncate">{l.name_en}</h3>
                    <p className="text-xs text-slate-600 truncate">{l.name_hi}</p>
                    {l.state_name && (
                      <p className="text-xs text-slate-500 mt-0.5 flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-[#FF6B00]" />
                        {l.state_name}
                      </p>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center space-y-2">
              <Building2 className="w-10 h-10 text-slate-300 mx-auto" />
              <div className="font-bold text-[#0B2241]">No verified leadership profile found.</div>
              <p className="text-xs text-slate-500">
                No officially appointed leadership profile is currently available for this filter.
              </p>
            </div>
          )}
        </section>

        {/* 10. FINAL CALL-TO-ACTION */}
        <section className="bg-gradient-to-br from-[#071529] via-[#0B2241] to-[#13315C] text-white rounded-3xl p-7 sm:p-10 shadow-xl space-y-4 relative overflow-hidden">
          <div className="h-1.5 w-full tricolor-accent-line absolute top-0 left-0 right-0" />
          <h2 className="text-2xl sm:text-3xl font-extrabold">
            Building Leadership. Strengthening Organisation. Serving the Nation.
          </h2>
          <p className="text-base font-bold text-amber-300">
            नेतृत्व का निर्माण। संगठन का विस्तार। राष्ट्र की सेवा।
          </p>
          <p className="text-sm text-slate-200 max-w-3xl leading-relaxed">
            Rashtriya Parivartan Party (Akhand Bharat) aims to strengthen its organisational framework through responsible leadership, public participation and a shared commitment to national interest and public welfare.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link href="/organization" className="bg-[#FF6B00] hover:bg-[#e05e00] text-white text-xs sm:text-sm font-bold px-5 py-3 rounded-xl">
              Explore Organisation
            </Link>
            <Link href="/constitution" className="bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs sm:text-sm font-bold px-5 py-3 rounded-xl">
              Read Party Constitution
            </Link>
            <Link href="/contact" className="bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs sm:text-sm font-bold px-5 py-3 rounded-xl">
              Contact the Party
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
