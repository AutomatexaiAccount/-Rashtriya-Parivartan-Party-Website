import bcrypt from "bcryptjs";
import { getSupabaseAdmin, isSupabaseConfigured } from "./supabase";

declare global {
  var __rppSupabaseSeeded: boolean | undefined;
  var __rppSupabaseSeedPromise: Promise<void> | undefined;
}

export async function ensureSupabaseSeeded() {
  if (!isSupabaseConfigured() || globalThis.__rppSupabaseSeeded) return;
  if (!globalThis.__rppSupabaseSeedPromise) {
    globalThis.__rppSupabaseSeedPromise = runSupabaseSeed().finally(() => {
      globalThis.__rppSupabaseSeedPromise = undefined;
    });
  }
  await globalThis.__rppSupabaseSeedPromise;
}

async function runSupabaseSeed() {
  if (!isSupabaseConfigured() || globalThis.__rppSupabaseSeeded) return;

  const sb = getSupabaseAdmin();

  const { count: userCount, error } = await sb
    .from("users")
    .select("*", { count: "exact", head: true });

  if (error) {
    // Table may not exist yet if schema.sql hasn't been run
    return;
  }

  if ((userCount ?? 0) === 0) {
    const adminHash = bcrypt.hashSync("Admin@RPP2026", 10);
    const editorHash = bcrypt.hashSync("Editor@RPP2026", 10);
    await sb.from("users").insert([
      {
        email: "admin@rppakhandbharat.org",
        name: "RPP Super Administrator",
        password_hash: adminHash,
        role: "super_admin",
      },
      {
        email: "media@rppakhandbharat.org",
        name: "RPP Media Editor",
        password_hash: editorHash,
        role: "editor",
      },
    ]);
  }

  const { count: bannerCount } = await sb
    .from("banners")
    .select("*", { count: "exact", head: true });
  if ((bannerCount ?? 0) === 0) {
    await sb.from("banners").insert([
      {
        title_en: "Rashtriya Parivartan Party (Akhand Bharat)",
        title_hi: "राष्ट्रीय परिवर्तन पार्टी (अखंड भारत)",
        subtitle_en:
          "Rashtra Hit | Jan Hit | Samajik Nyay | Samriddh Bharat — Led by National President Shri Anendra Kumar Singh",
        subtitle_hi:
          "राष्ट्र हित | जन हित | सामाजिक न्याय | समृद्ध भारत — राष्ट्रीय अध्यक्ष श्री अनेंद्र कुमार सिंह के नेतृत्व में",
        cta_label_en: "Know Our Party",
        cta_label_hi: "दल को जानें",
        cta_href: "/about",
        secondary_label_en: "Join the Party",
        secondary_label_hi: "पार्टी से जुड़ें",
        secondary_href: "/join",
        image_url: "/images/president-banner.jpeg",
        sort_order: 1,
        is_published: 1,
      },
      {
        title_en: "Meet Our National Leadership",
        title_hi: "हमारे राष्ट्रीय नेतृत्व से मिलें",
        subtitle_en:
          "Building an organization rooted in social justice, transparency, and national unity from Booth to National level.",
        subtitle_hi:
          "बूथ से राष्ट्रीय स्तर तक सामाजिक न्याय, पारदर्शिता और राष्ट्रीय एकता पर आधारित संगठन का निर्माण।",
        cta_label_en: "Meet Our Leadership",
        cta_label_hi: "नेतृत्व देखें",
        cta_href: "/leadership",
        secondary_label_en: "Read Our Vision",
        secondary_label_hi: "हमारा दृष्टिकोण पढ़ें",
        secondary_href: "/about#vision",
        image_url: "/images/president-banner.jpeg",
        sort_order: 2,
        is_published: 1,
      },
    ]);
  }

  const { count: leaderCount } = await sb
    .from("leaders")
    .select("*", { count: "exact", head: true });
  if ((leaderCount ?? 0) === 0) {
    await sb.from("leaders").insert([
      {
        name_en: "Shri Anendra Kumar Singh",
        name_hi: "श्री अनेंद्र कुमार सिंह",
        designation_en: "National President & Founder",
        designation_hi: "राष्ट्रीय अध्यक्ष एवं संस्थापक",
        category: "national_president",
        level: "national",
        state_name: "Uttar Pradesh",
        bio_en:
          "Shri Anendra Kumar Singh is the Founder and National President of Rashtriya Parivartan Party (Akhand Bharat). Detailed official biography is awaiting release by the party.",
        bio_hi:
          "श्री अनेंद्र कुमार सिंह राष्ट्रीय परिवर्तन पार्टी (अखंड भारत) के संस्थापक एवं राष्ट्रीय अध्यक्ष हैं। विस्तृत आधिकारिक जीवन परिचय दल द्वारा जारी किया जाना शेष है।",
        responsibilities_en:
          "Overall national leadership, organizational expansion across India, policy direction, and presiding over the National Executive and National Council.",
        responsibilities_hi:
          "संपूर्ण राष्ट्रीय नेतृत्व, देशभर में संगठनात्मक विस्तार, नीतिगत मार्गदर्शन तथा राष्ट्रीय कार्यकारिणी एवं राष्ट्रीय परिषद की अध्यक्षता।",
        previous_positions_en: "Founder — Rashtriya Parivartan Party (Akhand Bharat)",
        previous_positions_hi: "संस्थापक — राष्ट्रीय परिवर्तन पार्टी (अखंड भारत)",
        photo_url: "/images/president-portrait.jpg",
        is_verified: 1,
        is_published: 1,
        sort_order: 1,
      },
    ]);
  }

  const { count: stateCount } = await sb
    .from("states")
    .select("*", { count: "exact", head: true });
  if ((stateCount ?? 0) === 0) {
    // Reuse local SQLite seed list by reading from seed or inserting UP + states
    const { getDb } = await import("./db");
    const { ensureSeeded } = await import("./seed");
    ensureSeeded();
    const localStates = getDb()
      .prepare("SELECT slug, name_en, name_hi, capital, office_address, status, districts_count FROM states")
      .all() as Array<Record<string, unknown>>;
    if (localStates.length > 0) {
      await sb.from("states").insert(JSON.parse(JSON.stringify(localStates)));
    }
  }

  const { count: constCount } = await sb
    .from("constitution_chapters")
    .select("*", { count: "exact", head: true });
  if ((constCount ?? 0) === 0) {
    const { getDb } = await import("./db");
    const { ensureSeeded } = await import("./seed");
    ensureSeeded();
    const localChaps = getDb()
      .prepare("SELECT chapter_number, title_en, title_hi, articles_json, is_pending, sort_order FROM constitution_chapters")
      .all() as Array<Record<string, unknown>>;
    if (localChaps.length > 0) {
      await sb.from("constitution_chapters").insert(JSON.parse(JSON.stringify(localChaps)));
    }
  }

  const { count: settingsCount } = await sb
    .from("site_settings")
    .select("*", { count: "exact", head: true });
  if ((settingsCount ?? 0) === 0) {
    const { getDb } = await import("./db");
    const { ensureSeeded } = await import("./seed");
    ensureSeeded();
    const localSettings = getDb()
      .prepare("SELECT key, value FROM site_settings")
      .all() as Array<Record<string, unknown>>;
    if (localSettings.length > 0) {
      await sb.from("site_settings").insert(JSON.parse(JSON.stringify(localSettings)));
    }
  }

  const { count: pageCount } = await sb
    .from("pages")
    .select("*", { count: "exact", head: true });
  if ((pageCount ?? 0) === 0) {
    const { getDb } = await import("./db");
    const { ensureSeeded } = await import("./seed");
    ensureSeeded();
    const localPages = getDb()
      .prepare("SELECT slug, title_en, title_hi, content_en, content_hi FROM pages")
      .all() as Array<Record<string, unknown>>;
    if (localPages.length > 0) {
      await sb.from("pages").insert(JSON.parse(JSON.stringify(localPages)));
    }
  }

  globalThis.__rppSupabaseSeeded = true;
}

export async function logSupabaseActivity(
  userEmail: string,
  action: string,
  entityType: string,
  entityId = "",
  details = ""
) {
  if (!isSupabaseConfigured()) return;
  try {
    const sb = getSupabaseAdmin();
    await sb.from("activity_logs").insert({
      user_email: userEmail,
      action,
      entity_type: entityType,
      entity_id: String(entityId),
      details,
    });
  } catch {
    // non-fatal
  }
}

