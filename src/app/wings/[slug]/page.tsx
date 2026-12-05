import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteShell } from "@/components/SiteShell";
import { getSocialLinks, getWingPage } from "@/lib/queries";
import { Users, Calendar, Newspaper, Info } from "lucide-react";

export const dynamic = "force-dynamic";

const WING_SLUGS = [
  { slug: "national-council", en: "National Council", hi: "राष्ट्रीय परिषद" },
  { slug: "national-executive", en: "National Executive", hi: "राष्ट्रीय कार्यकारिणी" },
  { slug: "womens-wing", en: "Women's Wing", hi: "महिला प्रकोष्ठ" },
  { slug: "youth-wing", en: "Youth Wing", hi: "युवा प्रकोष्ठ" },
  { slug: "farmers-wing", en: "Farmers' Wing", hi: "किसान प्रकोष्ठ" },
  { slug: "departments", en: "Cells & Departments", hi: "प्रकोष्ठ एवं विभाग" },
];

export default async function WingPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = getWingPage(slug);
  if (!page) notFound();

  const socialLinks = getSocialLinks();

  return (
    <SiteShell socialLinks={socialLinks}>
      <section className="bg-[#0B2241] text-white py-12 border-b-4 border-[#FF6B00]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <span className="text-xs font-bold uppercase tracking-wider text-[#FF6B00]">
            Party Councils & Wings | परिषद एवं प्रकोष्ठ
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold mt-1">
            {page.title_en}
          </h1>
          <p className="text-lg font-bold text-amber-200 mt-1">{page.title_hi}</p>
        </div>
      </section>

      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <aside className="lg:col-span-3 space-y-2">
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 space-y-1">
            <div className="text-xs font-bold uppercase text-slate-500 px-2 py-1">
              Councils & Wings
            </div>
            {WING_SLUGS.map((w) => (
              <Link
                key={w.slug}
                href={`/wings/${w.slug}`}
                className={`block px-3 py-2 rounded-lg text-xs font-semibold ${
                  w.slug === slug
                    ? "bg-[#0B2241] text-white"
                    : "text-slate-700 hover:bg-slate-200/70"
                }`}
              >
                {w.en} / {w.hi}
              </Link>
            ))}
          </div>
        </aside>

        <div className="lg:col-span-9 space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-4 shadow-xs">
            <h2 className="text-xl font-extrabold text-[#0B2241]">
              Overview & Responsibilities / परिचय एवं दायित्व
            </h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              {page.content_en}
            </p>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              {page.content_hi}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-2">
              <Users className="w-5 h-5 text-[#C8102E]" />
              <h3 className="font-bold text-[#0B2241] text-sm">Office Bearers</h3>
              <p className="text-xs text-slate-600">
                Verified office bearers will be listed here upon official appointment.
              </p>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-2">
              <Calendar className="w-5 h-5 text-[#138808]" />
              <h3 className="font-bold text-[#0B2241] text-sm">Activities & Programmes</h3>
              <p className="text-xs text-slate-600">
                Wing-specific meetings and outreach drives will appear here once scheduled.
              </p>
            </div>
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-2">
              <Newspaper className="w-5 h-5 text-[#FF6B00]" />
              <h3 className="font-bold text-[#0B2241] text-sm">Announcements</h3>
              <p className="text-xs text-slate-600">
                Official notifications and circulars will be published via CMS Admin.
              </p>
            </div>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-3 text-xs sm:text-sm text-amber-900">
            <Info className="w-5 h-5 text-[#FF6B00] shrink-0 mt-0.5" />
            <span>
              Content, office bearers, and photographs for {page.title_en} can be managed directly from the{" "}
              <Link href="/admin" className="font-bold underline">
                Admin CMS Dashboard
              </Link>
              .
            </span>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}

