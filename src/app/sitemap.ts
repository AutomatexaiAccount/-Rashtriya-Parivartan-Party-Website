import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://rppakhandbharat.org";
  const routes = [
    "",
    "/about",
    "/leadership",
    "/organization",
    "/constitution",
    "/constitution/flipbook",
    "/states",
    "/gallery",
    "/events",
    "/join",
    "/donation",
    "/contact",
    "/media/press-releases",
    "/media/latest-news",
    "/media/announcements",
    "/media/speeches",
    "/media/interviews",
    "/media/photo-gallery",
    "/media/video-gallery",
    "/media/media-coverage",
    "/media/publications",
    "/media/statements",
    "/wings/national-council",
    "/wings/national-executive",
    "/wings/womens-wing",
    "/wings/youth-wing",
    "/wings/farmers-wing",
    "/wings/departments",
  ];

  return routes.map((r) => ({
    url: `${base}${r}`,
    lastModified: new Date(),
    changeFrequency: r === "" ? "daily" : "weekly",
    priority: r === "" ? 1 : 0.8,
  }));
}

