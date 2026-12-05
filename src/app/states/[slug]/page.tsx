import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { SiteShell } from "@/components/SiteShell";
import {
  getSocialLinks,
  getStateBySlug,
  getVerifiedLeaders,
  getPublishedNews,
  getPublishedEvents,
} from "@/lib/queries";
import { ArrowLeft, MapPin, Phone, Mail, Users, Info } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function StateDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const state = await getStateBySlug(slug);
  if (!state) notFound();

  const socialLinks = await getSocialLinks();
  const stateLeaders = (await getVerifiedLeaders()).filter(
    (l) => l.state_name.toLowerCase() === state.name_en.toLowerCase()
  );
  const news = (await getPublishedNews()).slice(0, 3);
  const events = (await getPublishedEvents()).slice(0, 3);

  return (
    <SiteShell socialLinks={socialLinks}>
      <section className="bg-[#0B2241] text-white py-10 border-b-4 border-[#138808]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-2">
          <Link
            href="/states"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-300 hover:underline"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All States & Union Territories</span>
          </Link>
          <h1 className="text-2xl sm:text-4xl font-extrabold">
            {state.name_en} ({state.name_hi})
          </h1>
          <p className="text-sm text-slate-300">
            Capital: {state.capital} • Districts: {state.districts_count} • Rashtriya Parivartan Party (Akhand Bharat) State Unit
          </p>
        </div>
      </section>

      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        {/* Local Office Info */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-[#FF6B00] shrink-0 mt-0.5" />
            <div>
              <div className="text-xs font-bold uppercase text-slate-500">State Office Address</div>
              <div className="text-sm font-semibold text-[#0B2241] mt-1">
                {state.office_address || "State office address awaiting official party update."}
              </div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Phone className="w-5 h-5 text-[#138808] shrink-0 mt-0.5" />
            <div>
              <div className="text-xs font-bold uppercase text-slate-500">Contact Number</div>
              <div className="text-sm font-semibold text-[#0B2241] mt-1">
                {state.contact_phone || "Awaiting verified state contact number."}
              </div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Mail className="w-5 h-5 text-[#C8102E] shrink-0 mt-0.5" />
            <div>
              <div className="text-xs font-bold uppercase text-slate-500">Official Email</div>
              <div className="text-sm font-semibold text-[#0B2241] mt-1">
                {state.contact_email || "Awaiting verified state email."}
              </div>
            </div>
          </div>
        </div>

        {/* State Leadership & District/Assembly Units */}
        <div className="space-y-4">
          <h2 className="text-xl font-extrabold text-[#0B2241] flex items-center gap-2">
            <Users className="w-5 h-5 text-[#C8102E]" />
            <span>State, District & Assembly Leadership</span>
          </h2>
          {stateLeaders.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {stateLeaders.map((l) => (
                <Link
                  key={l.id}
                  href={`/leadership/${l.id}`}
                  className="bg-white border border-slate-200 rounded-xl p-4 flex items-center gap-4 hover:shadow-md transition-shadow"
                >
                  <div className="relative w-16 h-16 rounded-full overflow-hidden bg-amber-50 shrink-0">
                    <Image
                      src={l.photo_url || "/images/party-logo.png"}
                      alt={l.name_en}
                      fill
                      className="object-cover object-top"
                    />
                  </div>
                  <div>
                    <h3 className="font-bold text-[#0B2241]">{l.name_en}</h3>
                    <p className="text-xs font-semibold text-[#C8102E]">{l.designation_en}</p>
                    <p className="text-[11px] text-slate-500">
                      {[l.district_name, l.assembly_name].filter(Boolean).join(" • ") || "State Unit"}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 flex items-start gap-3 text-sm text-slate-700">
              <Info className="w-5 h-5 text-[#FF6B00] shrink-0 mt-0.5" />
              <span>
                State, district, and assembly office bearers for {state.name_en} will be displayed here once appointed and published via the Admin Dashboard.
              </span>
            </div>
          )}
        </div>

        {/* State News & Events */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 space-y-3">
            <h3 className="font-extrabold text-[#0B2241]">State News & Announcements</h3>
            {news.length > 0 ? (
              <ul className="space-y-2 text-xs">
                {news.map((n) => (
                  <li key={n.id}>
                    <Link href={`/media/article/${n.slug}`} className="font-semibold text-[#0B2241] hover:text-[#C8102E]">
                      {n.title_en}
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-slate-500">No state news published yet.</p>
            )}
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 space-y-3">
            <h3 className="font-extrabold text-[#0B2241]">State Events & Meetings</h3>
            {events.length > 0 ? (
              <ul className="space-y-2 text-xs">
                {events.map((ev) => (
                  <li key={ev.id}>
                    <Link href={`/events/${ev.slug}`} className="font-semibold text-[#0B2241] hover:text-[#138808]">
                      {ev.title_en} ({ev.event_date})
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-slate-500">No state events scheduled yet.</p>
            )}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}

