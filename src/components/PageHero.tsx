import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronRight } from "lucide-react";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  breadcrumb?: string;
  accentColor?: "saffron" | "red" | "green";
  rightSlot?: React.ReactNode;
}

export function PageHero({
  eyebrow,
  title,
  subtitle,
  breadcrumb,
  accentColor = "saffron",
  rightSlot,
}: PageHeroProps) {
  const borderClass =
    accentColor === "red"
      ? "border-[#C8102E]"
      : accentColor === "green"
      ? "border-[#138808]"
      : "border-[#FF6B00]";

  return (
    <section
      className={`relative bg-gradient-to-br from-[#071529] via-[#0B2241] to-[#13315C] text-white py-12 sm:py-16 border-b-4 ${borderClass} overflow-hidden`}
    >
      {/* Subtle Ambient Glows */}
      <div className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full bg-[#FF6B00]/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 right-1/4 w-72 h-72 rounded-full bg-[#138808]/15 blur-3xl" />

      {/* Subtle Official Emblem Watermark */}
      <div className="pointer-events-none hidden md:block absolute -right-12 top-1/2 -translate-y-1/2 w-72 h-72 opacity-10">
        <Image src="/images/party-logo.png" alt="" fill className="object-contain" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2.5 max-w-3xl">
          {breadcrumb && (
            <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-300">
              <Link href="/" className="hover:text-[#FF6B00] transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3 h-3 text-slate-400" />
              <span className="text-amber-300">{breadcrumb}</span>
            </div>
          )}

          <div>
            <span className="inline-block text-[11px] font-extrabold uppercase tracking-widest text-[#FF6B00] bg-white/5 border border-white/10 px-3 py-1 rounded-full">
              {eyebrow}
            </span>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
            {title}
          </h1>

          {subtitle && (
            <p className="text-sm sm:text-base text-slate-200/90 leading-relaxed max-w-2xl">
              {subtitle}
            </p>
          )}
        </div>

        {rightSlot && <div className="shrink-0">{rightSlot}</div>}
      </div>
    </section>
  );
}

