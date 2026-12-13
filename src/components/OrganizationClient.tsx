"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Search,
  Users,
  Building2,
  ArrowRight,
  ChevronDown,
  CheckCircle2,
  Clock,
  Shield,
  BookOpen,
  Gavel,
  Megaphone,
  Cpu,
  GraduationCap,
  HeartPulse,
  Leaf,
  LineChart,
  ShieldAlert,
  Landmark,
  MapPin,
  Layers,
  Sparkles,
  UserCheck,
} from "lucide-react";
import type { Leader, StateOrg } from "@/lib/types";
import { PageHero } from "./PageHero";

interface OrgTier {
  id: string;
  tierLabel: string;
  title: string;
  hi: string;
  accent: string;
  badgeBg: string;
  status: string;
  description: string;
  designations: string[];
  responsibilities: string[];
}

const ORG_TIERS: OrgTier[] = [
  {
    id: "national",
    tierLabel: "TIER 1",
    title: "National Level",
    hi: "राष्ट्रीय स्तर",
    accent: "border-t-[#FF6B00]",
    badgeBg: "bg-[#FF6B00] text-white",
    status: "Proposed Framework",
    description: "Highest national leadership tier guiding party policy, coordination, and national direction.",
    designations: [
      "National President",
      "National Executive President",
      "National General Secretary",
      "National Secretary",
      "National Treasurer",
      "National Spokesperson",
      "Other National Office Bearers (as per approved structure)",
    ],
    responsibilities: [
      "Provide overall organisational direction.",
      "Establish national organisational priorities.",
      "Coordinate national-level activities.",
      "Review organisational development.",
      "Provide guidance to state organisations.",
      "Maintain coordination between party bodies.",
      "Review important organisational matters.",
    ],
  },
  {
    id: "zonal",
    tierLabel: "TIER 2",
    title: "Zonal Level",
    hi: "क्षेत्रीय (ज़ोनल) स्तर",
    accent: "border-t-[#C8102E]",
    badgeBg: "bg-[#C8102E] text-white",
    status: "Proposed Structure",
    description: "Coordinates multiple states across designated zones as determined by the party's approved structure.",
    designations: [
      "Zonal President",
      "Zonal General Secretary",
      "Zonal Secretary",
      "Zonal Coordinator",
      "Other Zonal Office Bearers",
    ],
    responsibilities: [
      "Coordinate activities across assigned states.",
      "Support communication between national and state leadership.",
      "Review organisational progress within the zone.",
      "Help strengthen coordination between state units.",
    ],
  },
  {
    id: "state",
    tierLabel: "TIER 3",
    title: "State Level",
    hi: "प्रदेश स्तर",
    accent: "border-t-[#0B2241]",
    badgeBg: "bg-[#0B2241] text-white",
    status: "Proposed Structure",
    description: "Leads state-wide organisational planning, district coordination, and implementation of party directions.",
    designations: [
      "State President",
      "State General Secretary",
      "State Secretary",
      "State Treasurer",
      "State Spokesperson",
      "Other State Office Bearers",
    ],
    responsibilities: [
      "Coordinate state-level organisational development.",
      "Support district-level organisational units.",
      "Organise state-level meetings.",
      "Communicate organisational decisions.",
      "Review state-level progress.",
    ],
  },
  {
    id: "divisional",
    tierLabel: "TIER 4",
    title: "Divisional Level",
    hi: "मंडलीय स्तर",
    accent: "border-t-indigo-600",
    badgeBg: "bg-indigo-600 text-white",
    status: "Proposed Structure",
    description: "Bridges state leadership with grouped district units within each administrative division.",
    designations: [
      "Divisional President",
      "Divisional General Secretary",
      "Divisional Secretary",
      "Divisional Coordinator",
    ],
    responsibilities: [
      "Coordinate district units within the division.",
      "Support organisational communication.",
      "Review regional development.",
      "Assist state-level coordination.",
    ],
  },
  {
    id: "district",
    tierLabel: "TIER 5",
    title: "District Level",
    hi: "जिला स्तर",
    accent: "border-t-[#138808]",
    badgeBg: "bg-[#138808] text-white",
    status: "Proposed Structure",
    description: "Coordinates tehsil and block units while reporting district-level progress to state leadership.",
    designations: [
      "District President",
      "District General Secretary",
      "District Secretary",
      "District Treasurer",
      "District Coordinator",
    ],
    responsibilities: [
      "Coordinate tehsil and block-level units.",
      "Support district-level organisational activities.",
      "Maintain communication with state leadership.",
      "Encourage grassroots participation.",
      "Prepare organisational progress reports.",
    ],
  },
  {
    id: "tehsil",
    tierLabel: "TIER 6",
    title: "Tehsil Level",
    hi: "तहसील स्तर",
    accent: "border-t-amber-600",
    badgeBg: "bg-amber-600 text-white",
    status: "To Be Developed",
    description: "Connects district leadership with local tehsil and block-level organisational teams.",
    designations: [
      "Tehsil President",
      "Tehsil General Secretary",
      "Tehsil Secretary",
      "Tehsil Coordinator",
    ],
    responsibilities: [
      "Coordinate local organisational units.",
      "Support Gram Panchayat-level development.",
      "Maintain communication with district leadership.",
      "Assist in local meetings and organisational activities.",
    ],
  },
  {
    id: "block",
    tierLabel: "TIER 7",
    title: "Block Level",
    hi: "ब्लॉक स्तर",
    accent: "border-t-teal-600",
    badgeBg: "bg-teal-600 text-white",
    status: "To Be Developed",
    description: "Supports block-wide coordination, Gram Panchayat outreach, and local organisational meetings.",
    designations: [
      "Block President",
      "Block General Secretary",
      "Block Secretary",
      "Block Coordinator",
    ],
    responsibilities: [
      "Coordinate local organisational units.",
      "Support Gram Panchayat-level development.",
      "Maintain communication with district leadership.",
      "Assist in local meetings and organisational activities.",
    ],
  },
  {
    id: "gram-panchayat",
    tierLabel: "TIER 8",
    title: "Gram Panchayat Level",
    hi: "ग्राम पंचायत स्तर",
    accent: "border-t-emerald-700",
    badgeBg: "bg-emerald-700 text-white",
    status: "To Be Developed",
    description: "Engages village-level members and channels community concerns through the party structure.",
    designations: [
      "Gram Panchayat President / Leader",
      "Gram Panchayat Secretary",
      "Gram Panchayat Coordinator",
    ],
    responsibilities: [
      "Encourage local participation.",
      "Maintain communication with village-level members.",
      "Coordinate local organisational activities.",
      "Share community concerns through the organisational structure.",
    ],
  },
  {
    id: "booth",
    tierLabel: "TIER 9",
    title: "Booth Level",
    hi: "बूथ स्तर",
    accent: "border-t-rose-700",
    badgeBg: "bg-rose-700 text-white",
    status: "To Be Developed",
    description: "Maintains direct citizen contact and supports grassroots organisational participation.",
    designations: [
      "Booth President",
      "Booth Secretary",
      "Booth Coordinator",
      "Booth-Level Workers",
    ],
    responsibilities: [
      "Maintain local communication.",
      "Support grassroots organisational participation.",
      "Coordinate with local representatives.",
      "Help communicate party information to interested citizens.",
    ],
  },
  {
    id: "workers",
    tierLabel: "FOUNDATION",
    title: "Worker & Volunteer Network",
    hi: "कार्यकर्ता एवं स्वयंसेवक नेटवर्क",
    accent: "border-t-[#0B2241]",
    badgeBg: "bg-gradient-to-r from-[#FF6B00] to-[#C8102E] text-white",
    status: "Open for Registration",
    description: "Foundation of the organisation supporting grassroots activities and public engagement.",
    designations: [
      "Party Workers",
      "Active Members",
      "Volunteers",
      "Local Representatives",
    ],
    responsibilities: [
      "Participate in organisational activities.",
      "Support community engagement.",
      "Share verified party information.",
      "Follow party rules and organisational discipline.",
    ],
  },
];

const CELLS = [
  { name: "Legal Affairs Cell", desc: "Handles legal coordination, constitutional understanding and legal matters relating to organisational activities.", Icon: Gavel, color: "text-indigo-600 bg-indigo-50 border-indigo-200" },
  { name: "Media and Communication Cell", desc: "Supports media coordination, public communication, press-related activities and the dissemination of official information.", Icon: Megaphone, color: "text-[#C8102E] bg-rose-50 border-rose-200" },
  { name: "Information Technology Cell", desc: "Supports digital infrastructure, technology adoption, website management, digital platforms and technical development.", Icon: Cpu, color: "text-sky-600 bg-sky-50 border-sky-200" },
  { name: "Education Cell", desc: "Focuses on educational issues, learning opportunities and education-related policy discussions.", Icon: GraduationCap, color: "text-[#FF6B00] bg-orange-50 border-orange-200" },
  { name: "Healthcare Cell", desc: "Addresses public healthcare concerns, healthcare accessibility and health-related policy discussions.", Icon: HeartPulse, color: "text-red-600 bg-red-50 border-red-200" },
  { name: "Environment Cell", desc: "Focuses on environmental protection, natural resource conservation and sustainable development.", Icon: Leaf, color: "text-[#138808] bg-emerald-50 border-emerald-200" },
  { name: "Economic Policy Cell", desc: "Supports research and discussions on economic development, entrepreneurship, employment and financial growth.", Icon: LineChart, color: "text-amber-600 bg-amber-50 border-amber-200" },
  { name: "National Security Cell", desc: "Focuses on national security-related policy discussions, awareness and organisational research.", Icon: ShieldAlert, color: "text-[#0B2241] bg-slate-100 border-slate-300" },
];

export function OrganizationClient({
  leaders,
  states,
}: {
  leaders: Leader[];
  states: StateOrg[];
}) {
  const [search, setSearch] = useState("");
  const [tierFilter, setTierFilter] = useState<string>("all");
  const [stateFilter, setStateFilter] = useState<string>("all");
  const [wingFilter, setWingFilter] = useState<string>("all");
  const [expandedTiers, setExpandedTiers] = useState<Record<string, boolean>>({
    national: true,
  });

  const toggleTier = (id: string) => {
    setExpandedTiers((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredLeaders = useMemo(() => {
    const q = search.trim().toLowerCase();
    return leaders.filter((l) => {
      if (tierFilter !== "all") {
        if (tierFilter === "national" && !l.category.startsWith("national")) return false;
        if (tierFilter === "state" && l.category !== "state_president") return false;
        if (tierFilter === "district" && !l.district_name) return false;
        if (
          !["national", "state", "district"].includes(tierFilter) &&
          !l.designation_en.toLowerCase().includes(tierFilter)
        ) {
          return false;
        }
      }
      if (stateFilter !== "all" && l.state_name !== stateFilter) return false;
      if (
        wingFilter !== "all" &&
        !l.designation_en.toLowerCase().includes(wingFilter)
      ) {
        return false;
      }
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
  }, [leaders, search, tierFilter, stateFilter, wingFilter]);

  return (
    <div className="bg-slate-50/70">
      {/* SECTION 1: PREMIUM HERO */}
      <PageHero
        eyebrow="संगठनात्मक संरचना • Organisational Structure"
        title="Organisational Structure"
        subtitle="A Strong Organisation. Responsible Leadership. A Shared National Vision. Rashtriya Parivartan Party (Akhand Bharat) is developing a structured organisational framework designed to connect national leadership with state, district and grassroots-level participation."
        breadcrumb="Organization"
        accentColor="saffron"
        rightSlot={
          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-1 gap-2.5 text-xs">
            <div className="bg-white/10 backdrop-blur-xs border border-white/15 rounded-xl px-4 py-2.5">
              <div className="font-extrabold text-amber-300">Founded in 2009</div>
              <div className="text-slate-200 text-[11px]">Kanpur • HQ: Lucknow • Central Office: Noida</div>
            </div>
            <div className="bg-white/10 backdrop-blur-xs border border-white/15 rounded-xl px-4 py-2.5">
              <div className="font-extrabold text-white">National-Level Organisational Vision</div>
              <div className="text-slate-200 text-[11px]">राष्ट्र प्रथम, जनहित सर्वोपरि</div>
            </div>
            <div className="bg-white/10 backdrop-blur-xs border border-white/15 rounded-xl px-4 py-2.5">
              <div className="font-extrabold text-emerald-300">National to Grassroots Structure</div>
              <div className="text-slate-200 text-[11px]">9 Proposed Tiers + Worker Network</div>
            </div>
          </div>
        }
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 space-y-14">
        {/* SECTION 2: ORGANISATIONAL OVERVIEW */}
        <section className="space-y-6">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#FF6B00]">
              <Landmark className="w-4 h-4" />
              <span>Organisational Overview</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2241] mt-1">
              How Our Organisation Works
            </h2>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">
              The organisational framework of Rashtriya Parivartan Party (Akhand Bharat) is designed to establish coordination between national leadership, state organisations, district units and grassroots-level representatives. Each organisational level is expected to perform defined responsibilities while working towards common party objectives.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                num: "01",
                title: "National Leadership",
                desc: "Provides overall organisational direction, national coordination, policy guidance and strategic leadership.",
                border: "border-t-[#FF6B00]",
              },
              {
                num: "02",
                title: "State Leadership",
                desc: "Coordinates organisational development, state-level planning, district-level activities and implementation of approved organisational directions.",
                border: "border-t-[#C8102E]",
              },
              {
                num: "03",
                title: "District & Regional Leadership",
                desc: "Connects state-level organisation with local organisational units and coordinates district-level responsibilities.",
                border: "border-t-[#0B2241]",
              },
              {
                num: "04",
                title: "Grassroots Organisation",
                desc: "Encourages local participation, community engagement, communication and organisational development at the grassroots level.",
                border: "border-t-[#138808]",
              },
            ].map((card) => (
              <div
                key={card.num}
                className={`bg-white border border-slate-200 border-t-4 ${card.border} rounded-2xl p-5 shadow-xs hover:shadow-md transition-all space-y-2`}
              >
                <span className="text-xs font-black text-slate-400">{card.num}</span>
                <h3 className="font-extrabold text-[#0B2241] text-base">{card.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 3, 4 & 5: INTERACTIVE 9-TIER ORGANISATIONAL CHART */}
        <section id="hierarchy" className="space-y-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#C8102E]">
                <Layers className="w-4 h-4" />
                <span>Proposed Organisational Framework</span>
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2241] mt-1">
                Interactive 9-Tier Organisational Chart
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-2xl">
                Expand any tier to inspect proposed designations and responsibilities, or filter the directory below. Unfilled positions remain marked &ldquo;To Be Appointed&rdquo;.
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-xs font-bold text-amber-800">
              <Clock className="w-3.5 h-3.5 text-[#FF6B00]" />
              Proposed Framework • Appointments Pending
            </span>
          </div>

          <div className="relative space-y-4">
            {ORG_TIERS.map((tier) => {
              const isOpen = Boolean(expandedTiers[tier.id]);
              return (
                <div
                  key={tier.id}
                  className={`bg-white border border-slate-200 border-t-4 ${tier.accent} rounded-2xl shadow-xs hover:shadow-md transition-all overflow-hidden`}
                >
                  <div className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-extrabold ${tier.badgeBg}`}>
                          {tier.tierLabel}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[10px] font-bold">
                          {tier.status}
                        </span>
                      </div>
                      <h3 className="text-lg font-extrabold text-[#0B2241]">
                        {tier.title}{" "}
                        <span className="text-sm font-semibold text-slate-500">({tier.hi})</span>
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600">{tier.description}</p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          setTierFilter(tier.id);
                          document.getElementById("directory")?.scrollIntoView({ behavior: "smooth" });
                        }}
                        className="px-3.5 py-2 rounded-xl border border-slate-200 hover:border-[#0B2241] text-xs font-bold text-[#0B2241] transition-colors cursor-pointer"
                      >
                        Filter Directory
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleTier(tier.id)}
                        aria-expanded={isOpen}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0B2241] hover:bg-[#13315C] text-white text-xs font-bold transition-colors cursor-pointer"
                      >
                        <span>{isOpen ? "Hide Details" : "View Details"}</span>
                        <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? "rotate-180" : ""}`} />
                      </button>
                    </div>
                  </div>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-3 border-t border-slate-100 bg-slate-50/70 grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#C8102E] mb-2">
                          Suggested Designations (To Be Appointed)
                        </h4>
                        <ul className="space-y-1.5 text-xs text-slate-700">
                          {tier.designations.map((d) => (
                            <li key={d} className="flex items-center gap-2 bg-white px-3 py-2 rounded-lg border border-slate-200">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#FF6B00] shrink-0" />
                              <span>{d}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#138808] mb-2">
                          Key Responsibilities
                        </h4>
                        <ul className="space-y-1.5 text-xs text-slate-700">
                          {tier.responsibilities.map((r) => (
                            <li key={r} className="flex items-start gap-2 bg-white px-3 py-2 rounded-lg border border-slate-200">
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#138808] shrink-0 mt-0.5" />
                              <span>{r}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* SECTION 7 & 8: NATIONAL COUNCIL & NATIONAL EXECUTIVE */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-[#071529] via-[#0B2241] to-[#13315C] text-white rounded-3xl p-6 sm:p-8 shadow-xl space-y-4 relative overflow-hidden">
            <div className="h-1.5 w-full tricolor-accent-line absolute top-0 left-0 right-0" />
            <div className="flex items-center justify-between gap-2 pt-1">
              <span className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
                Highest Policy-Making Body
              </span>
              <span className="px-3 py-1 rounded-full bg-white/10 text-[11px] font-bold text-amber-200">
                Members: To Be Appointed
              </span>
            </div>
            <h2 className="text-2xl font-extrabold">National Council</h2>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
              The National Council is the highest policy-making body of Rashtriya Parivartan Party (Akhand Bharat). It provides an institutional platform for considering major organisational matters, reviewing policy direction and strengthening coordination between national and state-level organisational bodies.
            </p>
            <ul className="space-y-1.5 text-xs text-slate-200">
              {[
                "Establishing overall party policy direction.",
                "Reviewing national organisational priorities.",
                "Considering important constitutional matters.",
                "Providing guidance to the National Executive.",
                "Reviewing organisational progress.",
                "Strengthening national and state-level coordination.",
                "Discussing major political, social and national development issues.",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-amber-300 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/wings/national-council"
              className="inline-flex items-center gap-1.5 bg-[#FF6B00] hover:bg-[#e05e00] text-white text-xs font-bold px-5 py-2.5 rounded-xl transition-colors"
            >
              <span>View National Council</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-md space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#C8102E]">
                Leadership, Coordination &amp; Administration
              </span>
              <span className="px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-[11px] font-bold text-amber-800">
                Members: To Be Appointed
              </span>
            </div>
            <h2 className="text-2xl font-extrabold text-[#0B2241]">National Executive</h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              The National Executive is responsible for supporting the implementation of the party&apos;s organisational direction and coordinating its administrative and operational activities in accordance with the party constitution and applicable organisational rules.
            </p>
            <ul className="space-y-1.5 text-xs text-slate-700">
              {[
                "Implementing approved organisational decisions.",
                "Coordinating national-level activities.",
                "Supporting state-level organisations.",
                "Reviewing administrative matters.",
                "Maintaining organisational communication.",
                "Supporting institutional development.",
                "Reporting organisational progress to the appropriate party bodies.",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#138808] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/wings/national-executive"
              className="inline-flex items-center gap-1.5 bg-[#0B2241] hover:bg-[#13315C] text-white text-xs font-bold px-5 py-2.5 rounded-xl transition-colors"
            >
              <span>View National Executive</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </section>

        {/* SECTION 9: PARTY WINGS & NATIONAL MORCHAS */}
        <section className="space-y-6">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#FF6B00]">
              Dedicated Wings
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2241] mt-1">
              Party Wings &amp; National Morchas
            </h2>
            <p className="text-sm text-slate-600 mt-1 max-w-2xl">
              Dedicated organisational wings provide platforms for participation, representation and coordination around important sections of society.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                title: "Mahila Morcha – Women's Wing",
                href: "/wings/womens-wing",
                accent: "border-t-[#C8102E]",
                purpose: "Empowering women in leadership, education, welfare, and public decision-making.",
                focus: [
                  "Women's participation in organisational leadership.",
                  "Women's education and empowerment.",
                  "Economic participation.",
                  "Women's welfare concerns.",
                  "Encouraging women in public life and decision-making.",
                ],
              },
              {
                title: "Yuva Morcha – Youth Wing",
                href: "/wings/youth-wing",
                accent: "border-t-[#FF6B00]",
                purpose: "Engaging young citizens in leadership, employment, innovation, and community development.",
                focus: [
                  "Youth participation.",
                  "Leadership development.",
                  "Employment and skill development discussions.",
                  "Education and innovation.",
                  "Community development.",
                ],
              },
              {
                title: "Kisan Morcha – Farmers' Wing",
                href: "/wings/farmers-wing",
                accent: "border-t-[#138808]",
                purpose: "Representing farmers' welfare, agricultural development, and rural economic opportunities.",
                focus: [
                  "Farmers' welfare.",
                  "Agricultural development.",
                  "Rural economic opportunities.",
                  "Farmer-related policy discussions.",
                  "Agricultural community engagement.",
                ],
              },
            ].map((w) => (
              <div
                key={w.title}
                className={`bg-white border border-slate-200 border-t-4 ${w.accent} rounded-2xl p-6 shadow-xs hover:shadow-md transition-all flex flex-col justify-between space-y-4`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <Users className="w-5 h-5 text-[#0B2241]" />
                    <span className="px-2.5 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-[10px] font-bold text-amber-800">
                      Office Bearers: To Be Appointed
                    </span>
                  </div>
                  <h3 className="text-lg font-extrabold text-[#0B2241]">{w.title}</h3>
                  <p className="text-xs text-slate-600">{w.purpose}</p>
                  <ul className="space-y-1.5 text-xs text-slate-700 pt-1">
                    {w.focus.map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#138808] shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Link
                  href={w.href}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C8102E] hover:underline"
                >
                  <span>View Details</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 10: SPECIALISED CELLS & DEPARTMENTS */}
        <section className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-8 shadow-sm space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#C8102E]">
                Dedicated Teams for Organisational Development &amp; Policy Coordination
              </span>
              <h2 className="text-2xl font-extrabold text-[#0B2241] mt-1">
                Specialised Cells &amp; Departments
              </h2>
            </div>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-xs font-bold text-amber-800">
              <Clock className="w-3.5 h-3.5 text-[#FF6B00]" />
              Department Heads &amp; Coordinators: To Be Appointed
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {CELLS.map(({ name, desc, Icon, color }) => (
              <div key={name} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                <div className={`w-9 h-9 rounded-xl border flex items-center justify-center ${color}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <h3 className="font-extrabold text-[#0B2241] text-sm">{name}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-xs text-slate-600">
            <span>Additional cells and departments may be added in the future as approved by the party leadership.</span>
            <Link href="/wings/departments" className="font-bold text-[#0B2241] hover:underline inline-flex items-center gap-1">
              <span>Explore Cells &amp; Departments</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </section>

        {/* SECTION 11: INTERNAL DEMOCRACY & ORGANISATIONAL GOVERNANCE */}
        <section className="bg-gradient-to-br from-slate-50 to-orange-50/40 border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#138808]">
                <Shield className="w-4 h-4" />
                <span>Constitutional Governance</span>
              </span>
              <h2 className="text-2xl font-extrabold text-[#0B2241] mt-1">
                Internal Democracy &amp; Organisational Governance
              </h2>
            </div>
            <Link
              href="/constitution"
              className="inline-flex items-center gap-1.5 bg-[#0B2241] hover:bg-[#13315C] text-white text-xs font-bold px-4 py-2.5 rounded-xl"
            >
              <BookOpen className="w-4 h-4" />
              <span>Read the Party Constitution</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
            {[
              { title: "Internal Democratic Elections", desc: "The party constitution provides for internal elections for organisational posts every five years." },
              { title: "National Election Committee", desc: "A National Election Committee is provided for overseeing internal organisational elections." },
              { title: "Candidate Selection Committees", desc: "Candidate Selection Committees at national and state levels are provided for candidate selection processes." },
              { title: "Financial Management", desc: "Organisational financial responsibilities, accounting and audit procedures are addressed in the party constitution." },
              { title: "Discipline and Accountability", desc: "Organisational responsibilities and disciplinary rules support proper conduct and institutional accountability." },
              { title: "Constitutional Amendments", desc: "The National Council may amend the party constitution through a two-thirds majority, as provided in the Constitution." },
            ].map((g) => (
              <div key={g.title} className="bg-white border border-slate-200 rounded-2xl p-4 space-y-1">
                <div className="font-extrabold text-[#0B2241] text-sm">{g.title}</div>
                <p className="text-slate-600 leading-relaxed">{g.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 12: ORGANISATIONAL SEARCH & DIRECTORY */}
        <section id="directory" className="space-y-6">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#FF6B00]">
              Verified Directory
            </span>
            <h2 className="text-2xl font-extrabold text-[#0B2241] mt-1">
              Organisational Search &amp; Leadership Directory
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Only officially appointed and authorised office bearers are displayed.
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 shadow-xs">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search name, designation, state, district..."
                className="w-full pl-9 pr-3 py-2.5 border border-slate-300 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#FF6B00]"
              />
            </div>

            <select
              value={tierFilter}
              onChange={(e) => setTierFilter(e.target.value)}
              aria-label="Filter by Organisational Level"
              className="px-3 py-2.5 border border-slate-300 rounded-xl text-xs sm:text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#FF6B00]"
            >
              <option value="all">All Organisational Levels</option>
              <option value="national">National Level</option>
              <option value="zonal">Zonal Level</option>
              <option value="state">State Level</option>
              <option value="divisional">Divisional Level</option>
              <option value="district">District Level</option>
              <option value="tehsil">Tehsil Level</option>
              <option value="block">Block Level</option>
              <option value="gram-panchayat">Gram Panchayat Level</option>
              <option value="booth">Booth Level</option>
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

            <select
              value={wingFilter}
              onChange={(e) => setWingFilter(e.target.value)}
              aria-label="Filter by Wing or Department"
              className="px-3 py-2.5 border border-slate-300 rounded-xl text-xs sm:text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#FF6B00]"
            >
              <option value="all">All Wings &amp; Departments</option>
              <option value="mahila">Mahila Morcha (Women&apos;s Wing)</option>
              <option value="yuva">Yuva Morcha (Youth Wing)</option>
              <option value="kisan">Kisan Morcha (Farmers&apos; Wing)</option>
              <option value="cell">Specialised Cells</option>
            </select>
          </div>

          {filteredLeaders.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredLeaders.map((l) => (
                <Link
                  key={l.id}
                  href={`/leadership/${l.id}`}
                  className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-xs hover:shadow-lg transition-all flex items-center gap-4 p-4"
                >
                  <div className="relative w-20 h-20 rounded-xl overflow-hidden bg-slate-100 shrink-0">
                    <Image
                      src={l.photo_url || "/images/party-logo.png"}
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
              <div className="font-bold text-[#0B2241]">
                No office bearer has been officially appointed for this position yet.
              </div>
              <p className="text-xs text-slate-500">
                Appointments will be published here once officially confirmed by the party leadership.
              </p>
            </div>
          )}
        </section>

        {/* SECTION 13: ORGANISATIONAL DEVELOPMENT ROADMAP */}
        <section className="bg-gradient-to-br from-[#071529] via-[#0B2241] to-[#13315C] text-white rounded-3xl p-6 sm:p-10 shadow-xl space-y-6 relative overflow-hidden">
          <div className="h-1.5 w-full tricolor-accent-line absolute top-0 left-0 right-0" />
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-amber-300">
              <Sparkles className="w-4 h-4" />
              <span>Organisational Development Roadmap</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold mt-1">
              Building the Organisation – A Long-Term Vision
            </h2>
            <p className="text-sm text-slate-200 mt-2 max-w-3xl leading-relaxed">
              Rashtriya Parivartan Party (Akhand Bharat) aims to strengthen its organisational presence through a structured approach, connecting national-level leadership with state organisations and grassroots-level participation.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { step: "01", title: "National Organisational Foundation", tag: "Existing Information / Active" },
              { step: "02", title: "Zonal and State-Level Coordination", tag: "Proposed Structure" },
              { step: "03", title: "Divisional and District-Level Development", tag: "Proposed Structure" },
              { step: "04", title: "Tehsil and Block-Level Organisation", tag: "To Be Developed" },
              { step: "05", title: "Gram Panchayat and Booth-Level Participation", tag: "To Be Developed" },
              { step: "06", title: "Worker and Volunteer Network", tag: "Open for Registration" },
            ].map((r) => (
              <div key={r.step} className="bg-white/10 border border-white/15 rounded-2xl p-4 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-amber-300">{r.step}</span>
                  <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-white/15 text-slate-100">
                    {r.tag}
                  </span>
                </div>
                <div className="font-extrabold text-sm text-white">{r.title}</div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/join"
              className="inline-flex items-center gap-2 bg-[#FF6B00] hover:bg-[#e05e00] text-white text-xs sm:text-sm font-bold px-5 py-3 rounded-xl shadow"
            >
              <UserCheck className="w-4 h-4" />
              <span>Join the Party</span>
            </Link>
            <Link
              href="/states"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs sm:text-sm font-bold px-5 py-3 rounded-xl"
            >
              <MapPin className="w-4 h-4" />
              <span>Explore 36 States &amp; UTs</span>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
