import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { SiteShell } from "@/components/SiteShell";
import { getNewsBySlug, getSocialLinks } from "@/lib/queries";
import { ArrowLeft, Calendar, Download } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getNewsBySlug(slug);
  if (!article) notFound();

  const socialLinks = await getSocialLinks();

  return (
    <SiteShell socialLinks={socialLinks}>
      <article className="py-10 sm:py-14 max-w-4xl mx-auto px-4 sm:px-6 space-y-6">
        <Link
          href="/media/latest-news"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0B2241] hover:text-[#C8102E]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Media Resources</span>
        </Link>

        <header className="space-y-3">
          <div className="flex items-center gap-3 text-xs font-bold text-[#FF6B00]">
            <span className="uppercase bg-orange-50 px-2.5 py-1 rounded">
              {article.type.replace("_", " ")}
            </span>
            <span className="flex items-center gap-1 text-slate-600">
              <Calendar className="w-3.5 h-3.5" />
              {article.published_date}
            </span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-[#0B2241] leading-tight">
            {article.title_en}
          </h1>
          {article.title_hi && (
            <p className="text-lg sm:text-xl font-bold text-slate-700">
              {article.title_hi}
            </p>
          )}
        </header>

        {article.image_url && (
          <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden border border-slate-200 bg-slate-100">
            <Image
              src={article.image_url}
              alt={article.title_en}
              fill
              className="object-contain bg-slate-50"
            />
          </div>
        )}

        <div className="prose max-w-none space-y-4 text-slate-800 leading-relaxed whitespace-pre-line">
          <p>{article.content_en || article.summary_en}</p>
          {(article.content_hi || article.summary_hi) && (
            <div className="pt-4 border-t border-slate-200 text-slate-700">
              <p>{article.content_hi || article.summary_hi}</p>
            </div>
          )}
        </div>

        {article.document_url && (
          <div className="pt-4">
            <a
              href={article.document_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#0B2241] text-white text-sm font-bold px-5 py-2.5 rounded-md"
            >
              <Download className="w-4 h-4" />
              <span>Download Attached Document</span>
            </a>
          </div>
        )}
      </article>
    </SiteShell>
  );
}

