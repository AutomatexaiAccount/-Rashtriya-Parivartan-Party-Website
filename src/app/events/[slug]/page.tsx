import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { SiteShell } from "@/components/SiteShell";
import { getEventBySlug, getSocialLinks } from "@/lib/queries";
import { ArrowLeft, Calendar, Clock, MapPin } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function EventDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const event = await getEventBySlug(slug);
  if (!event) notFound();

  const socialLinks = await getSocialLinks();

  return (
    <SiteShell socialLinks={socialLinks}>
      <article className="py-10 sm:py-14 max-w-4xl mx-auto px-4 sm:px-6 space-y-6">
        <Link
          href="/events"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B2241] hover:text-[#C8102E]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Events & Activities</span>
        </Link>

        <header className="space-y-3">
          <div className="flex flex-wrap items-center gap-4 text-xs font-bold text-[#138808]">
            <span className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              {event.event_date}
            </span>
            {event.event_time && (
              <span className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {event.event_time}
              </span>
            )}
            <span className="flex items-center gap-1 text-[#FF6B00]">
              <MapPin className="w-4 h-4" />
              {event.venue_en}
            </span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-[#0B2241]">
            {event.title_en}
          </h1>
          {event.title_hi && (
            <p className="text-lg font-bold text-slate-700">{event.title_hi}</p>
          )}
        </header>

        {event.cover_image && (
          <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden border border-slate-200">
            <Image
              src={event.cover_image}
              alt={event.title_en}
              fill
              className="object-cover"
            />
          </div>
        )}

        <div className="space-y-4 text-slate-800 leading-relaxed whitespace-pre-line">
          <p>{event.description_en}</p>
          {event.description_hi && (
            <p className="text-slate-600 pt-3 border-t border-slate-200">
              {event.description_hi}
            </p>
          )}
        </div>

        {(event.registration_info_en || event.registration_info_hi) && (
          <div className="bg-green-50 border border-green-200 rounded-xl p-5 space-y-1">
            <h2 className="font-bold text-[#138808] text-sm">
              Registration & Participation Information
            </h2>
            <p className="text-sm text-slate-700">{event.registration_info_en}</p>
            {event.registration_info_hi && (
              <p className="text-sm text-slate-600">{event.registration_info_hi}</p>
            )}
          </div>
        )}
      </article>
    </SiteShell>
  );
}

