"use client";

import React, { useState, useEffect, useRef } from "react";
import Script from "next/script";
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
  ShieldCheck,
  Phone,
  MessageCircle,
} from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState("");
  const [scriptLoaded, setScriptLoaded] = useState(false);
  const turnstileRef = useRef<HTMLDivElement | null>(null);
  const widgetIdRef = useRef<string | null>(null);
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "";

  useEffect(() => {
    if (!siteKey) return;
    const win = window as unknown as {
      turnstile?: {
        render: (
          el: HTMLElement,
          opts: {
            sitekey: string;
            theme?: "light" | "dark" | "auto";
            callback: (token: string) => void;
            "expired-callback"?: () => void;
            "error-callback"?: () => void;
          }
        ) => string;
        reset: (id: string) => void;
      };
    };

    const tryRender = () => {
      if (!turnstileRef.current || !win.turnstile || widgetIdRef.current) return false;
      widgetIdRef.current = win.turnstile.render(turnstileRef.current, {
        sitekey: siteKey,
        theme: "light",
        callback: (token: string) => setTurnstileToken(token),
        "expired-callback": () => setTurnstileToken(""),
        "error-callback": () => setTurnstileToken(""),
      });
      return true;
    };

    if (tryRender()) return;
    const interval = setInterval(() => {
      if (tryRender()) clearInterval(interval);
    }, 200);
    return () => clearInterval(interval);
  }, [siteKey, scriptLoaded]);

  const resetTurnstile = () => {
    setTurnstileToken("");
    const win = window as unknown as {
      turnstile?: { reset: (id: string) => void };
    };
    if (widgetIdRef.current && win.turnstile) {
      win.turnstile.reset(widgetIdRef.current);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (siteKey && !turnstileToken) {
      setError("Please complete the security verification.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, turnstileToken }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Invalid email or password.");
        resetTurnstile();
      } else {
        router.push("/admin");
        router.refresh();
      }
    } catch {
      setError("Network error. Please try again.");
      resetTurnstile();
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F0F2F5] flex flex-col justify-center items-center px-4 py-6">
      {siteKey && (
        <Script
          src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
          strategy="afterInteractive"
          onLoad={() => setScriptLoaded(true)}
        />
      )}

      <div className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left: Clean Facebook/Instagram-style Brand Column */}
        <div className="lg:col-span-6 text-center lg:text-left space-y-4">
          <div className="inline-flex items-center gap-3.5">
            <div className="relative w-14 h-14 rounded-full bg-white p-1 shadow-md ring-2 ring-[#FF6B00]/30 shrink-0">
              <Image
                src="/images/party-logo.png"
                alt="Rashtriya Parivartan Party Official Emblem"
                fill
                className="object-contain p-1"
              />
            </div>
            <div className="text-left">
              <h1 className="text-xl sm:text-2xl font-extrabold text-[#0B2241] tracking-tight leading-tight">
                राष्ट्रीय परिवर्तन पार्टी{" "}
                <span className="text-[#FF6B00]">(अखंड भारत)</span>
              </h1>
              <p className="text-xs font-semibold text-slate-500">
                Rashtriya Parivartan Party (Akhand Bharat)
              </p>
            </div>
          </div>

          <p className="text-base sm:text-lg text-slate-600 font-medium leading-relaxed max-w-md mx-auto lg:mx-0">
            Official Content Management System for managing party news, events,
            leadership, and memberships.
          </p>

          <div className="inline-flex items-center gap-2.5 bg-white border border-slate-200/80 rounded-full pl-1.5 pr-4 py-1.5 shadow-sm">
            <div className="relative w-7 h-7 rounded-full overflow-hidden border border-amber-400 shrink-0">
              <Image
                src="/images/president-portrait.jpg"
                alt="Shri Anendra Kumar Singh"
                fill
                className="object-cover object-top"
              />
            </div>
            <span className="text-xs font-semibold text-slate-700">
              Shri Anendra Kumar Singh &lsquo;Krantikari&rsquo; • National President
            </span>
          </div>
        </div>

        {/* Right: Compact, Crisp Login Card */}
        <div className="lg:col-span-6 w-full max-w-[400px] mx-auto">
          <div className="bg-white rounded-2xl shadow-xl border border-slate-200/80 overflow-hidden">
            <div className="h-1 bg-gradient-to-r from-[#FF6B00] via-slate-200 to-[#138808]" />

            <div className="p-6 sm:p-7 space-y-4">
              <div className="text-center">
                <h2 className="text-xl font-extrabold text-[#0B2241]">
                  CMS Admin Login
                </h2>
                <p className="text-xs text-slate-500 mt-0.5">
                  Sign in with your authorized credentials
                </p>
              </div>

              {error && (
                <div className="bg-red-50 border border-red-200 text-red-700 text-xs font-semibold px-3.5 py-2.5 rounded-xl text-center">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-3.5">
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Admin email address"
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B2241]"
                  />
                </div>

                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Password"
                    className="w-full pl-10 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0B2241]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>

                {siteKey && (
                  <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200 bg-slate-50/70 py-2 px-2">
                    <div
                      ref={turnstileRef}
                      className="min-h-[65px] flex items-center justify-center"
                    />
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading || (Boolean(siteKey) && !turnstileToken)}
                  className="w-full flex items-center justify-center gap-2 bg-[#0B2241] hover:bg-[#13315C] disabled:opacity-50 text-white font-bold text-sm py-2.5 rounded-xl shadow-md transition-all"
                >
                  <span>{loading ? "Signing In..." : "Log In"}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>

              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                <Link
                  href="/"
                  className="inline-flex items-center gap-1 font-semibold hover:text-[#0B2241]"
                >
                  <ArrowLeft className="w-3 h-3" />
                  Public Website
                </Link>
                <div className="flex items-center gap-2.5">
                  <a
                    href="tel:+917426016636"
                    className="inline-flex items-center gap-1 font-semibold hover:text-[#0B2241]"
                  >
                    <Phone className="w-3 h-3 text-[#FF6B00]" />
                    Support
                  </a>
                  <a
                    href="https://wa.me/917426016636"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#138808] hover:underline"
                  >
                    <MessageCircle className="w-3 h-3" />
                    WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>

          <p className="mt-3 text-center text-[11px] text-slate-400 flex items-center justify-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-[#138808]" />
            Secured by AutomateX • Supabase &amp; Cloudflare Turnstile
          </p>
        </div>
      </div>
    </div>
  );
}
