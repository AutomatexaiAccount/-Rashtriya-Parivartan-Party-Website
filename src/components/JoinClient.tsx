"use client";

import React, { useState } from "react";
import { CheckCircle2, Search, ShieldAlert, UserPlus } from "lucide-react";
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
      <section className="bg-gradient-to-r from-[#0B2241] via-[#13315C] to-[#0B2241] text-white py-12 border-b-4 border-[#FF6B00]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <span className="text-xs font-bold uppercase tracking-wider text-[#FF6B00]">
            {t("Membership Portal", "सदस्यता पोर्टल")}
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold mt-1">
            {t(
              "Join Rashtriya Parivartan Party (Akhand Bharat)",
              "राष्ट्रीय परिवर्तन पार्टी (अखंड भारत) से जुड़ें"
            )}
          </h1>
          <p className="text-sm text-slate-300 mt-2 max-w-2xl">
            {t(
              "Submit your membership application online, receive your unique application number, and track admin verification status.",
              "ऑनलाइन सदस्यता आवेदन जमा करें, विशिष्ट आवेदन संख्या प्राप्त करें और सत्यापन स्थिति की जाँच करें।"
            )}
          </p>
        </div>
      </section>

      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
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
            className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-4"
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
                className="flex-1 px-3 py-2 bg-white border border-slate-300 rounded-md text-sm"
              />
              <button
                type="submit"
                disabled={lookupLoading}
                className="bg-[#0B2241] hover:bg-[#13315C] text-white text-xs sm:text-sm font-bold px-4 py-2 rounded-md"
              >
                {lookupLoading ? "..." : t("Check", "जाँचें")}
              </button>
            </form>

            {lookupError && (
              <p className="text-xs font-semibold text-red-600">{lookupError}</p>
            )}

            {lookupResult && (
              <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-mono font-bold text-[#0B2241]">
                    {lookupResult.application_no}
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full font-bold uppercase text-[10px] ${
                      lookupResult.status === "approved"
                        ? "bg-green-100 text-[#138808]"
                        : lookupResult.status === "rejected"
                        ? "bg-red-100 text-red-700"
                        : "bg-amber-100 text-amber-800"
                    }`}
                  >
                    {lookupResult.status}
                  </span>
                </div>
                <div className="font-bold text-sm text-[#0B2241]">
                  {lookupResult.full_name}
                </div>
                <div className="text-slate-600">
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
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

