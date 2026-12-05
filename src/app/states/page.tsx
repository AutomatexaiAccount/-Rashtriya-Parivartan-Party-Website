import React from "react";
import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";
import { getAllStates, getSocialLinks } from "@/lib/queries";
import { MapPin, ArrowRight, CheckCircle2, Clock } from "lucide-react";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "State & District Organizations",
  description:
    "Explore Rashtriya Parivartan Party (Akhand Bharat) state organizations across all 28 States and 8 Union Territories of India.",
};

export default function StatesPage() {
  const socialLinks = getSocialLinks();
  const states = getAllStates();

  return (
    <SiteShell socialLinks={socialLinks}>
      <section className="bg-[#0B2241] text-white py-12 border-b-4 border-[#FF6B00]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <span className="text-xs font-bold uppercase tracking-wider text-[#FF6B00]">
            State Organizations | प्रदेश संगठन
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold mt-1">
            All-India State & Union Territory Units
          </h1>
          <p className="text-sm text-slate-300 mt-2 max-w-2xl">
            Select a State or Union Territory to view state leadership, district organizations, assembly units, local office details, and state updates.
          </p>
        </div>
      </section>

      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {states.map((s) => (
            <Link
              key={s.slug}
              href={`/states/${s.slug}`}
              className="group bg-white border border-slate-200 rounded-xl p-5 hover:border-[#FF6B00] hover:shadow-md transition-all flex flex-col justify-between gap-3"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h2 className="text-base font-extrabold text-[#0B2241] group-hover:text-[#C8102E]">
                    {s.name_en}
                  </h2>
                  <p className="text-xs font-semibold text-slate-600">{s.name_hi}</p>
                </div>
                {s.status === "active" ? (
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold bg-green-100 text-[#138808] px-2 py-0.5 rounded-full">
                    <CheckCircle2 className="w-3 h-3" />
                    Active
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold bg-amber-50 text-amber-700 px-2 py-0.5 rounded-full">
                    <Clock className="w-3 h-3" />
                    Setup Pending
                  </span>
                )}
              </div>

              <div className="text-xs text-slate-500 flex items-center justify-between pt-2 border-t border-slate-100">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#FF6B00]" />
                  {s.capital} • {s.districts_count} Districts
                </span>
                <ArrowRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#C8102E]" />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </SiteShell>
  );
}

