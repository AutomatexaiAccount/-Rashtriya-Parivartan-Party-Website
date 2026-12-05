"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  Lock,
  Mail,
  Eye,
  EyeOff,
  ArrowLeft,
  ArrowRight,
  Database,
  Globe,
  ShieldCheck,
  Phone,
  MessageCircle,
  ExternalLink,
  Headphones,
} from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Invalid email or password.");
      } else {
        router.push("/admin");
        router.refresh();
      }
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#061224] relative flex items-center justify-center p-4 sm:p-8 overflow-hidden">
      {/* Ambient Tricolor Glows */}
      <div className="pointer-events-none absolute -top-32 -left-32 w-96 h-96 rounded-full bg-[#FF6B00]/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-[#138808]/20 blur-3xl" />
      <div className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full bg-[#C8102E]/10 blur-3xl" />

      {/* Centered Executive Shell */}
      <div className="relative z-10 w-full max-w-5xl bg-white/5 backdrop-blur-md border border-white/15 rounded-3xl shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12">
        {/* Left: RPP Command Identity */}
        <div className="lg:col-span-6 p-7 sm:p-10 text-white flex flex-col justify-between bg-gradient-to-br from-[#0B2241]/95 via-[#0E294D]/90 to-[#071529]/95">
          <div className="space-y-7">
            {/* Party Emblem + Bilingual Title */}
            <div className="flex items-center gap-4">
              <div className="relative w-16 h-16 rounded-full bg-white p-1 shrink-0 shadow-lg ring-4 ring-[#FF6B00]/30">
                <Image
                  src="/images/party-logo.png"
                  alt="Rashtriya Parivartan Party Official Emblem"
                  fill
                  className="object-contain p-1"
                />
              </div>
              <div>
                <div className="text-lg sm:text-xl font-extrabold tracking-tight leading-snug">
                  राष्ट्रीय परिवर्तन पार्टी{" "}
                  <span className="text-[#FF6B00]">(अखंड भारत)</span>
                </div>
                <div className="text-xs font-semibold text-slate-300">
                  Rashtriya Parivartan Party (Akhand Bharat)
                </div>
              </div>
            </div>

            {/* Founder Mini Strip */}
            <div className="flex items-center gap-3 bg-white/5 border border-white/10 rounded-2xl p-3">
              <div className="relative w-11 h-11 rounded-full overflow-hidden shrink-0 border-2 border-amber-400/70">
                <Image
                  src="/images/president-portrait.jpg"
                  alt="Shri Anendra Kumar Singh"
                  fill
                  className="object-cover object-top"
                />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-bold text-white truncate">
                  Shri Anendra Kumar Singh
                </div>
                <div className="text-[11px] text-amber-300 truncate">
                  National President • Lucknow HQ & Noida Central Office
                </div>
              </div>
            </div>

            {/* Glassmorphic Feature Cards */}
            <div className="space-y-2.5">
              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white/5 border border-white/10">
                <Database className="w-4 h-4 text-[#FF6B00] shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold text-white">Supabase Cloud Sync</div>
                  <div className="text-[11px] text-slate-300">
                    Real-time PostgreSQL database &amp; cloud media storage.
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white/5 border border-white/10">
                <Globe className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold text-white">Bilingual National CMS</div>
                  <div className="text-[11px] text-slate-300">
                    Publish Hindi &amp; English news, events, leadership &amp; state updates.
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white/5 border border-white/10">
                <ShieldCheck className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <div>
                  <div className="text-xs font-bold text-white">Audit Logs &amp; Role Access</div>
                  <div className="text-[11px] text-slate-300">
                    Encrypted JWT authentication with full activity tracking.
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom AutomateX Credit */}
          <div className="pt-6 mt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-300">
            <div className="flex items-center gap-2 text-emerald-400 font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Portal Online</span>
            </div>
            <a
              href="https://automatexai.co.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#FF6B00] transition-colors font-semibold"
            >
              Developed &amp; Maintained by <span className="text-amber-300">AutomateX</span>
            </a>
          </div>
        </div>

        {/* Right: Crisp Sign-In Card */}
        <div className="lg:col-span-6 bg-white flex flex-col justify-between">
          <div className="h-1.5 w-full tricolor-accent-line" />

          <div className="p-7 sm:p-10 space-y-6 flex-1 flex flex-col justify-center">
            <div className="space-y-1">
              <span className="inline-block text-[10px] font-extrabold uppercase tracking-widest text-[#C8102E] bg-red-50 px-2.5 py-1 rounded-full">
                Authorized Access Only
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0B2241] pt-1">
                CMS Command Login
              </h1>
              <p className="text-xs sm:text-sm text-slate-500">
                Sign in with your administrator credentials to manage the portal.
              </p>
            </div>

            {error && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-red-700">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Admin Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="admin@rppakhandbharat.org"
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FF6B00]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full pl-10 pr-10 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FF6B00]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#0B2241] via-[#13315C] to-[#0B2241] hover:brightness-110 disabled:opacity-60 text-white font-bold text-sm py-3.5 rounded-xl shadow-lg transition-all"
              >
                <span>{loading ? "Signing In..." : "Sign In to RPP CMS"}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {/* Compact AutomateX Support Strip */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-3.5 space-y-2.5 text-xs">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 font-extrabold text-[#0B2241] text-[11px] uppercase tracking-wider">
                  <Headphones className="w-3.5 h-3.5 text-[#FF6B00]" />
                  AutomateX Tech Support
                </span>
                <a
                  href="https://automatexai.co.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-[#0B2241] hover:text-[#FF6B00]"
                >
                  <span>automatexai.co.in</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <a
                  href="tel:+917426016636"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg font-semibold text-slate-700 hover:border-[#0B2241]"
                >
                  <Phone className="w-3 h-3 text-[#138808]" />
                  +91 7426016636
                </a>
                <a
                  href="https://wa.me/917426016636"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-emerald-50 border border-emerald-200 rounded-lg font-semibold text-[#138808] hover:bg-emerald-100"
                >
                  <MessageCircle className="w-3 h-3" />
                  WhatsApp
                </a>
                <a
                  href="mailto:support@digifysoft.in"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg font-semibold text-slate-700 hover:border-[#0B2241]"
                >
                  <Mail className="w-3 h-3 text-[#C8102E]" />
                  support@digifysoft.in
                </a>
              </div>
            </div>

            <div className="text-center pt-1">
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-[#C8102E]"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Return to Public Website</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
