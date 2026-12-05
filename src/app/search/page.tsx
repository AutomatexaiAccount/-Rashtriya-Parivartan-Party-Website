import React from "react";
import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";
import {
  getAllStates,
  getPublishedEvents,
  getPublishedNews,
  getSocialLinks,
  getVerifiedLeaders,
} from "@/lib/queries";
import { Search } from "lucide-react";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Search",
};

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q = "" } = await searchParams;
  const query = q.trim().toLowerCase();
  const socialLinks = await getSocialLinks();

  const leaders = query
    ? (await getVerifiedLeaders()).filter(
        (l) =>
          l.name_en.toLowerCase().includes(query) ||
          l.name_hi.toLowerCase().includes(query) ||
          l.designation_en.toLowerCase().includes(query) ||
          l.state_name.toLowerCase().includes(query)
      )
    : [];

  const states = query
    ? (await getAllStates()).filter(
        (s) =>
          s.name_en.toLowerCase().includes(query) ||
          s.name_hi.toLowerCase().includes(query)
      )
    : [];

  const news = query
    ? (await getPublishedNews()).filter(
        (n) =>
          n.title_en.toLowerCase().includes(query) ||
          n.title_hi.toLowerCase().includes(query) ||
          n.summary_en.toLowerCase().includes(query)
      )
    : [];

  const events = query
    ? (await getPublishedEvents()).filter(
        (e) =>
          e.title_en.toLowerCase().includes(query) ||
          e.title_hi.toLowerCase().includes(query) ||
          e.venue_en.toLowerCase().includes(query)
      )
    : [];

  return (
    <SiteShell socialLinks={socialLinks}>
      <section className="bg-[#0B2241] text-white py-10 border-b-4 border-[#FF6B00]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-4">
          <h1 className="text-2xl sm:text-3xl font-extrabold flex items-center gap-2">
            <Search className="w-6 h-6 text-[#FF6B00]" />
            <span>Search Portal</span>
          </h1>
          <form action="/search" method="GET" className="flex gap-2">
            <input
              type="text"
              name="q"
              defaultValue={q}
              placeholder="Search leadership, states, news, events..."
              className="flex-1 px-4 py-2.5 rounded-md bg-white text-slate-900 text-sm"
            />
            <button
              type="submit"
              className="bg-[#FF6B00] hover:bg-[#e05e00] text-white font-bold px-5 py-2.5 rounded-md text-sm"
            >
              Search
            </button>
          </form>
        </div>
      </section>

      <section className="py-10 max-w-5xl mx-auto px-4 sm:px-6 space-y-8">
        {!query ? (
          <p className="text-sm text-slate-600">
            Enter a keyword above to search across Leadership, States, News, and Events.
          </p>
        ) : (
          <>
            <p className="text-sm text-slate-600">
              Showing results for <strong>&ldquo;{q}&rdquo;</strong>
            </p>

            {leaders.length > 0 && (
              <div className="space-y-2">
                <h2 className="font-extrabold text-[#0B2241]">Leadership ({leaders.length})</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {leaders.map((l) => (
                    <Link
                      key={l.id}
                      href={`/leadership/${l.id}`}
                      className="p-4 border border-slate-200 rounded-xl hover:border-[#FF6B00]"
                    >
                      <div className="font-bold text-[#0B2241]">{l.name_en}</div>
                      <div className="text-xs text-[#C8102E]">{l.designation_en}</div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {states.length > 0 && (
              <div className="space-y-2">
                <h2 className="font-extrabold text-[#0B2241]">States ({states.length})</h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {states.map((s) => (
                    <Link
                      key={s.slug}
                      href={`/states/${s.slug}`}
                      className="p-4 border border-slate-200 rounded-xl hover:border-[#FF6B00]"
                    >
                      <div className="font-bold text-[#0B2241]">{s.name_en}</div>
                      <div className="text-xs text-slate-600">{s.name_hi}</div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {news.length > 0 && (
              <div className="space-y-2">
                <h2 className="font-extrabold text-[#0B2241]">News & Media ({news.length})</h2>
                <div className="space-y-2">
                  {news.map((n) => (
                    <Link
                      key={n.id}
                      href={`/media/article/${n.slug}`}
                      className="block p-4 border border-slate-200 rounded-xl hover:border-[#FF6B00]"
                    >
                      <div className="font-bold text-[#0B2241]">{n.title_en}</div>
                      <div className="text-xs text-slate-500">{n.published_date}</div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {events.length > 0 && (
              <div className="space-y-2">
                <h2 className="font-extrabold text-[#0B2241]">Events ({events.length})</h2>
                <div className="space-y-2">
                  {events.map((ev) => (
                    <Link
                      key={ev.id}
                      href={`/events/${ev.slug}`}
                      className="block p-4 border border-slate-200 rounded-xl hover:border-[#FF6B00]"
                    >
                      <div className="font-bold text-[#0B2241]">{ev.title_en}</div>
                      <div className="text-xs text-slate-500">{ev.event_date}</div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {leaders.length === 0 &&
              states.length === 0 &&
              news.length === 0 &&
              events.length === 0 && (
                <div className="p-6 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-600">
                  No matching records found. Try searching for &ldquo;Anendra&rdquo;, &ldquo;Uttar Pradesh&rdquo;, or browse the{" "}
                  <Link href="/constitution" className="font-bold text-[#0B2241] underline">
                    Party Constitution
                  </Link>
                  .
                </div>
              )}
          </>
        )}
      </section>
    </SiteShell>
  );
}

