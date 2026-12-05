import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { SiteShell } from "@/components/SiteShell";
import { getLeaderById, getPublishedEvents, getPublishedNews, getSocialLinks } from "@/lib/queries";
import { ArrowLeft, Award, Calendar, Newspaper, ShieldCheck } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function LeaderProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const leader = await getLeaderById(Number(id));
  if (!leader) notFound();

  const socialLinks = await getSocialLinks();
  const announcements = (await getPublishedNews("announcement")).slice(0, 3);
  const speeches = (await getPublishedNews("speech")).slice(0, 3);
  const events = (await getPublishedEvents()).slice(0, 2);

  return (
    <SiteShell socialLinks={socialLinks}>
      <div className="bg-slate-50 border-b border-slate-200 py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <Link
            href="/leadership"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B2241] hover:text-[#C8102E]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to National Leadership / राष्ट्रीय नेतृत्व पर लौटें</span>
          </Link>
        </div>
      </div>

      <section className="py-10 sm:py-14 max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Profile Card */}
          <div className="lg:col-span-4 space-y-4">
            <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-md">
              <div className="relative h-96 bg-amber-50">
                <Image
                  src={leader.photo_url || "/images/president-portrait.jpg"}
                  alt={leader.name_en}
                  fill
                  className="object-cover object-top"
                />
              </div>
              <div className="p-6 space-y-2 border-t border-slate-100">
                <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase bg-[#C8102E] text-white px-2.5 py-1 rounded">
                  <Award className="w-3 h-3" />
                  {leader.designation_hi}
                </span>
                <h1 className="text-2xl font-extrabold text-[#0B2241]">
                  {leader.name_en}
                </h1>
                <p className="text-base font-bold text-[#FF6B00]">{leader.name_hi}</p>
                <p className="text-xs font-semibold text-slate-600">
                  {leader.designation_en}
                </p>
                {leader.state_name && (
                  <p className="text-xs text-slate-500">State: {leader.state_name}</p>
                )}
              </div>
            </div>
          </div>

          {/* Right Details */}
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-4">
              <h2 className="text-xl font-extrabold text-[#0B2241] border-b border-slate-100 pb-3">
                Biography / जीवन परिचय
              </h2>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                {leader.bio_en}
              </p>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {leader.bio_hi}
              </p>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-4">
              <h2 className="text-xl font-extrabold text-[#0B2241] flex items-center gap-2 border-b border-slate-100 pb-3">
                <ShieldCheck className="w-5 h-5 text-[#138808]" />
                <span>Official Responsibilities / आधिकारिक दायित्व</span>
              </h2>
              <p className="text-sm text-slate-700 leading-relaxed">
                {leader.responsibilities_en || "Awaiting official party notification."}
              </p>
              <p className="text-sm text-slate-600 leading-relaxed">
                {leader.responsibilities_hi || "आधिकारिक अधिसूचना प्रतीक्षारत।"}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
                <h3 className="font-extrabold text-[#0B2241] flex items-center gap-2">
                  <Newspaper className="w-4 h-4 text-[#C8102E]" />
                  <span>Public Announcements</span>
                </h3>
                {announcements.length > 0 ? (
                  <ul className="space-y-2 text-xs">
                    {announcements.map((a) => (
                      <li key={a.id}>
                        <Link href={`/media/article/${a.slug}`} className="font-semibold text-[#0B2241] hover:text-[#C8102E]">
                          {a.title_en}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-xs text-slate-500">
                    Public announcements will appear here when published via the Admin Dashboard.
                  </p>
                )}
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3">
                <h3 className="font-extrabold text-[#0B2241] flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#FF6B00]" />
                  <span>Speeches & Media Appearances</span>
                </h3>
                {speeches.length > 0 || events.length > 0 ? (
                  <ul className="space-y-2 text-xs">
                    {speeches.map((s) => (
                      <li key={s.id}>
                        <Link href={`/media/article/${s.slug}`} className="font-semibold text-[#0B2241] hover:text-[#C8102E]">
                          {s.title_en}
                        </Link>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-xs text-slate-500">
                    Official speeches and media appearances will be listed here once supplied by the party.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}

