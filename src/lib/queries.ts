import { getDb } from "./db";
import { ensureSeeded } from "./seed";
import { getSupabaseAdmin, isSupabaseConfigured } from "./supabase";
import { ensureSupabaseSeeded } from "./supabase-seed";
import type {
  Banner,
  Leader,
  StateOrg,
  NewsItem,
  PartyEvent,
  GalleryItem,
  ConstitutionChapter,
} from "./types";

function toPlain<T>(val: T): T {
  return JSON.parse(JSON.stringify(val)) as T;
}

export async function getPublishedBanners(): Promise<Banner[]> {
  if (isSupabaseConfigured()) {
    await ensureSupabaseSeeded();
    const { data } = await getSupabaseAdmin()
      .from("banners")
      .select("*")
      .eq("is_published", 1)
      .order("sort_order", { ascending: true })
      .order("id", { ascending: true });
    return (data || []) as Banner[];
  }
  ensureSeeded();
  return toPlain(
    getDb()
      .prepare("SELECT * FROM banners WHERE is_published = 1 ORDER BY sort_order ASC, id ASC")
      .all() as unknown as Banner[]
  );
}

export async function getSocialLinks() {
  if (isSupabaseConfigured()) {
    await ensureSupabaseSeeded();
    const { data } = await getSupabaseAdmin()
      .from("site_settings")
      .select("key, value")
      .in("key", ["facebook_url", "instagram_url", "youtube_url", "twitter_url"]);
    return Object.fromEntries((data || []).map((r) => [r.key, r.value]));
  }
  ensureSeeded();
  const db = getDb();
  const rows = db
    .prepare(
      "SELECT key, value FROM site_settings WHERE key IN ('facebook_url','instagram_url','youtube_url','twitter_url')"
    )
    .all() as Array<{ key: string; value: string }>;
  return Object.fromEntries(rows.map((r) => [r.key, r.value]));
}

export async function getSiteSettingsMap(): Promise<Record<string, string>> {
  if (isSupabaseConfigured()) {
    await ensureSupabaseSeeded();
    const { data } = await getSupabaseAdmin()
      .from("site_settings")
      .select("key, value");
    return Object.fromEntries((data || []).map((r) => [r.key, r.value]));
  }
  ensureSeeded();
  const db = getDb();
  const rows = db
    .prepare("SELECT key, value FROM site_settings")
    .all() as Array<{ key: string; value: string }>;
  return Object.fromEntries(rows.map((r) => [r.key, r.value]));
}

export async function getVerifiedLeaders(): Promise<Leader[]> {
  if (isSupabaseConfigured()) {
    await ensureSupabaseSeeded();
    const { data } = await getSupabaseAdmin()
      .from("leaders")
      .select("*")
      .eq("is_published", 1)
      .eq("is_verified", 1)
      .order("sort_order", { ascending: true })
      .order("id", { ascending: true });
    return (data || []) as Leader[];
  }
  ensureSeeded();
  const db = getDb();
  return toPlain(
    db
      .prepare(
        "SELECT * FROM leaders WHERE is_published = 1 AND is_verified = 1 ORDER BY sort_order ASC, id ASC"
      )
      .all() as unknown as Leader[]
  );
}

export async function getLeaderById(id: number): Promise<Leader | null> {
  if (isSupabaseConfigured()) {
    await ensureSupabaseSeeded();
    const { data } = await getSupabaseAdmin()
      .from("leaders")
      .select("*")
      .eq("id", id)
      .eq("is_published", 1)
      .maybeSingle();
    return (data as Leader | null) || null;
  }
  ensureSeeded();
  const db = getDb();
  const row = db
    .prepare("SELECT * FROM leaders WHERE id = ? AND is_published = 1")
    .get(id) as unknown as Leader | undefined;
  return row ? toPlain(row) : null;
}

export async function getAllStates(): Promise<StateOrg[]> {
  if (isSupabaseConfigured()) {
    await ensureSupabaseSeeded();
    const { data } = await getSupabaseAdmin()
      .from("states")
      .select("*")
      .order("name_en", { ascending: true });
    const list = (data || []) as StateOrg[];
    return list.sort((a, b) =>
      a.slug === "uttar-pradesh" ? -1 : b.slug === "uttar-pradesh" ? 1 : 0
    );
  }
  ensureSeeded();
  const db = getDb();
  return toPlain(
    db
      .prepare("SELECT * FROM states ORDER BY CASE WHEN slug = 'uttar-pradesh' THEN 0 ELSE 1 END, name_en ASC")
      .all() as unknown as StateOrg[]
  );
}

export async function getStateBySlug(slug: string): Promise<StateOrg | null> {
  if (isSupabaseConfigured()) {
    await ensureSupabaseSeeded();
    const { data } = await getSupabaseAdmin()
      .from("states")
      .select("*")
      .eq("slug", slug)
      .maybeSingle();
    return (data as StateOrg | null) || null;
  }
  ensureSeeded();
  const db = getDb();
  const row = db
    .prepare("SELECT * FROM states WHERE slug = ?")
    .get(slug) as unknown as StateOrg | undefined;
  return row ? toPlain(row) : null;
}

export async function getConstitutionChapters(): Promise<ConstitutionChapter[]> {
  if (isSupabaseConfigured()) {
    await ensureSupabaseSeeded();
    const { data } = await getSupabaseAdmin()
      .from("constitution_chapters")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("chapter_number", { ascending: true });
    return (data || []) as ConstitutionChapter[];
  }
  ensureSeeded();
  const db = getDb();
  return toPlain(
    db
      .prepare("SELECT * FROM constitution_chapters ORDER BY sort_order ASC, chapter_number ASC")
      .all() as unknown as ConstitutionChapter[]
  );
}

export async function getPublishedNews(type?: string): Promise<NewsItem[]> {
  if (isSupabaseConfigured()) {
    await ensureSupabaseSeeded();
    let q = getSupabaseAdmin()
      .from("news")
      .select("*")
      .eq("is_published", 1)
      .order("published_date", { ascending: false })
      .order("id", { ascending: false });
    if (type) q = q.eq("type", type);
    const { data } = await q;
    return (data || []) as NewsItem[];
  }
  ensureSeeded();
  const db = getDb();
  if (type) {
    return toPlain(
      db
        .prepare(
          "SELECT * FROM news WHERE is_published = 1 AND type = ? ORDER BY published_date DESC, id DESC"
        )
        .all(type) as unknown as NewsItem[]
    );
  }
  return toPlain(
    db
      .prepare(
        "SELECT * FROM news WHERE is_published = 1 ORDER BY published_date DESC, id DESC"
      )
      .all() as unknown as NewsItem[]
  );
}

export async function getNewsBySlug(slug: string): Promise<NewsItem | null> {
  if (isSupabaseConfigured()) {
    await ensureSupabaseSeeded();
    const { data } = await getSupabaseAdmin()
      .from("news")
      .select("*")
      .eq("slug", slug)
      .eq("is_published", 1)
      .maybeSingle();
    return (data as NewsItem | null) || null;
  }
  ensureSeeded();
  const db = getDb();
  const row = db
    .prepare("SELECT * FROM news WHERE slug = ? AND is_published = 1")
    .get(slug) as unknown as NewsItem | undefined;
  return row ? toPlain(row) : null;
}

export async function getPublishedEvents(): Promise<PartyEvent[]> {
  if (isSupabaseConfigured()) {
    await ensureSupabaseSeeded();
    const { data } = await getSupabaseAdmin()
      .from("events")
      .select("*")
      .eq("is_published", 1)
      .order("is_upcoming", { ascending: false })
      .order("event_date", { ascending: false })
      .order("id", { ascending: false });
    return (data || []) as PartyEvent[];
  }
  ensureSeeded();
  const db = getDb();
  return toPlain(
    db
      .prepare(
        "SELECT * FROM events WHERE is_published = 1 ORDER BY is_upcoming DESC, event_date DESC, id DESC"
      )
      .all() as unknown as PartyEvent[]
  );
}

export async function getEventBySlug(slug: string): Promise<PartyEvent | null> {
  if (isSupabaseConfigured()) {
    await ensureSupabaseSeeded();
    const { data } = await getSupabaseAdmin()
      .from("events")
      .select("*")
      .eq("slug", slug)
      .eq("is_published", 1)
      .maybeSingle();
    return (data as PartyEvent | null) || null;
  }
  ensureSeeded();
  const db = getDb();
  const row = db
    .prepare("SELECT * FROM events WHERE slug = ? AND is_published = 1")
    .get(slug) as unknown as PartyEvent | undefined;
  return row ? toPlain(row) : null;
}

export async function getGalleryItems(mediaType?: "photo" | "video"): Promise<GalleryItem[]> {
  if (isSupabaseConfigured()) {
    await ensureSupabaseSeeded();
    let q = getSupabaseAdmin()
      .from("gallery")
      .select("*")
      .eq("is_published", 1)
      .order("event_date", { ascending: false })
      .order("id", { ascending: false });
    if (mediaType) q = q.eq("media_type", mediaType);
    const { data } = await q;
    return (data || []) as GalleryItem[];
  }
  ensureSeeded();
  const db = getDb();
  if (mediaType) {
    return toPlain(
      db
        .prepare(
          "SELECT * FROM gallery WHERE is_published = 1 AND media_type = ? ORDER BY event_date DESC, id DESC"
        )
        .all(mediaType) as unknown as GalleryItem[]
    );
  }
  return toPlain(
    db
      .prepare("SELECT * FROM gallery WHERE is_published = 1 ORDER BY event_date DESC, id DESC")
      .all() as unknown as GalleryItem[]
  );
}

export async function getWingPage(slug: string) {
  if (isSupabaseConfigured()) {
    await ensureSupabaseSeeded();
    const { data } = await getSupabaseAdmin()
      .from("pages")
      .select("*")
      .eq("slug", slug)
      .maybeSingle();
    return data as
      | {
          slug: string;
          title_en: string;
          title_hi: string;
          content_en: string;
          content_hi: string;
          updated_at: string;
        }
      | undefined;
  }
  ensureSeeded();
  const db = getDb();
  const row = db
    .prepare("SELECT * FROM pages WHERE slug = ?")
    .get(slug) as
    | {
        slug: string;
        title_en: string;
        title_hi: string;
        content_en: string;
        content_hi: string;
        updated_at: string;
      }
    | undefined;
  return row ? toPlain(row) : undefined;
}
