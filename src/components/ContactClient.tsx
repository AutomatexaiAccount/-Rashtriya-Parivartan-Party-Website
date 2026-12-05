"use client";

import React, { useState } from "react";
import { MapPin, Mail, Phone, Send, CheckCircle2, X } from "lucide-react";
import { FacebookIcon, InstagramIcon, YoutubeIcon, TwitterXIcon } from "./BrandIcons";
import { useLanguage } from "@/lib/i18n";
import { PageHero } from "./PageHero";

export function ContactClient({
  settings,
}: {
  settings: Record<string, string>;
}) {
  const { t } = useLanguage();
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    state: "",
    subject: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to send message.");
      } else {
        setSent(true);
        setForm({ name: "", email: "", phone: "", state: "", subject: "", message: "" });
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <PageHero
        eyebrow={t("Contact Us", "संपर्क करें")}
        title={t("National Headquarters & Central Office", "राष्ट्रीय मुख्यालय एवं केंद्रीय कार्यालय")}
        subtitle={t(
          "Reach out to Rashtriya Parivartan Party (Akhand Bharat) for official enquiries, media coordination, and organizational support.",
          "आधिकारिक पूछताछ, मीडिया समन्वय और संगठनात्मक सहयोग के लिए राष्ट्रीय परिवर्तन पार्टी (अखंड भारत) से संपर्क करें।"
        )}
        breadcrumb={t("Contact Us", "संपर्क करें")}
        accentColor="saffron"
      />

      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Office Info & Socials */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5 shadow-xs">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#FF6B00] shrink-0 mt-0.5" />
              <div>
                <h2 className="font-extrabold text-[#0B2241] text-sm">
                  {t("National Headquarters", "राष्ट्रीय मुख्यालय")}
                </h2>
                <p className="text-sm text-slate-600 mt-0.5">
                  {t(settings.hq_address_en, settings.hq_address_hi)}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#138808] shrink-0 mt-0.5" />
              <div>
                <h2 className="font-extrabold text-[#0B2241] text-sm">
                  {t("Central Office", "केंद्रीय कार्यालय")}
                </h2>
                <p className="text-sm text-slate-600 mt-0.5">
                  {t(settings.central_office_en, settings.central_office_hi)}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-[#C8102E] shrink-0 mt-0.5" />
              <div>
                <h2 className="font-extrabold text-[#0B2241] text-sm">
                  {t("Official Email", "आधिकारिक ईमेल")}
                </h2>
                <p className="text-sm text-slate-600 mt-0.5">
                  {settings.official_email ||
                    t(
                      "Official email awaiting party verification (manageable via Admin Settings).",
                      "आधिकारिक ईमेल दल द्वारा सत्यापन की प्रतीक्षा में है।"
                    )}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-[#0B2241] shrink-0 mt-0.5" />
              <div>
                <h2 className="font-extrabold text-[#0B2241] text-sm">
                  {t("Contact Number", "संपर्क सूत्र")}
                </h2>
                <p className="text-sm text-slate-600 mt-0.5">
                  {settings.official_phone ||
                    t(
                      "Official helpline number awaiting party release.",
                      "आधिकारिक हेल्पलाइन नंबर जारी होना शेष है।"
                    )}
                </p>
              </div>
            </div>
          </div>

          {/* Official Social Links */}
          <div id="social" className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-3">
            <h3 className="font-extrabold text-[#0B2241]">
              {t("Official Social Media", "आधिकारिक सोशल मीडिया")}
            </h3>
            <div className="grid grid-cols-2 gap-3 text-xs font-semibold">
              {[
                { label: "Facebook", url: settings.facebook_url, icon: FacebookIcon },
                { label: "X (Twitter)", url: settings.twitter_url, icon: TwitterXIcon },
                { label: "Instagram", url: settings.instagram_url, icon: InstagramIcon },
                { label: "YouTube", url: settings.youtube_url, icon: YoutubeIcon },
              ].map((s) => {
                const Icon = s.icon;
                return s.url ? (
                  <a
                    key={s.label}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 p-3 bg-white border border-slate-200 rounded-lg hover:border-[#FF6B00] text-[#0B2241]"
                  >
                    <Icon className="w-4 h-4 text-[#C8102E]" />
                    <span>{s.label}</span>
                  </a>
                ) : (
                  <div
                    key={s.label}
                    className="flex items-center gap-2 p-3 bg-white border border-slate-200 rounded-lg text-slate-400"
                  >
                    <Icon className="w-4 h-4" />
                    <span>{s.label} ({t("Pending", "लंबित")})</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Google Maps Section */}
          <div className="bg-slate-100 border border-slate-200 rounded-2xl p-5 text-xs text-slate-600">
            <div className="font-bold text-[#0B2241] mb-1">
              {t("Office Location Map", "कार्यालय मानचित्र")}
            </div>
            {settings.maps_embed_url ? (
              <iframe
                src={settings.maps_embed_url}
                className="w-full h-56 rounded-lg border-0 mt-2"
                loading="lazy"
                title="Party Office Location"
              />
            ) : (
              <p>
                {t(
                  "Google Maps embed will be activated once verified street-level coordinates for Lucknow HQ / Noida Central Office are provided.",
                  "लखनऊ मुख्यालय / नोएडा केंद्रीय कार्यालय का सटीक पता उपलब्ध होने पर गूगल मैप्स सक्रिय किया जाएगा।"
                )}
              </p>
            )}
          </div>
        </div>

        {/* Right: Contact Form */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm">
          <h2 className="text-xl font-extrabold text-[#0B2241] mb-5">
            {t("Send an Official Enquiry", "आधिकारिक संदेश भेजें")}
          </h2>

          {sent ? (
            <div className="bg-green-50 border border-green-200 rounded-xl p-6 space-y-2">
              <div className="flex items-center gap-2 text-[#138808] font-extrabold">
                <CheckCircle2 className="w-5 h-5" />
                <span>{t("Message Received!", "संदेश प्राप्त हुआ!")}</span>
              </div>
              <p className="text-sm text-slate-700">
                {t(
                  "Thank you for contacting Rashtriya Parivartan Party (Akhand Bharat). Your enquiry has been recorded for review.",
                  "राष्ट्रीय परिवर्तन पार्टी (अखंड भारत) से संपर्क करने के लिए धन्यवाद। आपका संदेश समीक्षा हेतु दर्ज कर लिया गया है।"
                )}
              </p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="text-xs font-bold text-[#0B2241] underline"
              >
                {t("Send Another Enquiry", "एक और संदेश भेजें")}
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
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {t("Phone Number *", "फ़ोन नंबर *")}
                  </label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                    className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm"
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
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    {t("State", "प्रदेश")}
                  </label>
                  <input
                    type="text"
                    value={form.state}
                    onChange={(e) => setForm((f) => ({ ...f, state: e.target.value }))}
                    className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {t("Subject *", "विषय *")}
                </label>
                <input
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
                  className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  {t("Message *", "संदेश *")}
                </label>
                <textarea
                  rows={5}
                  required
                  value={form.message}
                  onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                  className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 bg-[#0B2241] hover:bg-[#13315C] text-white font-bold text-sm px-6 py-3 rounded-lg"
              >
                <Send className="w-4 h-4" />
                <span>{submitting ? t("Sending...", "भेजा जा रहा है...") : t("Submit Enquiry", "संदेश भेजें")}</span>
              </button>
            </form>
          )}
        </div>
      </section>

      {sent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B2241]/60 backdrop-blur-sm p-4">
          <div className="relative bg-white rounded-3xl shadow-2xl max-w-md w-full overflow-hidden border border-slate-200">
            <div className="h-1.5 w-full tricolor-accent-line" />
            <button
              type="button"
              onClick={() => setSent(false)}
              aria-label="Close"
              className="absolute top-4 right-4 p-1.5 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="pt-8 pb-5 px-7 text-center bg-gradient-to-b from-emerald-50/90 to-white">
              <div className="w-16 h-16 mx-auto rounded-full flex items-center justify-center text-white shadow-lg ring-8 ring-emerald-100 bg-gradient-to-br from-emerald-500 to-[#138808]">
                <CheckCircle2 className="w-8 h-8" />
              </div>
            </div>
            <div className="px-7 pb-7 text-center space-y-4">
              <h3 className="text-xl font-extrabold text-[#0B2241]">
                {t("Enquiry Submitted!", "संदेश सफलतापूर्वक प्राप्त!")}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                {t(
                  "Thank you for contacting Rashtriya Parivartan Party (Akhand Bharat). Our team will review your message shortly.",
                  "राष्ट्रीय परिवर्तन पार्टी (अखंड भारत) से संपर्क करने के लिए धन्यवाद। हमारी टीम शीघ्र ही आपके संदेश की समीक्षा करेगी।"
                )}
              </p>
              <button
                type="button"
                onClick={() => setSent(false)}
                className="w-full py-3 rounded-xl text-sm font-bold bg-gradient-to-r from-[#138808] to-emerald-700 text-white shadow-md"
              >
                {t("Done", "ठीक है")}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

