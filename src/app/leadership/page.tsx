import React from "react";
import Link from "next/link";
import Image from "next/image";
import { SiteShell } from "@/components/SiteShell";
import { PageHero } from "@/components/PageHero";
import { getSocialLinks, getVerifiedLeaders } from "@/lib/queries";
import { ArrowRight, Award, Info } from "lucide-react";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "National Leadership",
  description:
    "Official Leadership of Rashtriya Parivartan Party (Akhand Bharat) led by National President Shri Anendra Kumar Singh.",
};

export default async function LeadershipPage() {
  const socialLinks = await getSocialLinks();
  const leaders = await getVerifiedLeaders();
  const president = leaders.find((l) => l.category === "national_president") || leaders[0];
  const others = leaders.filter((l) => l.id !== president?.id);

  return (
    <SiteShell socialLinks={socialLinks}>
      <PageHero
        eyebrow="National Leadership | राष्ट्रीय नेतृत्व"
        title="Party Leadership Directory"
        subtitle="Official verified leadership of Rashtriya Parivartan Party (Akhand Bharat). Only party-approved profiles and designations are displayed."
        breadcrumb="Leadership"
        accentColor="red"
      />

      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
        {/* Featured National President Profile */}
        {president && (
          <div className="bg-gradient-to-br from-white via-amber-50/40 to-slate-50 border border-slate-200 rounded-2xl overflow-hidden shadow-md grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-4 relative min-h-[360px] bg-amber-50">
              <Image
                src={president.photo_url || "/images/president-portrait.jpg"}
                alt={president.name_en}
                fill
                className="object-cover object-top"
              />
            </div>
            <div className="lg:col-span-8 p-6 sm:p-10 space-y-5">
              <div className="inline-flex items-center gap-1.5 bg-[#C8102E] text-white text-xs font-bold uppercase px-3 py-1 rounded">
                <Award className="w-3.5 h-3.5" />
                <span>{president.designation_hi} | {president.designation_en}</span>
              </div>
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B2241]">
                  {president.name_en.includes("Krantikari")
                    ? president.name_en
                    : `${president.name_en} ‘Krantikari’`}
                </h2>
                <p className="text-lg font-bold text-[#FF6B00] mt-0.5">
                  {president.name_hi.includes("क्रांतिकारी")
                    ? president.name_hi
                    : `${president.name_hi} ‘क्रांतिकारी’`}
                </p>
              </div>
              <div className="space-y-3 text-sm text-slate-700 leading-relaxed">
                <p>{president.bio_en}</p>
                <p className="text-slate-600">{president.bio_hi}</p>
              </div>
              <div className="bg-white border border-slate-200 rounded-xl p-4 space-y-1.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#0B2241]">
                  Official Responsibilities / आधिकारिक दायित्व
                </h3>
                <p className="text-xs sm:text-sm text-slate-700">{president.responsibilities_en}</p>
                <p className="text-xs sm:text-sm text-slate-600">{president.responsibilities_hi}</p>
              </div>
              <div className="pt-2">
                <Link
                  href={`/leadership/${president.id}`}
                  className="inline-flex items-center gap-2 bg-[#0B2241] hover:bg-[#13315C] text-white text-sm font-bold px-5 py-2.5 rounded-md transition-colors"
                >
                  <span>Open Full Official Profile</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Founder's Message: 'Krantikari' Active Worker Pledge */}
        <div className="bg-gradient-to-r from-[#071529] via-[#0B2241] to-[#13315C] text-white rounded-2xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
          <div className="h-1.5 w-full tricolor-accent-line absolute top-0 left-0 right-0" />
          <div className="space-y-2.5 pt-1">
            <span className="inline-block px-3 py-1 rounded-full bg-gradient-to-r from-[#FF6B00] to-[#C8102E] text-white text-[11px] font-extrabold uppercase tracking-wider">
              Founder&apos;s Message • ‘क्रांतिकारी’ संकल्प
            </span>
            <h3 className="text-lg sm:text-xl font-extrabold text-amber-300">
              अनेन्द्र कुमार सिंह ‘क्रांतिकारी’ | Anendra Kumar Singh ‘Krantikari’
            </h3>
            <p className="text-sm sm:text-base text-slate-100 leading-relaxed">
              &ldquo;क्रांतिकारी का मतलब जानते हुए सभी सक्रिय कार्यकर्ता अपने नाम के आगे ‘क्रांतिकारी’ का उपयोग करेंगे—यह हमारे सच्चे क्रांतिकारियों को असली श्रद्धांजलि होगी। अब देश में क्रांतिकारी राष्ट्र निर्माण में न सिर्फ योगदान करेंगे, अपितु राष्ट्र हित सर्वोपरि एवं आम जनता को न्याय हमारा उद्देश्य होगा।&rdquo;
            </p>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              &ldquo;All active workers will use the title ‘Krantikari’ (Revolutionary) with their names as a true tribute to our real revolutionaries—contributing not only to nation-building, but upholding National Interest Above All and Justice for the Common Citizen.&rdquo;
            </p>
          </div>
        </div>

        {/* Other Verified Office Bearers */}
        <div>
          <h2 className="text-xl font-extrabold text-[#0B2241] mb-4">
            National & State Office Bearers / राष्ट्रीय एवं प्रदेश पदाधिकारी
          </h2>
          {others.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {others.map((l) => (
                <Link
                  key={l.id}
                  href={`/leadership/${l.id}`}
                  className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs hover:shadow-lg transition-all flex flex-col"
                >
                  <div className="relative h-64 bg-slate-100">
                    <Image
                      src={l.photo_url || "/images/party-logo.png"}
                      alt={l.name_en}
                      fill
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="p-4 space-y-1">
                    <h3 className="font-bold text-[#0B2241]">{l.name_en}</h3>
                    <p className="text-xs font-semibold text-[#C8102E]">{l.designation_en}</p>
                    {l.state_name && <p className="text-xs text-slate-500">{l.state_name}</p>}
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 flex items-start gap-3">
              <Info className="w-5 h-5 text-[#FF6B00] shrink-0 mt-0.5" />
              <div className="text-sm text-slate-700">
                Additional National Office Bearers, State Presidents, and Organizational Leaders will appear here once officially appointed and published via the{" "}
                <Link href="/admin" className="font-bold text-[#0B2241] underline">
                  Admin CMS Dashboard
                </Link>
                .
              </div>
            </div>
          )}
        </div>
      </section>
    </SiteShell>
  );
}

