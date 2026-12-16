"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { CheckCircle2, Search, ShieldAlert, UserPlus, Copy, Check, X } from "lucide-react";
import type { StateOrg } from "@/lib/types";
import { useLanguage } from "@/lib/i18n";

const PLANS = [
  {
    key: "primary" as const,
    fee: "₹100",
    periodEn: "per year",
    periodHi: "प्रति वर्ष",
    en: "Primary Membership",
    hi: "प्राथमिक सदस्यता",
    descEn: "Open to every Indian citizen committed to the party's constitutional goals.",
    descHi: "दल के संवैधानिक उद्देश्यों के प्रति समर्पित प्रत्येक भारतीय नागरिक के लिए।",
  },
  {
    key: "active" as const,
    fee: "₹500",
    periodEn: "per year",
    periodHi: "प्रति वर्ष",
    en: "Active Membership",
    hi: "सक्रिय सदस्यता",
    descEn: "For active party workers participating in organizational and public outreach.",
    descHi: "संगठनात्मक और जन-संपर्क कार्यों में सक्रिय रूप से भाग लेने वाले कार्यकर्ताओं के लिए।",
  },
  {
    key: "lifetime" as const,
    fee: "₹11,000",
    periodEn: "one-time",
    periodHi: "एकमुश्त",
    en: "Lifetime Membership",
    hi: "आजीवन सदस्यता",
    descEn: "Long-term commitment to building Rashtriya Parivartan Party (Akhand Bharat).",
    descHi: "राष्ट्रीय परिवर्तन पार्टी (अखंड भारत) के निर्माण में दीर्घकालिक योगदान।",
  },
];

export function JoinClient({ states }: { states: StateOrg[] }) {
  const { t } = useLanguage();
  const [form, setForm] = useState({
    full_name: "",
    mobile: "",
    email: "",
    dob: "",
    state: "Uttar Pradesh",
    district: "",
    assembly_constituency: "",
    address: "",
    category: "primary",
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submittedAppNo, setSubmittedAppNo] = useState("");
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [copiedAppNo, setCopiedAppNo] = useState(false);

  // Status checker
  const [lookupQuery, setLookupQuery] = useState("");
  const [lookupLoading, setLookupLoading] = useState(false);
  const [lookupError, setLookupError] = useState("");
  const [lookupResult, setLookupResult] = useState<{
    application_no: string;
    full_name: string;
    state: string;
    district: string;
    category: string;
    fee_amount: number;
    status: string;
    admin_notes: string;
    created_at: string;
  } | null>(null);

  const scrollToForm = (cat?: "primary" | "active" | "lifetime") => {
    if (cat) setForm((f) => ({ ...f, category: cat }));
    const el = document.getElementById("membership-form");
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/membership", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to submit application.");
      } else {
        setSubmittedAppNo(data.application_no);
        setLookupQuery(data.application_no);
        setShowSuccessModal(true);
        setCopiedAppNo(false);
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleStatusCheck = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!lookupQuery.trim()) return;
    setLookupLoading(true);
    setLookupError("");
    setLookupResult(null);
    try {
      const res = await fetch(
        `/api/membership?q=${encodeURIComponent(lookupQuery.trim())}`
      );
      const data = await res.json();
      if (!res.ok) {
        setLookupError(data.error || "Application not found.");
      } else {
        setLookupResult(data.application);
      }
    } catch {
      setLookupError("Unable to verify status right now.");
    } finally {
      setLookupLoading(false);
    }
  };

  return (
    <div>
      {/* BJP.org-Inspired "JOIN THE JOURNEY" Hero Section */}
      <section className="relative bg-[#111827] text-white overflow-hidden border-b-4 border-[#FF6B00]">
        {/* Subtle Giant Red Rose Watermark on Right */}
        <div className="pointer-events-none hidden lg:block absolute -right-16 top-1/2 -translate-y-1/2 w-[420px] h-[420px] opacity-10">
          <Image src="/images/party-logo.png" alt="" fill className="object-contain" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 sm:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
          {/* Left: Party Badge & Leadership Visual */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative w-full max-w-sm bg-gradient-to-br from-[#0B2241] via-[#13315C] to-[#081529] rounded-3xl p-8 border border-white/15 shadow-2xl text-center space-y-5">
              <div className="relative w-36 h-36 mx-auto rounded-full bg-white p-2 shadow-xl ring-8 ring-[#FF6B00]/25">
                <Image
                  src="/images/party-logo.png"
                  alt="Rashtriya Parivartan Party Official Emblem"
                  fill
                  className="object-contain p-2"
                />
              </div>
              <div>
                <div className="text-lg font-extrabold text-white">
                  राष्ट्रीय परिवर्तन पार्टी (अखंड भारत)
                </div>
                <div className="text-xs font-semibold text-amber-300 mt-0.5">
                  Rashtriya Parivartan Party (Akhand Bharat)
                </div>
              </div>
              <div className="flex items-center justify-center gap-3 pt-3 border-t border-white/10">
                <div className="relative w-11 h-11 rounded-full overflow-hidden border-2 border-[#FF6B00] shrink-0">
                  <Image
                    src="/images/president-portrait.jpg"
                    alt="Shri Anendra Kumar Singh"
                    fill
                    className="object-cover object-top"
                  />
                </div>
                <div className="text-left">
                  <div className="text-xs font-bold text-white">Shri Anendra Kumar Singh</div>
                  <div className="text-[11px] text-slate-300">
                    {t("National President & Founder", "राष्ट्रीय अध्यक्ष एवं संस्थापक")}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: JOIN THE JOURNEY + 3 Action Blocks */}
          <div className="lg:col-span-7 space-y-5">
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white">
                {t("JOIN THE JOURNEY", "परिवर्तन यात्रा से जुड़ें")}
              </h1>
              <p className="text-lg sm:text-xl font-medium text-slate-200">
                {t("Be the change you want to see.", "वह बदलाव बनें जो आप देखना चाहते हैं।")}
              </p>
              <div className="text-sm font-extrabold uppercase tracking-wider pt-1">
                {t("JOIN", "जुड़ें")}{" "}
                <span className="text-[#FF6B00]">
                  {t("RASHTRIYA PARIVARTAN PARTY (AKHAND BHARAT)", "राष्ट्रीय परिवर्तन पार्टी (अखंड भारत)")}
                </span>
              </div>
            </div>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
              {t(
                "Rashtriya Parivartan Party (Akhand Bharat) is committed to building a strong, just, and prosperous India guided by Rashtra Hit, Jan Hit, Samajik Nyay, and Samriddh Bharat. Become a part of this national movement under the leadership of National President Shri Anendra Kumar Singh ‘Krantikari’.",
                "राष्ट्रीय परिवर्तन पार्टी (अखंड भारत) राष्ट्र हित, जन हित, सामाजिक न्याय और समृद्ध भारत के सिद्धांतों पर आधारित एक सशक्त, न्यायपूर्ण और समृद्ध भारत के निर्माण के लिए प्रतिबद्ध है। राष्ट्रीय अध्यक्ष श्री अनेन्द्र कुमार सिंह ‘क्रांतिकारी’ के नेतृत्व में इस राष्ट्रीय आंदोलन का हिस्सा बनें।"
              )}
            </p>

            {/* 3 Vibrant Rectangular Action Buttons (BJP.org style) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-2 max-w-xl">
              <button
                type="button"
                onClick={() => scrollToForm("active")}
                className="py-4 px-5 bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-extrabold text-xs sm:text-sm uppercase tracking-wider rounded-md shadow-lg transition-transform hover:-translate-y-0.5 text-center"
              >
                {t("Join as Volunteer", "स्वयंसेवक बनें")}
              </button>
              <button
                type="button"
                onClick={() => scrollToForm("primary")}
                className="py-4 px-5 bg-[#E11D48] hover:bg-[#BE123C] text-white font-extrabold text-xs sm:text-sm uppercase tracking-wider rounded-md shadow-lg transition-transform hover:-translate-y-0.5 text-center"
              >
                {t("Become a Member", "सदस्य बनें")}
              </button>
              <Link
                href="/donation"
                className="py-4 px-5 bg-[#FF6B00] hover:bg-[#e05e00] text-white font-extrabold text-xs sm:text-sm uppercase tracking-wider rounded-md shadow-lg transition-transform hover:-translate-y-0.5 text-center flex items-center justify-center"
              >
                {t("Make a Donation", "सहयोग करें")}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
        {/* 'Krantikari' Active Worker Pledge */}
        <div className="bg-gradient-to-r from-orange-50 via-amber-50/60 to-white border border-orange-200 border-l-4 border-l-[#C8102E] rounded-2xl p-6 shadow-sm space-y-2">
          <div className="text-xs font-extrabold uppercase tracking-wider text-[#C8102E]">
            {t("Active Worker Identity • ‘Krantikari’ Pledge", "सक्रिय कार्यकर्ता पहचान • ‘क्रांतिकारी’ संकल्प")}
          </div>
          <p className="text-sm sm:text-base font-semibold text-[#0B2241] leading-relaxed">
            {t(
              "“All active party workers will use the title ‘Krantikari’ with their names as a true tribute to our real revolutionaries—contributing to nation-building with National Interest Above All and Justice for the Common Citizen.” — Shri Anendra Kumar Singh ‘Krantikari’",
              "“क्रांतिकारी का मतलब जानते हुए सभी सक्रिय कार्यकर्ता अपने नाम के आगे ‘क्रांतिकारी’ का उपयोग करेंगे—यह हमारे सच्चे क्रांतिकारियों को असली श्रद्धांजलि होगी। अब देश में क्रांतिकारी राष्ट्र निर्माण में न सिर्फ योगदान करेंगे, अपितु राष्ट्र हित सर्वोपरि एवं आम जनता को न्याय हमारा उद्देश्य होगा।” — अनेन्द्र कुमार सिंह ‘क्रांतिकारी’"
            )}
          </p>
        </div>

        {/* Membership Tiers */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PLANS.map((plan) => {
            const selected = form.category === plan.key;
            return (
              <button
                key={plan.key}
                type="button"
                onClick={() => setForm((f) => ({ ...f, category: plan.key }))}
                className={`text-left rounded-2xl p-6 border-2 transition-all ${
                  selected
                    ? "border-[#FF6B00] bg-orange-50/50 shadow-md"
                    : "border-slate-200 bg-white hover:border-slate-300"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase text-[#C8102E]">
                    {t(plan.en, plan.hi)}
                  </span>
                  {selected && (
                    <CheckCircle2 className="w-5 h-5 text-[#FF6B00]" />
                  )}
                </div>
                <div className="mt-2 flex items-baseline gap-1.5">
                  <span className="text-3xl font-extrabold text-[#0B2241]">
                    {plan.fee}
                  </span>
                  <span className="text-xs font-semibold text-slate-500">
                    / {t(plan.periodEn, plan.periodHi)}
                  </span>
                </div>
                <p className="text-xs text-slate-600 mt-2 leading-relaxed">
                  {t(plan.descEn, plan.descHi)}
                </p>
              </button>
            );
          })}
        </div>

        {/* Notice on Online Fee Collection */}
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-3 text-xs sm:text-sm text-amber-900">
          <ShieldAlert className="w-5 h-5 text-[#FF6B00] shrink-0 mt-0.5" />
          <div>
            <strong>{t("Fee Collection Notice:", "शुल्क संग्रह सूचना:")}</strong>{" "}
            {t(
              "Online payment collection is currently disabled until the party provides its verified payment gateway and statutory compliance arrangements. Applications submitted below are recorded for official verification.",
              "ऑनलाइन शुल्क संग्रह वर्तमान में अक्षम है जब तक दल द्वारा सत्यापित भुगतान गेटवे एवं वैधानिक व्यवस्था उपलब्ध नहीं कराई जाती। नीचे जमा किए गए आवेदन आधिकारिक सत्यापन हेतु दर्ज किए जाते हैं।"
            )}
          </div>
        </div>

        <div id="membership-form" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start scroll-mt-24">
          {/* Registration Form */}
          <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm">
            <h2 className="text-xl font-extrabold text-[#0B2241] flex items-center gap-2 mb-6">
              <UserPlus className="w-5 h-5 text-[#FF6B00]" />
              <span>{t("Membership Registration Form", "सदस्यता पंजीकरण प्रपत्र")}</span>
            </h2>

            {submittedAppNo ? (
              <div className="bg-green-50 border border-green-200 rounded-xl p-6 space-y-3">
                <div className="flex items-center gap-2 text-[#138808] font-extrabold text-lg">
                  <CheckCircle2 className="w-6 h-6" />
                  <span>
                    {t(
                      "Application Submitted Successfully!",
                      "आवेदन सफलतापूर्वक जमा हो गया!"
                    )}
                  </span>
                </div>
                <p className="text-sm text-slate-700">
                  {t("Your Unique Application Number:", "आपकी विशिष्ट आवेदन संख्या:")}{" "}
                  <span className="font-mono font-extrabold text-[#0B2241] bg-white px-2.5 py-1 rounded border border-green-300">
                    {submittedAppNo}
                  </span>
                </p>
                <p className="text-xs text-slate-600">
                  {t(
                    "Status is currently Pending Admin Verification. Save this number to track your approval status.",
                    "वर्तमान स्थिति: एडमिन सत्यापन लंबित। अपनी स्वीकृति स्थिति जाँचने के लिए इस संख्या को सुरक्षित रखें।"
                  )}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedAppNo("");
                    setForm({
                      full_name: "",
                      mobile: "",
                      email: "",
                      dob: "",
                      state: "Uttar Pradesh",
                      district: "",
                      assembly_constituency: "",
                      address: "",
                      category: "primary",
                    });
                  }}
                  className="text-xs font-bold text-[#0B2241] underline"
                >
                  {t("Submit Another Application", "एक और आवेदन जमा करें")}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {error && (
                  <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs font-semibold text-red-700">
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {t("Full Name *", "पूरा नाम *")}
                    </label>
                    <input
                      type="text"
                      required
                      value={form.full_name}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, full_name: e.target.value }))
                      }
                      className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[#FF6B00]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {t("Mobile Number *", "मोबाइल नंबर *")}
                    </label>
                    <input
                      type="tel"
                      required
                      value={form.mobile}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, mobile: e.target.value }))
                      }
                      placeholder="e.g. 98XXXXXXXX"
                      className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[#FF6B00]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {t("Email", "ईमेल")}
                    </label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, email: e.target.value }))
                      }
                      className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[#FF6B00]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {t("Date of Birth", "जन्म तिथि")}
                    </label>
                    <input
                      type="date"
                      value={form.dob}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, dob: e.target.value }))
                      }
                      className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-[#FF6B00]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {t("State *", "प्रदेश *")}
                    </label>
                    <select
                      value={form.state}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, state: e.target.value }))
                      }
                      className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm bg-white"
                    >
                      {states.map((s) => (
                        <option key={s.slug} value={s.name_en}>
                          {t(s.name_en, s.name_hi)}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {t("District *", "जिला *")}
                    </label>
                    <input
                      type="text"
                      required
                      value={form.district}
                      onChange={(e) =>
                        setForm((f) => ({ ...f, district: e.target.value }))
                      }
                      className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      {t("Assembly Constituency", "विधानसभा क्षेत्र")}
                    </label>
                    <input
                      type="text"
                      value={form.assembly_constituency}
                      onChange={(e) =>
                        setForm((f) => ({
                          ...f,
                          assembly_constituency: e.target.value,
                        }))
                      }
                      className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {t("Full Address *", "पूरा पता *")}
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={form.address}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, address: e.target.value }))
                    }
                    className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {t("Membership Category", "सदस्यता श्रेणी")}
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, category: e.target.value }))
                    }
                    className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm bg-white"
                  >
                    <option value="primary">
                      {t("Primary Membership – ₹100 / year", "प्राथमिक सदस्यता – ₹100 / वर्ष")}
                    </option>
                    <option value="active">
                      {t("Active Membership – ₹500 / year", "सक्रिय सदस्यता – ₹500 / वर्ष")}
                    </option>
                    <option value="lifetime">
                      {t("Lifetime Membership – ₹11,000", "आजीवन सदस्यता – ₹11,000")}
                    </option>
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-[#FF6B00] hover:bg-[#e05e00] disabled:opacity-60 text-white font-extrabold text-sm py-3 rounded-lg shadow-md transition-colors"
                >
                  {submitting
                    ? t("Submitting...", "जमा हो रहा है...")
                    : t("Submit Membership Application", "सदस्यता आवेदन जमा करें")}
                </button>
              </form>
            )}
          </div>

          {/* Application Status Checker */}
          <div
            id="status"
            className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-4 scroll-mt-24"
          >
            <h2 className="text-xl font-extrabold text-[#0B2241] flex items-center gap-2">
              <Search className="w-5 h-5 text-[#C8102E]" />
              <span>{t("Check Application Status", "आवेदन स्थिति जाँचें")}</span>
            </h2>
            <p className="text-xs text-slate-600">
              {t(
                "Enter your Unique Application Number (e.g. RPP-2026-123456) or registered mobile number.",
                "अपनी विशिष्ट आवेदन संख्या (जैसे RPP-2026-123456) या पंजीकृत मोबाइल नंबर दर्ज करें।"
              )}
            </p>

            <form onSubmit={handleStatusCheck} className="flex gap-2">
              <input
                type="text"
                value={lookupQuery}
                onChange={(e) => setLookupQuery(e.target.value)}
                placeholder="RPP-2026-XXXXXX"
                className="flex-1 px-3.5 py-2.5 bg-white border border-slate-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#FF6B00]"
              />
              <button
                type="submit"
                disabled={lookupLoading}
                className="inline-flex items-center justify-center gap-2 bg-[#0B2241] hover:bg-[#13315C] disabled:opacity-70 text-white text-xs sm:text-sm font-bold px-5 py-2.5 rounded-xl shadow-sm transition-all min-w-[96px]"
              >
                {lookupLoading ? (
                  <>
                    <span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>{t("Checking", "जाँच...")}</span>
                  </>
                ) : (
                  t("Check", "जाँचें")
                )}
              </button>
            </form>

            {lookupLoading && (
              <div className="bg-white border border-slate-200 rounded-2xl p-4 space-y-3 animate-pulse">
                <div className="flex items-center justify-between">
                  <div className="h-4 w-32 bg-slate-200 rounded" />
                  <div className="h-5 w-20 bg-slate-200 rounded-full" />
                </div>
                <div className="h-4 w-44 bg-slate-200 rounded" />
                <div className="h-3 w-36 bg-slate-100 rounded" />
              </div>
            )}

            {lookupError && (
              <p className="text-xs font-semibold text-red-600 bg-red-50 border border-red-200 rounded-xl px-3 py-2">
                {lookupError}
              </p>
            )}

            {!lookupLoading && lookupResult && (
              <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-md animate-fade-in-up">
                <div
                  className={`h-1.5 w-full ${
                    lookupResult.status === "approved"
                      ? "bg-[#138808]"
                      : lookupResult.status === "rejected"
                      ? "bg-[#C8102E]"
                      : "bg-[#FF6B00]"
                  }`}
                />
                <div className="p-4 space-y-2 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono font-extrabold text-[#0B2241] bg-slate-100 px-2.5 py-1 rounded-lg">
                      {lookupResult.application_no}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-bold uppercase text-[10px] ${
                        lookupResult.status === "approved"
                          ? "bg-green-100 text-[#138808]"
                          : lookupResult.status === "rejected"
                          ? "bg-red-100 text-red-700"
                          : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          lookupResult.status === "approved"
                            ? "bg-[#138808]"
                            : lookupResult.status === "rejected"
                            ? "bg-red-600"
                            : "bg-amber-600 animate-pulse"
                        }`}
                      />
                      {lookupResult.status}
                    </span>
                  </div>
                  <div className="font-extrabold text-base text-[#0B2241] pt-1">
                    {lookupResult.full_name}
                  </div>
                  <div className="text-slate-600 font-medium">
                    {lookupResult.district}, {lookupResult.state}
                  </div>
                <div className="text-slate-600 capitalize">
                  Category: {lookupResult.category} (₹{lookupResult.fee_amount})
                </div>
                {lookupResult.admin_notes && (
                  <div className="pt-2 border-t border-slate-100 text-slate-700">
                    <strong>Notes:</strong> {lookupResult.admin_notes}
                  </div>
                )}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Attractive Membership Submission Success Modal */}
      {showSuccessModal && submittedAppNo && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B2241]/60 backdrop-blur-sm p-4">
          <div className="relative bg-white rounded-3xl shadow-2xl max-w-md w-full overflow-hidden border border-slate-200">
            <div className="h-1.5 w-full tricolor-accent-line" />
            <button
              type="button"
              onClick={() => setShowSuccessModal(false)}
              aria-label="Close"
              className="absolute top-4 right-4 p-1.5 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="pt-8 pb-5 px-7 text-center bg-gradient-to-b from-emerald-50/90 to-white">
              <div className="w-16 h-16 mx-auto rounded-full flex items-center justify-center text-white shadow-lg ring-8 ring-emerald-100 bg-gradient-to-br from-emerald-500 to-[#138808] shadow-emerald-500/25">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div className="mt-4 inline-flex items-center px-3 py-0.5 rounded-full bg-emerald-100 text-[10px] font-extrabold uppercase tracking-wider text-[#138808]">
                {t("Membership Application Received", "सदस्यता आवेदन प्राप्त")}
              </div>
            </div>

            <div className="px-7 pb-7 text-center space-y-5">
              <div className="space-y-1.5">
                <h3 className="text-xl font-extrabold text-[#0B2241]">
                  {t("Application Submitted!", "आवेदन सफलतापूर्वक जमा!")}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {t(
                    "Please note down or save this Unique Application Number for future reference and checking your approval status.",
                    "कृपया भविष्य के संदर्भ और अपनी स्वीकृति स्थिति जाँचने के लिए इस विशिष्ट आवेदन संख्या को नोट कर लें या सुरक्षित रखें।"
                  )}
                </p>
              </div>

              <div className="bg-slate-50 border-2 border-dashed border-emerald-300 rounded-2xl p-4 space-y-2">
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  {t("Your Unique Application Number", "आपकी विशिष्ट आवेदन संख्या")}
                </div>
                <div className="flex items-center justify-center gap-2">
                  <span className="font-mono text-xl font-black tracking-wider text-[#0B2241]">
                    {submittedAppNo}
                  </span>
                  <button
                    type="button"
                    onClick={async () => {
                      if (navigator.clipboard) {
                        await navigator.clipboard.writeText(submittedAppNo);
                        setCopiedAppNo(true);
                        setTimeout(() => setCopiedAppNo(false), 2500);
                      }
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 hover:border-[#138808] text-xs font-bold text-[#0B2241] shadow-xs transition-colors"
                  >
                    {copiedAppNo ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#138808]" />
                        <span className="text-[#138808]">{t("Copied", "कॉपी")}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#FF6B00]" />
                        <span>{t("Copy", "कॉपी")}</span>
                      </>
                    )}
                  </button>
                </div>
                <div className="text-[11px] font-semibold text-amber-700">
                  {t("Current Status: Pending Admin Verification", "वर्तमान स्थिति: एडमिन सत्यापन लंबित")}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setShowSuccessModal(false);
                    document.getElementById("status")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="py-3 px-4 rounded-xl text-xs sm:text-sm font-bold bg-slate-100 hover:bg-slate-200 text-[#0B2241] transition-colors"
                >
                  {t("Check Status", "स्थिति जाँचें")}
                </button>
                <button
                  type="button"
                  onClick={() => setShowSuccessModal(false)}
                  className="py-3 px-4 rounded-xl text-xs sm:text-sm font-bold bg-gradient-to-r from-[#138808] to-emerald-700 hover:brightness-110 text-white shadow-md transition-all"
                >
                  {t("Done", "ठीक है")}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
