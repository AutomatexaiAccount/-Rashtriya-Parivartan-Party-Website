import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { SiteShell } from "@/components/SiteShell";
import { getGalleryItems, getPublishedNews, getSocialLinks } from "@/lib/queries";
import { ArrowRight, Calendar, Camera, Video, FileText, Info } from "lucide-react";

export const dynamic = "force-dynamic";

const CATEGORY_MAP: Record<
  string,
  { dbType: string; en: string; hi: string; isGallery?: "photo" | "video" }
> = {
  "press-releases": { dbType: "press_release", en: "Press Releases", hi: "प्रेस विज्ञप्ति" },
  "latest-news": { dbType: "latest_news", en: "Latest News", hi: "ताज़ा समाचार" },
  announcements: { dbType: "announcement", en: "Party Announcements", hi: "दल की घोषणाएँ" },
  speeches: { dbType: "speech", en: "Speeches", hi: "भाषण" },
  interviews: { dbType: "interview", en: "Interviews", hi: "साक्षात्कार" },
  "photo-gallery": { dbType: "photo", en: "Photo Gallery", hi: "फोटो गैलरी", isGallery: "photo" },
  "video-gallery": { dbType: "video", en: "Video Gallery", hi: "वीडियो गैलरी", isGallery: "video" },
  "media-coverage": { dbType: "media_coverage", en: "Press & Media Coverage", hi: "मीडिया कवरेज" },
  publications: { dbType: "publication", en: "Party Publications", hi: "दल के प्रकाशन" },
  statements: { dbType: "statement", en: "Official Statements", hi: "आधिकारिक वक्तव्य" },
};

export default async function MediaCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const meta = CATEGORY_MAP[category];
  if (!meta) notFound();

  const socialLinks = getSocialLinks();
  const galleryItems = meta.isGallery ? getGalleryItems(meta.isGallery) : [];
  const newsItems = !meta.isGallery ? getPublishedNews(meta.dbType) : [];

  return (
    <SiteShell socialLinks={socialLinks}>
      <section className="bg-[#0B2241] text-white py-12 border-b-4 border-[#C8102E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <span className="text-xs font-bold uppercase tracking-wider text-[#FF6B00]">
            Media Resources | मीडिया संसाधन
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold mt-1">
            {meta.en} <span className="text-amber-300 font-bold">/ {meta.hi}</span>
          </h1>
        </div>
      </section>

      {/* Media Sub-navigation Strip */}
      <div className="bg-slate-100 border-b border-slate-200 overflow-x-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center gap-2 text-xs font-semibold whitespace-nowrap">
          {Object.entries(CATEGORY_MAP).map(([slug, info]) => (
            <Link
              key={slug}
              href={`/media/${slug}`}
              className={`px-3 py-1.5 rounded-full transition-colors ${
                slug === category
                  ? "bg-[#C8102E] text-white"
                  : "bg-white text-slate-700 border border-slate-200 hover:border-[#FF6B00]"
              }`}
            >
              {info.en}
            </Link>
          ))}
        </div>
      </div>

      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6">
        {meta.isGallery ? (
          galleryItems.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {galleryItems.map((g) => (
                <article
                  key={g.id}
                  className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs hover:shadow-md transition-shadow"
                >
                  {meta.isGallery === "photo" ? (
                    <div className="relative h-56 bg-slate-100">
                      <Image
                        src={g.media_url}
                        alt={g.title_en}
                        fill
                        className="object-cover"
                      />
                    </div>
                  ) : (
                    <div className="p-4 bg-[#0B2241] text-white flex items-center justify-between">
                      <div className="flex items-center gap-2 text-xs font-bold">
                        <Video className="w-4 h-4 text-[#FF6B00]" />
                        <span>Video</span>
                      </div>
                      <a
                        href={g.media_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-bold text-amber-300 underline"
                      >
                        Watch Video →
                      </a>
                    </div>
                  )}
                  <div className="p-4 space-y-1">
                    <div className="text-[11px] text-slate-500 flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      <span>{g.event_date}</span>
                    </div>
                    <h2 className="font-bold text-[#0B2241]">{g.title_en}</h2>
                    {g.caption_en && (
                      <p className="text-xs text-slate-600">{g.caption_en}</p>
                    )}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-8 flex items-start gap-3">
              {meta.isGallery === "photo" ? (
                <Camera className="w-6 h-6 text-[#FF6B00] shrink-0" />
              ) : (
                <Video className="w-6 h-6 text-[#C8102E] shrink-0" />
              )}
              <div>
                <h2 className="font-bold text-[#0B2241]">
                  No {meta.en} Published Yet
                </h2>
                <p className="text-sm text-slate-700 mt-1">
                  Official party {meta.en.toLowerCase()} will appear here as soon as they are uploaded via the{" "}
                  <Link href="/admin" className="font-bold underline">
                    Admin CMS Dashboard
                  </Link>
                  .
                </p>
              </div>
            </div>
          )
        ) : newsItems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {newsItems.map((item) => (
              <article
                key={item.id}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs hover:shadow-md transition-shadow flex flex-col"
              >
                <div className="relative h-48 bg-slate-100">
                  <Image
                    src={item.image_url || "/images/president-banner.jpeg"}
                    alt={item.title_en}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <div className="text-xs font-semibold text-[#FF6B00] flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{item.published_date}</span>
                    </div>
                    <h2 className="text-base font-extrabold text-[#0B2241] mt-1 line-clamp-2">
                      {item.title_en}
                    </h2>
                    <p className="text-xs font-semibold text-slate-600 mt-0.5 line-clamp-1">
                      {item.title_hi}
                    </p>
                    {item.summary_en && (
                      <p className="text-xs text-slate-600 mt-2 line-clamp-3">
                        {item.summary_en}
                      </p>
                    )}
                  </div>
                  <Link
                    href={`/media/article/${item.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#C8102E] hover:underline pt-2 border-t border-slate-100"
                  >
                    <span>Read More / और पढ़ें</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-8 flex items-start gap-3">
            <Info className="w-6 h-6 text-[#FF6B00] shrink-0 mt-0.5" />
            <div>
              <h2 className="font-bold text-[#0B2241]">
                {meta.en} ({meta.hi}) — Ready for Official Publishing
              </h2>
              <p className="text-sm text-slate-700 mt-1">
                No {meta.en.toLowerCase()} have been published yet. Authorized editors can create and publish entries from the{" "}
                <Link href="/admin" className="font-bold underline inline-flex items-center gap-1">
                  <FileText className="w-3.5 h-3.5" />
                  Admin CMS Dashboard
                </Link>
                .
              </p>
            </div>
          </div>
        )}
      </section>
    </SiteShell>
  );
}

