"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Landmark,
  ArrowRight,
  Flag,
  BookOpen,
  BookOpenCheck,
  CheckCircle2,
  Clock,
  Briefcase,
  Compass,
  Target,
  MapPin,
  Users,
  Sparkles,
  Shield,
  HeartHandshake,
  Scale,
  TrendingUp,
  Award,
  Gavel,
  Megaphone,
  Cpu,
  GraduationCap,
  HeartPulse,
  Leaf,
  LineChart,
  ShieldAlert,
} from "lucide-react";
import { useLanguage } from "@/lib/i18n";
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

const SECTIONS = [
  { id: "about-party", num: "01", title: "About the Party" },
  { id: "our-journey", num: "02", title: "Our Journey (2009–2040)" },
  { id: "philosophy", num: "03", title: "Our Philosophy & Pillars" },
  { id: "vision", num: "04", title: "Vision & Mission" },
  { id: "core-values", num: "06", title: "Our Core Values" },
  { id: "objectives", num: "07", title: "Party Objectives" },
  { id: "flag-motto", num: "08", title: "Symbol, Flag & Motto" },
  { id: "constitution", num: "09", title: "Party Constitution" },
  { id: "councils-wings", num: "10–14", title: "Councils & Wings" },
  { id: "cells", num: "15", title: "Specialised Cells" },
  { id: "commitment", num: "16", title: "Our Commitment to India" },
];

const JOURNEY = [
  {
    period: "2009",
    badgeClass: "bg-gradient-to-r from-[#FF6B00] to-amber-500 text-white shadow-orange-200 shadow-md",
    cardTheme: "bg-gradient-to-br from-orange-50/90 via-white to-amber-50/40 border-orange-200/80 hover:border-[#FF6B00]/60",
    dotClass: "bg-[#FF6B00] ring-orange-100",
    title: "The Foundation of a New Political Vision",
    paragraphs: [
      "The party was founded in Kanpur by Shri Anendra Kumar Singh and five friends who believed that India needed a more honest, transparent and accountable political system. Their shared concerns about corruption, irregularities in governance and the difficulties faced by ordinary citizens inspired them to begin working towards an alternative political vision.",
      "The founding idea was simple: politics should serve the nation and its people rather than become a means of personal benefit.",
    ],
  },
  {
    period: "2009",
    badgeClass: "bg-gradient-to-r from-[#C8102E] to-rose-600 text-white shadow-rose-200 shadow-md",
    cardTheme: "bg-gradient-to-br from-rose-50/80 via-white to-red-50/30 border-rose-200/80 hover:border-[#C8102E]/60",
    dotClass: "bg-[#C8102E] ring-rose-100",
    title: "Mission Bhrashtachar Mukt Bharat",
    paragraphs: [
      "In the same year, the founders created a social media page called \"Mission Bhrashtachar Mukt Bharat\" on Orkut. The initiative connected young people from different parts of India who shared concerns about corruption and wanted a more accountable system of governance.",
      "It became an early platform for sharing ideas, discussing public issues and connecting individuals who believed in the possibility of positive political change. This initiative helped establish the early thinking and public-oriented philosophy that later developed into the party's organisational vision.",
    ],
  },
  {
    period: "2009–2025",
    badgeClass: "bg-gradient-to-r from-[#0B2241] to-[#1e40af] text-white shadow-blue-200 shadow-md",
    cardTheme: "bg-gradient-to-br from-slate-50 via-white to-blue-50/40 border-blue-200/70 hover:border-[#0B2241]/50",
    dotClass: "bg-[#0B2241] ring-blue-100",
    title: "Balancing Professional Responsibilities and Public Commitment",
    cities: [
      "Kanpur",
      "Kanpur Dehat",
      "Raebareli",
      "Varanasi",
      "Mainpuri",
      "Agra",
      "Meerut",
      "Lucknow",
      "Muzaffarnagar",
      "Shamli",
      "Amethi",
      "Sultanpur",
      "Pratapgarh",
      "Fatehpur",
      "Jhansi",
      "Lalitpur",
      "Chitrakoot",
      "Kaushambi",
      "Ayodhya",
      "Ambedkar Nagar",
      "Gorakhpur",
      "Delhi NCR",
      "Gurugram",
    ],
    paragraphs: [
      "During the following years, Shri Anendra Kumar Singh ‘Krantikari’ continued balancing professional responsibilities with his commitment to public service and the party's long-term vision.",
      "His professional journey took him across numerous cities and districts—including Kanpur, Kanpur Dehat, Raebareli, Varanasi, Mainpuri, Agra, Meerut, Lucknow, Muzaffarnagar, Shamli, Amethi, Sultanpur, Pratapgarh, Fatehpur, Jhansi, Lalitpur, Chitrakoot, Kaushambi, Ayodhya, Ambedkar Nagar, Gorakhpur, Delhi NCR, Gurugram, and more. Throughout these years, the commitment to the original mission remained alive through conversations, personal connections, organisational thinking and continued efforts.",
      "There were occasions when attempts were made to leave professional employment and dedicate full-time attention to political work. However, different circumstances made those transitions difficult. Despite these challenges, the broader objective of building an organisation rooted in honesty, transparency and national development continued to remain important.",
    ],
  },
  {
    period: "November 2025",
    badgeClass: "bg-gradient-to-r from-[#138808] to-emerald-600 text-white shadow-emerald-200 shadow-md",
    cardTheme: "bg-gradient-to-br from-emerald-50/80 via-white to-green-50/30 border-emerald-200/80 hover:border-[#138808]/60",
    dotClass: "bg-[#138808] ring-emerald-100",
    title: "A Decisive Step Towards Organisational Stability",
    paragraphs: [
      "November 2025 marked an important stage in the party's long-term organisational planning. The leadership recognised the importance of developing a stable professional and economic foundation to support sustained political and public-service activities.",
      "The objective was to ensure that political work could progress independently, responsibly and without unnecessary external pressure. A stable foundation would help the organisation maintain its principles, strengthen its institutional structure and focus on long-term public welfare.",
    ],
  },
  {
    period: "22 January 2027",
    badgeClass: "bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-indigo-200 shadow-md",
    cardTheme: "bg-gradient-to-br from-indigo-50/80 via-white to-violet-50/30 border-indigo-200/80 hover:border-indigo-500/60",
    dotClass: "bg-indigo-600 ring-indigo-100",
    title: "Planned Registration Milestone",
    paragraphs: [
      "The party plans to submit its application for registration as a political party to the Election Commission of India on 22 January 2027.",
      "This proposed milestone represents an important step in the journey towards establishing a formally recognised political organisation and strengthening its institutional presence.",
    ],
  },
  {
    period: "2027–2040",
    badgeClass: "bg-gradient-to-r from-[#FF6B00] via-[#C8102E] to-[#138808] text-white shadow-orange-200 shadow-md animate-gradient-x",
    cardTheme: "bg-gradient-to-br from-amber-50/70 via-white to-emerald-50/40 border-amber-300/80 hover:border-[#FF6B00]",
    dotClass: "bg-[#FF6B00] ring-amber-100",
    title: "The Road Ahead",
    paragraphs: [
      "The party's long-term vision is to establish its political presence beginning in 2027 and contribute to India's nation-building journey through 2040.",
      "Its broader objective is to work towards a clean, transparent, corruption-free and prosperous India where governance is accountable, opportunities are widely available and public welfare remains the priority. The party believes that meaningful national development requires long-term planning, strong institutions, responsible leadership and active participation from citizens.",
    ],
  },
];

const CORE_VALUES = [
  { title: "Honest Politics", desc: "Promoting integrity, ethical conduct and public responsibility in political activities.", bg: "from-orange-50 to-amber-50/60 border-orange-200/80", iconBg: "bg-[#FF6B00] text-white" },
  { title: "Honest Enterprise", desc: "Encouraging transparent business practices, entrepreneurship and economic self-reliance without misuse of political influence.", bg: "from-rose-50 to-red-50/60 border-rose-200/80", iconBg: "bg-[#C8102E] text-white" },
  { title: "Nation Building", desc: "Supporting the unity, integrity, security and overall development of India.", bg: "from-blue-50 to-indigo-50/60 border-blue-200/80", iconBg: "bg-[#0B2241] text-white" },
  { title: "Transparency", desc: "Encouraging openness in organisational decisions, governance and financial responsibilities.", bg: "from-emerald-50 to-green-50/60 border-emerald-200/80", iconBg: "bg-[#138808] text-white" },
  { title: "Accountability", desc: "Ensuring that leadership and organisational responsibilities are exercised with commitment and responsibility.", bg: "from-indigo-50 to-violet-50/60 border-indigo-200/80", iconBg: "bg-indigo-600 text-white" },
  { title: "Public Service", desc: "Keeping citizens' welfare, dignity and interests at the centre of political work.", bg: "from-amber-50 to-yellow-50/60 border-amber-200/80", iconBg: "bg-amber-600 text-white" },
  { title: "Constitutional Respect", desc: "Upholding the Constitution of India, democratic principles and the rule of law.", bg: "from-teal-50 to-cyan-50/60 border-teal-200/80", iconBg: "bg-teal-600 text-white" },
];

const OBJECTIVES = [
  { num: "01", title: "National Unity and Integrity", desc: "Strengthen the unity, sovereignty and integrity of India while promoting a shared sense of national responsibility and democratic participation.", color: "from-[#FF6B00] to-amber-500" },
  { num: "02", title: "Corruption-Free Governance", desc: "Promote transparent, accountable and responsible governance at every level of administration, with a focus on reducing corruption and improving institutional efficiency.", color: "from-[#C8102E] to-rose-500" },
  { num: "03", title: "Employment and Entrepreneurship", desc: "Encourage employment generation, skill development, innovation and entrepreneurship, particularly among young people, to create sustainable economic opportunities.", color: "from-[#0B2241] to-blue-700" },
  { num: "04", title: "Farmers' Welfare and Agricultural Development", desc: "Work towards improving farmers' incomes through fair support systems, better market access, improved opportunities and policies that address agricultural challenges.", color: "from-[#138808] to-emerald-500" },
  { num: "05", title: "Women's Empowerment", desc: "Promote the social, economic and educational empowerment of women while creating opportunities for women to participate in leadership, public life and decision-making.", color: "from-rose-600 to-pink-500" },
  { num: "06", title: "Education and Healthcare for All", desc: "Support access to quality education and affordable, accessible healthcare so that every citizen has opportunities to improve their quality of life.", color: "from-indigo-600 to-violet-500" },
  { num: "07", title: "Youth Participation and Leadership", desc: "Create meaningful opportunities for young people to participate in politics, public administration, community development and national decision-making.", color: "from-amber-500 to-orange-600" },
  { num: "08", title: "Environmental Protection", desc: "Encourage environmental responsibility, conservation of natural resources and sustainable development for present and future generations.", color: "from-emerald-600 to-teal-500" },
  { num: "09", title: "Digital and Technological Development", desc: "Promote the use of technology, digital infrastructure, innovation and modern solutions to improve public services and strengthen India's development.", color: "from-sky-600 to-blue-600" },
  { num: "10", title: "National Security", desc: "Support measures that strengthen national security, protect the country's sovereignty and contribute to a safe and secure environment for citizens.", color: "from-[#0B2241] to-slate-700" },
];

const WINGS_DATA = [
  {
    id: "national-council",
    num: "10",
    tabLabel: "National Council",
    title: "National Council",
    badge: "National Council Members: To Be Appointed",
    href: "/wings/national-council",
    headerBg: "from-[#0B2241] via-[#13315C] to-[#1e3a8a]",
    intro:
      "The National Council is the highest policy-making body of Rashtriya Parivartan Party (Akhand Bharat). It meets at least once every year at a national convention and includes national office bearers, state presidents and heads of national cells, creating a platform for coordination between different levels of the organisation.",
    bullets: [
      "Establishing the party's overall policy direction and organisational priorities.",
      "Reviewing major political, social and national development issues.",
      "Providing guidance to the National Executive.",
      "Strengthening coordination between national and state-level organisational units.",
      "Reviewing the party's progress and future development plans.",
      "Considering important constitutional and organisational matters.",
    ],
  },
  {
    id: "national-executive",
    num: "11",
    tabLabel: "National Executive",
    title: "National Executive",
    badge: "National Executive Members: To Be Appointed",
    href: "/wings/national-executive",
    headerBg: "from-[#0B2241] via-[#1e293b] to-[#312e81]",
    intro:
      "The National Executive is responsible for managing the party's day-to-day organisational affairs and implementing the policies and decisions established by the National Council. It coordinates national-level activities, supports state organisations, and translates party objectives into action.",
    bullets: [
      "Implementing decisions and policies approved by the National Council.",
      "Managing the day-to-day activities of the party.",
      "Coordinating with state-level leadership and organisational units.",
      "Monitoring the progress of organisational programmes.",
      "Supporting the development and expansion of the party.",
      "Maintaining organisational discipline and administrative coordination.",
      "Ensuring that responsibilities are carried out according to the party constitution.",
    ],
  },
  {
    id: "womens-wing",
    num: "12",
    tabLabel: "Women's Wing",
    title: "Women's Wing – Mahila Morcha",
    badge: "National Women's Wing Leadership: To Be Appointed",
    href: "/wings/womens-wing",
    headerBg: "from-[#7f1d1d] via-[#991b1b] to-[#C8102E]",
    intro:
      "The Women's Wing of Rashtriya Parivartan Party (Akhand Bharat) is dedicated to promoting the rights, dignity, safety, empowerment and leadership participation of women across India—creating an environment where women develop leadership skills and contribute to important decisions.",
    bullets: [
      "Promoting women's rights, dignity, safety and equal opportunities.",
      "Encouraging women's participation in political and public life.",
      "Identifying and developing women leaders at booth, village and district levels.",
      "Supporting social and economic empowerment initiatives.",
      "Organising awareness, training and leadership development programmes.",
      "Ensuring that women's perspectives are represented in organisational discussions and decision-making.",
    ],
  },
  {
    id: "youth-wing",
    num: "13",
    tabLabel: "Youth Wing",
    title: "Youth Wing – Yuva Morcha",
    badge: "National Youth Wing Leadership: To Be Appointed",
    href: "/wings/youth-wing",
    headerBg: "from-[#9a3412] via-[#c2410c] to-[#FF6B00]",
    intro:
      "The Youth Wing aims to provide young people with meaningful opportunities to participate in politics, leadership development and nation-building—transforming young citizens into active contributors to India's democratic and developmental journey.",
    bullets: [
      "Encouraging youth participation in politics and democratic activities.",
      "Organising young people in colleges, villages and local communities.",
      "Developing leadership, communication and organisational skills.",
      "Promoting employment awareness, skill development and entrepreneurship.",
      "Encouraging youth participation in policy discussions related to education and employment.",
      "Supporting community initiatives and responsible citizenship.",
      "Creating opportunities for young leaders to contribute to national development.",
    ],
  },
  {
    id: "farmers-wing",
    num: "14",
    tabLabel: "Farmers' Wing",
    title: "Farmers' Wing – Kisan Morcha",
    badge: "National Farmers' Wing Leadership: To Be Appointed",
    href: "/wings/farmers-wing",
    headerBg: "from-[#064e3b] via-[#047857] to-[#138808]",
    intro:
      "The Farmers' Wing is focused on representing farmers' concerns and supporting the economic and social development of India's agricultural community—ensuring farmers' voices remain central to India's economic growth.",
    bullets: [
      "Working towards improved and sustainable farmers' incomes.",
      "Encouraging fair market access and better opportunities for agricultural producers.",
      "Addressing concerns related to agricultural input costs.",
      "Supporting awareness of agricultural schemes and development opportunities.",
      "Encouraging modern agricultural practices and technological development.",
      "Strengthening farmers' participation in policy discussions.",
      "Promoting sustainable agriculture and rural development.",
    ],
  },
];

const CELLS = [
  { name: "Legal Affairs Cell", desc: "Focuses on legal matters, constitutional understanding and legal coordination related to organisational activities.", Icon: Gavel, color: "text-indigo-600 bg-indigo-50 border-indigo-200" },
  { name: "Media and Communication Cell", desc: "Handles public communication, media coordination, press-related activities and the dissemination of organisational information.", Icon: Megaphone, color: "text-[#C8102E] bg-rose-50 border-rose-200" },
  { name: "Information Technology Cell", desc: "Supports digital infrastructure, technology adoption, online platforms and technological development.", Icon: Cpu, color: "text-sky-600 bg-sky-50 border-sky-200" },
  { name: "Education Cell", desc: "Focuses on education-related concerns, learning opportunities, educational development and policy discussions.", Icon: GraduationCap, color: "text-[#FF6B00] bg-orange-50 border-orange-200" },
  { name: "Healthcare Cell", desc: "Addresses public healthcare concerns, accessibility of healthcare services and health-related policy discussions.", Icon: HeartPulse, color: "text-red-600 bg-red-50 border-red-200" },
  { name: "Environment Cell", desc: "Focuses on environmental protection, conservation and sustainable development.", Icon: Leaf, color: "text-[#138808] bg-emerald-50 border-emerald-200" },
  { name: "Economic Policy Cell", desc: "Supports research and discussions on economic development, entrepreneurship, employment and financial growth.", Icon: LineChart, color: "text-amber-600 bg-amber-50 border-amber-200" },
  { name: "National Security Cell", desc: "Focuses on national security-related policy discussions, awareness and organisational research.", Icon: ShieldAlert, color: "text-[#0B2241] bg-slate-100 border-slate-300" },
];

export function AboutClient() {
  const { t } = useLanguage();
  const [activeWing, setActiveWing] = useState(WINGS_DATA[0].id);
  const [activeSection, setActiveSection] = useState(SECTIONS[0].id);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [selectedBand, setSelectedBand] = useState<"saffron" | "white" | "green" | "chakra" | null>(null);
  const currentWing = WINGS_DATA.find((w) => w.id === activeWing) || WINGS_DATA[0];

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

    SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <div className="bg-gradient-to-b from-orange-50/40 via-slate-50 to-emerald-50/30 relative">
      {/* Live Reading Progress Bar */}
      <div className="fixed top-0 left-0 right-0 h-1 z-50 bg-transparent pointer-events-none">
        <div
          className="h-full tricolor-accent-line transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <PageHero
        eyebrow={t("About the Party | दल का परिचय", "दल का परिचय | About the Party")}
        title="राष्ट्रीय परिवर्तन पार्टी (अखंड भारत)"
        subtitle="Rashtriya Parivartan Party (Akhand Bharat) — Founded in 2009 in Kanpur by Shri Anendra Kumar Singh ‘Krantikari’ & five friends. Guided by 'राष्ट्र प्रथम, जनहित सर्वोपरि' (Nation First, Public Welfare Above All)."
        breadcrumb={t("About Party", "दल परिचय")}
        accentColor="saffron"
        rightSlot={
          <div className="flex items-center gap-3.5 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 shadow-xl hover:bg-white/15 transition-all">
            <div className="relative w-16 h-16 rounded-full bg-white p-1 shrink-0 ring-4 ring-[#FF6B00]/40 animate-float-slow">
              <Image
                src="/images/party-logo.png"
                alt="Official Red Rose Emblem"
                fill
                className="object-contain p-1"
              />
            </div>
            <div className="text-xs space-y-0.5">
              <div className="font-extrabold text-amber-300">राष्ट्र प्रथम, जनहित सर्वोपरि</div>
              <div className="text-white font-bold">Founded: 2009, Kanpur</div>
              <div className="text-slate-300">HQ: Lucknow • Central Office: Noida</div>
            </div>
          </div>
        }
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Sticky Navigator with Active Scroll-Spy */}
        <aside className="lg:col-span-3 lg:sticky lg:top-24 space-y-4">
          <div className="bg-white/95 backdrop-blur-xs border border-slate-200/90 rounded-2xl overflow-hidden shadow-md">
            <div className="h-1.5 w-full tricolor-accent-line" />
            <div className="p-4">
              <div className="flex items-center justify-between px-2 pb-2.5 border-b border-slate-100">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0B2241]">
                  Party Dossier
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-orange-100 text-[#FF6B00]">
                  {scrollProgress}%
                </span>
              </div>
              <nav className="mt-2.5 flex lg:flex-col gap-1 overflow-x-auto pb-1">
                {SECTIONS.map((s) => {
                  const isActive = activeSection === s.id;
                  return (
                    <a
                      key={s.id}
                      href={`#${s.id}`}
                      onClick={() => setActiveSection(s.id)}
                      className={`shrink-0 flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold transition-all duration-200 ${
                        isActive
                          ? "bg-gradient-to-r from-[#FF6B00] to-[#C8102E] text-white shadow-sm translate-x-0.5"
                          : "text-slate-700 hover:bg-orange-50 hover:text-[#C8102E] hover:translate-x-0.5"
                      }`}
                    >
                      <span
                        className={`text-[10px] font-black w-7 ${
                          isActive ? "text-amber-200" : "text-[#FF6B00]"
                        }`}
                      >
                        {s.num}
                      </span>
                      <span className="truncate">{s.title}</span>
                    </a>
                  );
                })}
              </nav>
            </div>
          </div>

          <div className="hidden lg:block bg-gradient-to-br from-[#071529] via-[#0B2241] to-[#13315C] text-white rounded-2xl p-5 space-y-3 shadow-xl border border-white/15 relative overflow-hidden group">
            <div className="absolute -right-8 -top-8 w-28 h-28 rounded-full bg-[#FF6B00]/20 blur-2xl group-hover:bg-[#FF6B00]/30 transition-all" />
            <div className="flex items-center gap-3 relative z-10">
              <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-[#FF6B00] ring-2 ring-amber-400/30 shrink-0 group-hover:scale-105 transition-transform">
                <Image
                  src="/images/president-portrait.jpg"
                  alt="Shri Anendra Kumar Singh"
                  fill
                  className="object-cover object-top"
                />
              </div>
              <div>
                <div className="text-xs font-extrabold">Shri Anendra Kumar Singh &lsquo;Krantikari&rsquo;</div>
                <div className="text-[11px] text-amber-300 font-semibold">Founder &amp; National President</div>
              </div>
            </div>
            <p className="text-[11px] text-slate-300 leading-relaxed relative z-10">
              Leading the movement since 2009 from Kanpur to national organisational building.
            </p>
            <Link
              href="/leadership"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#FF6B00] hover:text-amber-300 transition-colors relative z-10"
            >
              <span>View Leadership Profile</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </aside>

        {/* Main Content */}
        <div className="lg:col-span-9 space-y-10">
          {/* 1. About the Party (Featured Split Showcase) */}
          <Reveal>
            <section
              id="about-party"
              className="scroll-mt-24 bg-white border border-orange-200/70 rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 grid grid-cols-1 md:grid-cols-12 relative"
            >
              <div className="h-1.5 w-full tricolor-accent-line md:col-span-12" />
              <div className="md:col-span-4 bg-gradient-to-br from-[#FFF4EB] via-amber-50 to-orange-100/50 p-6 flex flex-col items-center justify-center text-center border-b md:border-b-0 md:border-r border-orange-200/60 space-y-4 relative overflow-hidden">
                <div className="absolute -top-10 -left-10 w-32 h-32 rounded-full bg-[#FF6B00]/10 blur-2xl" />
                <div className="relative w-32 h-32 rounded-full bg-white p-2 shadow-xl ring-4 ring-[#FF6B00]/25 animate-float-slow">
                  <Image
                    src="/images/party-logo.png"
                    alt="Official Red Rose Emblem"
                    fill
                    className="object-contain p-2"
                  />
                </div>
                <div className="space-y-1 relative z-10">
                  <span className="inline-block px-3.5 py-1 rounded-full bg-gradient-to-r from-[#C8102E] to-[#FF6B00] text-white text-[10px] font-extrabold uppercase tracking-wider shadow-sm">
                    Est. 2009 • Kanpur
                  </span>
                  <div className="text-sm font-extrabold text-[#0B2241] pt-1">
                    राष्ट्रीय परिवर्तन पार्टी (अखंड भारत)
                  </div>
                  <div className="text-[11px] text-slate-600 font-semibold">
                    Short Name: रापपा (अखंड भारत)
                  </div>
                </div>
                <div className="w-full pt-3 border-t border-orange-200/70 text-[11px] text-slate-700 space-y-1 relative z-10">
                  <div><strong>HQ:</strong> Lucknow, UP</div>
                  <div><strong>Central Office:</strong> Noida, UP</div>
                </div>
              </div>

              <div className="md:col-span-8 p-6 sm:p-8 space-y-4">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-50 border border-orange-200 text-xs font-extrabold uppercase tracking-wider text-[#FF6B00]">
                  <Landmark className="w-3.5 h-3.5" />
                  <span>01. About the Party</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2241] leading-tight">
                  A People-Centred Alternative Founded on Integrity
                </h2>
                <div className="space-y-3 text-sm text-slate-700 leading-relaxed">
                  <p>
                    Rashtriya Parivartan Party (Akhand Bharat) is a political organisation founded in 2009 in Kanpur, Uttar Pradesh, by Shri Anendra Kumar Singh and five friends who shared a common vision of building a better, more accountable and people-centred India.
                  </p>
                  <p>
                    The foundation of the party was built on the belief that meaningful political change requires patience, honesty, dedication and consistent effort. At a time when the founders were witnessing growing concerns about corruption, administrative irregularities and the difficulties faced by ordinary citizens, they recognised the need for a political alternative that would prioritise national interest, public welfare, transparency and accountability.
                  </p>
                  <p>
                    Rather than pursuing quick political gains, the founders decided to establish the organisation gradually while continuing their professional responsibilities—building on clear principles, responsible leadership, public participation and long-term commitment.
                  </p>
                  <p className="p-4 rounded-2xl bg-gradient-to-r from-orange-50 via-amber-50/50 to-white border-l-4 border-[#FF6B00] font-semibold text-[#0B2241] text-xs sm:text-sm shadow-xs">
                    Rashtriya Parivartan Party (Akhand Bharat) envisions an India where governance is transparent, institutions are accountable, opportunities are accessible to all and every citizen can participate in the country&apos;s development.
                  </p>
                </div>
              </div>
            </section>
          </Reveal>

          {/* 2. Our Journey – Colourful Interactive Timeline */}
          <Reveal delay={80}>
            <section
              id="our-journey"
              className="scroll-mt-24 bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-md space-y-6 relative overflow-hidden"
            >
              <div className="absolute -right-16 -top-16 w-48 h-48 rounded-full bg-orange-100/50 blur-3xl pointer-events-none" />
              <div className="relative z-10">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-xs font-extrabold uppercase tracking-wider text-[#C8102E]">
                  <Clock className="w-3.5 h-3.5" />
                  <span>02. Our Journey</span>
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2241] mt-2">
                  From an Idea to a National Vision (2009–2040)
                </h2>
                <p className="text-sm text-slate-600 mt-1">
                  Years of commitment, personal dedication, and determination to establish a political organisation based on integrity and public service.
                </p>
              </div>

              <div className="relative pl-7 sm:pl-10 space-y-5">
                {/* Gradient vertical timeline spine */}
                <div className="absolute left-2 sm:left-3 top-2 bottom-2 w-1 rounded-full bg-gradient-to-b from-[#FF6B00] via-[#C8102E] via-[#0B2241] to-[#138808]" />

                {JOURNEY.map((item, idx) => (
                  <div
                    key={idx}
                    className={`relative border rounded-2xl p-5 shadow-xs hover:shadow-lg hover:-translate-y-1 transition-all duration-300 space-y-2.5 group ${item.cardTheme}`}
                  >
                    <span
                      className={`absolute -left-[27px] sm:-left-[37px] top-6 w-4 h-4 rounded-full ring-4 shadow-md group-hover:scale-125 transition-transform ${item.dotClass}`}
                    />
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className={`px-3.5 py-1 rounded-full text-[11px] font-extrabold ${item.badgeClass}`}>
                        {item.period}
                      </span>
                      <h3 className="text-base sm:text-lg font-extrabold text-[#0B2241]">{item.title}</h3>
                    </div>
                    <div className="space-y-2 text-xs sm:text-sm text-slate-700 leading-relaxed">
                      {item.paragraphs.map((p, pIdx) => (
                        <p key={pIdx}>{p}</p>
                      ))}
                    </div>
                    {item.cities && (
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {item.cities.map((c) => (
                          <span
                            key={c}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white border border-blue-200 text-[11px] font-bold text-[#0B2241] shadow-2xs hover:bg-[#0B2241] hover:text-white transition-colors"
                          >
                            <MapPin className="w-3 h-3 text-[#FF6B00]" />
                            {c}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </section>
          </Reveal>

          {/* 3. Our Philosophy – High-Contrast Dark Navy Showcase */}
          <Reveal delay={80}>
            <section
              id="philosophy"
              className="scroll-mt-24 bg-gradient-to-br from-[#061224] via-[#0B2241] to-[#13315C] text-white rounded-3xl p-6 sm:p-10 shadow-2xl space-y-6 relative overflow-hidden"
            >
              <div className="h-1.5 w-full tricolor-accent-line absolute top-0 left-0 right-0" />
              <div className="absolute -left-20 top-1/3 w-64 h-64 rounded-full bg-[#FF6B00]/15 blur-3xl pointer-events-none" />
              <div className="absolute -right-20 bottom-0 w-64 h-64 rounded-full bg-[#138808]/15 blur-3xl pointer-events-none" />

              <div className="relative z-10">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-extrabold uppercase tracking-wider text-amber-300">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>03. Our Philosophy</span>
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold mt-2">
                  The Four Pillars &amp; Ethical Governance
                </h2>
                <p className="text-sm text-slate-300 mt-1 max-w-2xl">
                  Four fundamental pillars that guide our political thinking, organisational direction, and public-service objectives.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 relative z-10">
                {[
                  { num: "01", title: "Rashtra Hit – National Interest First", desc: "The nation and its long-term interests must remain central to every important decision. National unity, integrity, security and development should guide public policies and institutional responsibilities.", accent: "border-t-[#FF6B00] hover:border-[#FF6B00]/70", iconBg: "bg-[#FF6B00]", Icon: Shield },
                  { num: "02", title: "Jan Hit – Public Welfare Above All", desc: "The purpose of governance should be to improve the everyday lives of citizens. Public welfare, access to essential services, employment opportunities and responsive administration should remain important priorities.", accent: "border-t-[#C8102E] hover:border-[#C8102E]/70", iconBg: "bg-[#C8102E]", Icon: HeartHandshake },
                  { num: "03", title: "Samajik Nyay – Social Justice and Equal Dignity", desc: "Every citizen deserves dignity, fairness, equal opportunity and respect. The party believes in promoting an inclusive society where people can participate in social, economic and democratic development without discrimination.", accent: "border-t-[#138808] hover:border-[#138808]/70", iconBg: "bg-[#138808]", Icon: Scale },
                  { num: "04", title: "Samriddh Bharat – A Prosperous India", desc: "National prosperity should extend across regions and communities. Economic development, entrepreneurship, agriculture, education, technological advancement and employment should contribute to a stronger and more self-reliant India.", accent: "border-t-sky-400 hover:border-sky-400/70", iconBg: "bg-sky-500", Icon: TrendingUp },
                ].map(({ num, title, desc, accent, iconBg, Icon }) => (
                  <div
                    key={num}
                    className={`bg-white/10 hover:bg-white/15 backdrop-blur-md border border-white/15 border-t-4 ${accent} rounded-2xl p-5 space-y-3 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl group`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-black text-amber-300 tracking-wider">PILLAR {num}</span>
                      <div className={`w-9 h-9 rounded-xl ${iconBg} text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform`}>
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>
                    <h3 className="font-extrabold text-white text-base">{title}</h3>
                    <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">{desc}</p>
                  </div>
                ))}
              </div>

              <div className="bg-gradient-to-r from-amber-500/15 via-white/10 to-orange-500/15 border border-amber-400/35 rounded-2xl p-5 space-y-2 relative z-10">
                <h3 className="font-extrabold text-amber-300 flex items-center gap-2 text-base">
                  <Briefcase className="w-4 h-4" />
                  <span>Honest Politics and Honest Enterprise</span>
                </h3>
                <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                  The party also believes that honest politics and honest enterprise can progress together. Business and entrepreneurship can contribute to economic development, while politics must remain committed to public welfare. Political influence should never be misused for personal financial benefit or private business interests.
                </p>
              </div>
            </section>
          </Reveal>

          {/* 4 & 5. Vision & Mission */}
          <Reveal delay={80}>
            <section id="vision" className="scroll-mt-24 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-gradient-to-br from-orange-50 via-amber-50/40 to-white border border-orange-200 border-t-4 border-t-[#FF6B00] rounded-3xl p-6 sm:p-7 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 space-y-3 relative overflow-hidden group">
                <Compass className="w-28 h-28 text-[#FF6B00]/10 absolute -right-4 -bottom-4 group-hover:rotate-45 transition-transform duration-700" />
                <div className="flex items-center justify-between relative z-10">
                  <span className="px-3 py-1 rounded-full bg-orange-100 text-xs font-extrabold uppercase tracking-wider text-[#FF6B00]">
                    04. Our Vision
                  </span>
                  <div className="w-10 h-10 rounded-xl bg-[#FF6B00] text-white flex items-center justify-center shadow-md">
                    <Compass className="w-5 h-5" />
                  </div>
                </div>
                <h2 className="text-xl font-extrabold text-[#0B2241] relative z-10">
                  A Clean, Transparent, Corruption-Free and People-Centred India
                </h2>
                <div className="space-y-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed relative z-10">
                  <p>Rashtriya Parivartan Party (Akhand Bharat) envisions an India developed by 2035, where every citizen enjoys dignity, equal opportunities and access to meaningful employment.</p>
                  <p>The vision is to contribute towards a country where public institutions function transparently, governance remains accountable and development reaches every section of society.</p>
                  <p>The party aims to support a national environment where young people can build careers, farmers can receive fair economic opportunities, women can participate in leadership and entrepreneurship, and every citizen can contribute to national progress.</p>
                </div>
              </div>

              <div id="mission" className="bg-gradient-to-br from-emerald-50 via-green-50/40 to-white border border-emerald-200 border-t-4 border-t-[#138808] rounded-3xl p-6 sm:p-7 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 space-y-3 relative overflow-hidden group">
                <Target className="w-28 h-28 text-[#138808]/10 absolute -right-4 -bottom-4 group-hover:scale-110 transition-transform duration-700" />
                <div className="flex items-center justify-between relative z-10">
                  <span className="px-3 py-1 rounded-full bg-emerald-100 text-xs font-extrabold uppercase tracking-wider text-[#138808]">
                    05. Our Mission
                  </span>
                  <div className="w-10 h-10 rounded-xl bg-[#138808] text-white flex items-center justify-center shadow-md">
                    <Target className="w-5 h-5" />
                  </div>
                </div>
                <h2 className="text-xl font-extrabold text-[#0B2241] relative z-10">
                  Honest, Self-Reliant, Prosperous &amp; Secure India
                </h2>
                <div className="space-y-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed relative z-10">
                  <p>Our mission is to build an honest, self-reliant, prosperous and secure India that earns respect across the world.</p>
                  <p>The party aims to promote a political culture where good governance produces visible improvements in the everyday lives of citizens.</p>
                  <p>Through transparent administration, responsible leadership, economic opportunities, public participation and accountable institutions, the organisation seeks to contribute to India&apos;s long-term development and create opportunities for future generations.</p>
                </div>
              </div>
            </section>
          </Reveal>

          {/* 6. Our Core Values */}
          <Reveal delay={80}>
            <section id="core-values" className="scroll-mt-24 bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-md space-y-5">
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-xs font-extrabold uppercase tracking-wider text-[#C8102E]">
                  <Award className="w-3.5 h-3.5" />
                  <span>06. Our Core Values</span>
                </span>
                <h2 className="text-2xl font-extrabold text-[#0B2241] mt-2">Seven Guiding Values</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {CORE_VALUES.map((v) => (
                  <div
                    key={v.title}
                    className={`bg-gradient-to-br ${v.bg} border rounded-2xl p-4 space-y-2 hover:-translate-y-1 hover:shadow-md transition-all duration-300 group`}
                  >
                    <div className="flex items-center gap-2.5 font-extrabold text-[#0B2241] text-sm">
                      <span className={`w-7 h-7 rounded-lg ${v.iconBg} flex items-center justify-center shrink-0 shadow-xs group-hover:scale-110 transition-transform`}>
                        <CheckCircle2 className="w-4 h-4" />
                      </span>
                      <span>{v.title}</span>
                    </div>
                    <p className="text-xs text-slate-700 leading-relaxed">{v.desc}</p>
                  </div>
                ))}
              </div>
            </section>
          </Reveal>

          {/* 7. Party Objectives */}
          <Reveal delay={80}>
            <section id="objectives" className="scroll-mt-24 bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-md space-y-5">
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-50 border border-orange-200 text-xs font-extrabold uppercase tracking-wider text-[#FF6B00]">
                  07. Party Objectives
                </span>
                <h2 className="text-2xl font-extrabold text-[#0B2241] mt-2">Ten National Objectives</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {OBJECTIVES.map((obj) => (
                  <div
                    key={obj.num}
                    className="flex items-start gap-3.5 p-4 rounded-2xl bg-gradient-to-br from-slate-50 to-white hover:from-orange-50/40 hover:to-white border border-slate-200 hover:border-orange-300 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 group"
                  >
                    <span className={`w-10 h-10 rounded-xl bg-gradient-to-br ${obj.color} text-white text-xs font-black flex items-center justify-center shrink-0 shadow-md group-hover:scale-110 transition-transform`}>
                      {obj.num}
                    </span>
                    <div>
                      <h3 className="font-extrabold text-[#0B2241] text-sm group-hover:text-[#C8102E] transition-colors">{obj.title}</h3>
                      <p className="text-xs text-slate-600 mt-1 leading-relaxed">{obj.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </Reveal>

          {/* 8. Party Symbol, Flag and Motto */}
          <Reveal delay={80}>
            <section id="flag-motto" className="scroll-mt-24 bg-gradient-to-br from-white via-orange-50/30 to-emerald-50/30 border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-md space-y-6">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-xs font-extrabold uppercase tracking-wider text-[#C8102E]">
                  <Flag className="w-3.5 h-3.5" />
                  <span>08. Party Symbol, Flag and Motto</span>
                </span>
                <span className="text-[11px] font-semibold text-slate-500">Click or hover a flag band to highlight</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
                <div className="md:col-span-5 space-y-4">
                  <div className="rounded-2xl overflow-hidden border-2 border-slate-300 shadow-2xl transform hover:scale-[1.02] transition-transform duration-300">
                    <button
                      type="button"
                      onClick={() => setSelectedBand("saffron")}
                      onMouseEnter={() => setSelectedBand("saffron")}
                      className="w-full h-14 bg-gradient-to-r from-[#FF6B00] via-orange-500 to-[#FF6B00] block cursor-pointer hover:brightness-110 transition-all"
                      title="Top Band – Saffron"
                    />
                    <button
                      type="button"
                      onClick={() => setSelectedBand("white")}
                      onMouseEnter={() => setSelectedBand("white")}
                      className="w-full h-16 bg-white flex items-center justify-center cursor-pointer"
                      title="Middle Band – White & Parivartan Chakra"
                    >
                      <svg
                        viewBox="0 0 64 64"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedBand("chakra");
                        }}
                        onMouseEnter={() => setSelectedBand("chakra")}
                        className="w-12 h-12 text-[#1D4ED8] animate-spin-slow hover:scale-110 transition-transform"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                      >
                        <circle cx="32" cy="32" r="24" />
                        <circle cx="32" cy="32" r="5" fill="currentColor" />
                        <line x1="32" y1="8" x2="32" y2="56" />
                        <line x1="8" y1="32" x2="56" y2="32" />
                        <line x1="15" y1="15" x2="49" y2="49" />
                        <line x1="49" y1="15" x2="15" y2="49" />
                      </svg>
                    </button>
                    <button
                      type="button"
                      onClick={() => setSelectedBand("green")}
                      onMouseEnter={() => setSelectedBand("green")}
                      className="w-full h-14 bg-gradient-to-r from-[#138808] via-emerald-600 to-[#138808] block cursor-pointer hover:brightness-110 transition-all"
                      title="Bottom Band – Green"
                    />
                  </div>
                  <div className="bg-white border border-orange-200/80 rounded-2xl p-4 flex items-center gap-3 shadow-xs">
                    <div className="relative w-12 h-12 rounded-full bg-white p-1 border border-orange-200 shrink-0 animate-float-slow">
                      <Image src="/images/party-logo.png" alt="Red Rose Emblem" fill className="object-contain p-0.5" />
                    </div>
                    <div className="text-xs">
                      <div className="font-extrabold text-[#0B2241]">Official Red Rose Emblem</div>
                      <div className="text-slate-500">Rashtriya Parivartan Party (Akhand Bharat)</div>
                    </div>
                  </div>
                </div>

                <div className="md:col-span-7 space-y-3 text-xs sm:text-sm text-slate-700">
                  <h2 className="text-2xl font-extrabold text-[#0B2241]">Flag Structure &amp; Official Motto</h2>
                  <ul className="space-y-2">
                    <li className={`p-2.5 rounded-xl transition-all ${selectedBand === "saffron" ? "bg-orange-100/80 border border-orange-300 translate-x-1" : "bg-white/70 border border-transparent"}`}>
                      <strong className="text-[#FF6B00]">Top Band – Saffron:</strong> Represents courage, dedication and commitment.
                    </li>
                    <li className={`p-2.5 rounded-xl transition-all ${selectedBand === "white" ? "bg-slate-100 border border-slate-300 translate-x-1" : "bg-white/70 border border-transparent"}`}>
                      <strong className="text-[#0B2241]">Middle Band – White:</strong> Represents peace, truth and transparency.
                    </li>
                    <li className={`p-2.5 rounded-xl transition-all ${selectedBand === "green" ? "bg-emerald-100/80 border border-emerald-300 translate-x-1" : "bg-white/70 border border-transparent"}`}>
                      <strong className="text-[#138808]">Bottom Band – Green:</strong> Represents growth, prosperity and progress.
                    </li>
                    <li className={`p-2.5 rounded-xl transition-all ${selectedBand === "chakra" ? "bg-blue-100/80 border border-blue-300 translate-x-1" : "bg-white/70 border border-transparent"}`}>
                      <strong className="text-[#1D4ED8]">Centre – Blue Parivartan Chakra:</strong> Represents change, movement, progress and the continuous development of the nation.
                    </li>
                  </ul>
                  <div className="bg-gradient-to-r from-[#0B2241] via-[#13315C] to-[#0B2241] text-white rounded-2xl p-5 space-y-1 mt-3 shadow-lg border-l-4 border-[#FF6B00]">
                    <div className="text-[10px] uppercase tracking-widest text-amber-300 font-bold">Official Party Motto</div>
                    <div className="text-xl font-extrabold">&ldquo;राष्ट्र प्रथम, जनहित सर्वोपरि&rdquo;</div>
                    <div className="text-xs text-slate-200 italic">Nation First, Public Welfare Above All.</div>
                  </div>
                </div>
              </div>

              {/* Rationale Behind the Red Rose Party Symbol */}
              <div className="bg-gradient-to-br from-rose-50 via-white to-orange-50/50 border border-rose-200 rounded-2xl p-5 sm:p-6 space-y-4">
                <div>
                  <span className="inline-block px-3 py-0.5 rounded-full bg-[#C8102E] text-white text-[10px] font-extrabold uppercase tracking-wider">
                    गुलाब का पार्टी सिंबल बनाने के पीछे तर्क • Why the Red Rose Symbol
                  </span>
                  <h3 className="text-lg font-extrabold text-[#0B2241] mt-2">
                    A Symbol of Simplicity, Farmer Prosperity &amp; Self-Reliance
                  </h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-700 leading-relaxed">
                  <div className="bg-white border border-rose-100 rounded-xl p-4 space-y-1">
                    <div className="font-extrabold text-[#0B2241]">300m Highway Farming &amp; Rose Exports</div>
                    <p>Along newly built highways, no construction will be allowed within 300 metres on either side—farmers will cultivate those lands, and roses will be planted on central highway dividers for export.</p>
                    <p className="text-slate-500">नए हाईवे के दोनों ओर 300 मीटर तक कोई निर्माण कार्य नहीं होगा—किसान केवल खेती करेंगे एवं बीच के डिवाइडर पर गुलाब लगाकर निर्यात करेंगे।</p>
                  </div>
                  <div className="bg-white border border-rose-100 rounded-xl p-4 space-y-1">
                    <div className="font-extrabold text-[#0B2241]">Rose in Every Home &amp; No Garlands</div>
                    <p>All active workers will plant a rose in a pot or lawn at home. No leader will be garlanded or showered with petals—supporters will greet leaders by bringing a single rose grown at home.</p>
                    <p className="text-slate-500">सभी कार्यकर्ता घर में गमले या लॉन में गुलाब लगाएँगे। किसी भी नेता को माला या फूलों की वर्षा नहीं होगी—केवल अपने घर से एक गुलाब लाकर भेंट करेंगे।</p>
                  </div>
                </div>
                <p className="p-3.5 rounded-xl bg-white border-l-4 border-[#C8102E] text-xs font-bold text-[#0B2241]">
                  &ldquo;गुलाब लगाना आपका दायित्व, गुलाब भेंट करना आपका संस्कार और गुलाब के फूल को हर घर में लगवाना आपका कर्तव्य होना चाहिए।&rdquo;
                  <span className="block font-medium text-slate-600 mt-1">
                    Planting a rose is your responsibility, gifting a rose is your culture, and getting a rose planted in every home should be your duty.
                  </span>
                </p>
              </div>

              {/* Key Public & Governance Pledges */}
              <div className="bg-gradient-to-br from-[#071529] via-[#0B2241] to-[#13315C] text-white rounded-2xl p-5 sm:p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-lg font-extrabold text-amber-300">
                    Key Governance &amp; Public Welfare Pledges • प्रमुख जन-संकल्प
                  </h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs leading-relaxed">
                  <div className="bg-white/10 border border-white/15 rounded-xl p-4 space-y-1.5">
                    <div className="font-extrabold text-[#FF6B00]">60-Day Anti-Corruption Ultimatum</div>
                    <p className="text-slate-200">
                      Corrupt officials will have 60 days after the party comes to power to deposit illegal wealth into the National Treasury (spent solely on Education &amp; Healthcare). Non-compliance triggers a National Anti-Corruption Investigation Agency probe, job dismissal, asset confiscation, and life imprisonment in Tihar Jail.
                    </p>
                  </div>
                  <div className="bg-white/10 border border-white/15 rounded-xl p-4 space-y-1.5">
                    <div className="font-extrabold text-amber-300">Waiver of Unfair Challans</div>
                    <p className="text-slate-200">
                      All wrongly issued challans will be completely waived, and strict punitive action will be taken against officials responsible for issuing unfair challans.
                    </p>
                    <p className="text-slate-300 text-[11px]">ग़लत चालान पूरे माफ़ होंगे और ग़लत चालान काटने वालों पर दंडात्मक कार्यवाही होगी।</p>
                  </div>
                  <div className="bg-white/10 border border-white/15 rounded-xl p-4 space-y-1.5">
                    <div className="font-extrabold text-emerald-300">₹10,000/Month Kisan Samman Nidhi</div>
                    <p className="text-slate-200">
                      Farmers who actively cultivate their fields, reside in villages, and own at least one cow will receive ₹10,000 per month under the National Kisan Samman Nidhi.
                    </p>
                    <p className="text-slate-300 text-[11px]">गाँव में रहकर खेती करने वाले एवं कम से कम एक गाय रखने वाले किसानों को ₹10,000 मासिक सम्मान निधि।</p>
                  </div>
                </div>
              </div>
            </section>
          </Reveal>

          {/* 9. Party Constitution */}
          <Reveal delay={80}>
            <section id="constitution" className="scroll-mt-24 bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-md space-y-5">
              <div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-extrabold uppercase tracking-wider text-[#138808]">
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>09. Party Constitution</span>
                </span>
                <h2 className="text-2xl font-extrabold text-[#0B2241] mt-2">Constitutional Framework &amp; Key Provisions</h2>
                <p className="text-sm text-slate-700 mt-2 leading-relaxed">
                  Based on respect for the Constitution of India and the principles of democracy, socialism, secularism, republicanism, national unity and integrity.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
                {[
                  { title: "Organisational Structure", desc: "Defines the structure, responsibilities and functioning of different organisational bodies and office bearers.", border: "border-l-[#FF6B00]" },
                  { title: "Membership Rules", desc: "Establishes eligibility, membership procedures, responsibilities and the membership oath.", border: "border-l-[#C8102E]" },
                  { title: "Internal Democratic Elections", desc: "Provides for internal elections for all organisational posts every five years.", border: "border-l-[#0B2241]" },
                  { title: "National Election Committee", desc: "Provides for a National Election Committee responsible for overseeing internal organisational elections.", border: "border-l-[#138808]" },
                  { title: "Candidate Selection", desc: "Establishes Candidate Selection Committees at national and state levels to oversee candidate selection processes.", border: "border-l-indigo-600" },
                  { title: "Financial Management", desc: "Provides rules relating to the party's bank account, financial responsibilities, accounting and audit procedures.", border: "border-l-amber-500" },
                  { title: "Discipline and Accountability", desc: "Establishes disciplinary rules and organisational responsibilities for maintaining proper conduct and institutional integrity.", border: "border-l-rose-600" },
                  { title: "Constitutional Amendments", desc: "The National Council may amend the party constitution through a two-thirds majority.", border: "border-l-teal-600" },
                  { title: "Dissolution", desc: "The party may be dissolved only through a 75% majority of the National Council, as provided under its Constitution.", border: "border-l-slate-700" },
                ].map((c) => (
                  <div
                    key={c.title}
                    className={`p-4 rounded-xl bg-slate-50/90 hover:bg-white border border-slate-200 border-l-4 ${c.border} hover:shadow-md hover:-translate-y-0.5 transition-all space-y-1`}
                  >
                    <div className="font-extrabold text-[#0B2241]">{c.title}</div>
                    <p className="text-slate-600 leading-relaxed">{c.desc}</p>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link href="/constitution/flipbook" className="inline-flex items-center gap-2 bg-gradient-to-r from-[#FF6B00] to-[#C8102E] hover:brightness-110 text-white text-xs sm:text-sm font-bold px-5 py-3 rounded-xl shadow-md hover:shadow-lg transition-all group">
                  <BookOpenCheck className="w-4 h-4" />
                  <span>Open Interactive 3D FlipBook</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link href="/constitution" className="inline-flex items-center gap-2 bg-[#0B2241] hover:bg-[#13315C] text-white text-xs sm:text-sm font-bold px-5 py-3 rounded-xl shadow-sm transition-all">
                  <BookOpen className="w-4 h-4" />
                  <span>Read Full Constitution Page</span>
                </Link>
              </div>
            </section>
          </Reveal>

          {/* 10–14. Interactive Councils & Wings Switcher */}
          <Reveal delay={80}>
            <section id="councils-wings" className="scroll-mt-24 bg-white border border-slate-200 rounded-3xl overflow-hidden shadow-lg">
              <div className={`bg-gradient-to-r ${currentWing.headerBg} text-white p-6 sm:p-8 space-y-4 transition-all duration-500`}>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
                      10–14. Councils &amp; Party Wings
                    </span>
                    <h2 className="text-2xl font-extrabold mt-1">
                      National Bodies &amp; Morchas
                    </h2>
                  </div>
                  <div className="w-11 h-11 rounded-2xl bg-white/15 backdrop-blur-xs flex items-center justify-center">
                    <Users className="w-6 h-6 text-amber-300" />
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {WINGS_DATA.map((w) => (
                    <button
                      key={w.id}
                      type="button"
                      onClick={() => setActiveWing(w.id)}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        activeWing === w.id
                          ? "bg-white text-[#0B2241] shadow-md scale-105"
                          : "bg-white/10 text-slate-100 hover:bg-white/20"
                      }`}
                    >
                      {w.num}. {w.tabLabel}
                    </button>
                  ))}
                </div>
              </div>

              <div key={currentWing.id} className="p-6 sm:p-8 space-y-5 animate-fade-in-up">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#0B2241]">
                    {currentWing.title}
                  </h3>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-[11px] font-bold text-amber-800">
                    <Clock className="w-3.5 h-3.5 text-[#FF6B00] animate-pulse" />
                    {currentWing.badge}
                  </span>
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">{currentWing.intro}</p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-slate-700">
                  {currentWing.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2 bg-slate-50 hover:bg-orange-50/40 p-3 rounded-xl border border-slate-200 transition-colors">
                      <CheckCircle2 className="w-4 h-4 text-[#138808] shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
                <Link href={currentWing.href} className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C8102E] hover:underline group">
                  <span>Open Dedicated {currentWing.title} Page</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </section>
          </Reveal>

          {/* 15. Specialised Cells */}
          <Reveal delay={80}>
            <section id="cells" className="scroll-mt-24 bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-md space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-xs font-extrabold uppercase tracking-wider text-[#C8102E]">
                    15. Specialised Units
                  </span>
                  <h2 className="text-2xl font-extrabold text-[#0B2241] mt-2">Specialised Cells and Departments</h2>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-[11px] font-bold text-amber-800">
                  <Clock className="w-3.5 h-3.5 text-[#FF6B00] animate-pulse" />
                  Department Heads &amp; Coordinators: To Be Appointed
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
                {CELLS.map(({ name, desc, Icon, color }) => (
                  <div
                    key={name}
                    className="flex items-start gap-3 p-4 rounded-2xl bg-slate-50/80 hover:bg-white border border-slate-200 hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 group"
                  >
                    <div className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform ${color}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="font-extrabold text-[#0B2241] text-sm">{name}</div>
                      <p className="text-slate-600 leading-relaxed mt-0.5">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </Reveal>

          {/* 16. Our Commitment to India */}
          <Reveal delay={80}>
            <section
              id="commitment"
              className="scroll-mt-24 bg-gradient-to-br from-[#071529] via-[#0B2241] to-[#13315C] text-white rounded-3xl p-7 sm:p-10 shadow-2xl space-y-5 relative overflow-hidden"
            >
              <div className="h-1.5 w-full tricolor-accent-line absolute top-0 left-0 right-0" />
              <div className="absolute -right-12 -top-12 w-48 h-48 rounded-full bg-[#FF6B00]/20 blur-3xl pointer-events-none" />
              <div className="absolute -left-12 -bottom-12 w-48 h-48 rounded-full bg-[#138808]/20 blur-3xl pointer-events-none" />

              <div className="relative z-10 space-y-4">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-extrabold uppercase tracking-wider text-amber-300">
                  16. Our Commitment to India
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold leading-snug">
                  &ldquo;राष्ट्र प्रथम, जनहित सर्वोपरि&rdquo; — Nation First, Public Welfare Above All
                </h2>
                <p className="text-sm text-slate-200 leading-relaxed max-w-3xl">
                  Rashtriya Parivartan Party (Akhand Bharat) believes that the development of India requires more than political participation. It requires integrity, responsibility, public involvement and a long-term commitment to nation-building. Its philosophy of Rashtra Hit, Jan Hit, Samajik Nyay and Samriddh Bharat reflects a commitment to national unity, social dignity, economic opportunities and inclusive development.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <Link href="/join" className="inline-flex items-center gap-2 bg-gradient-to-r from-[#FF6B00] to-[#C8102E] hover:brightness-110 text-white text-xs sm:text-sm font-bold px-6 py-3 rounded-xl shadow-lg transition-all group">
                    <span>Join the Party</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                  <Link href="/organization" className="bg-white/10 hover:bg-white/20 border border-white/25 text-white text-xs sm:text-sm font-bold px-6 py-3 rounded-xl transition-all">
                    Explore Organization
                  </Link>
                </div>
              </div>
            </section>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
