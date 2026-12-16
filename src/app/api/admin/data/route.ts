import { NextRequest, NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { getDb, logActivity } from "@/lib/db";
import { ensureSeeded } from "@/lib/seed";
import { getSupabaseAdmin, isSupabaseConfigured } from "@/lib/supabase";
import { ensureSupabaseSeeded, logSupabaseActivity } from "@/lib/supabase-seed";

function slugify(input: string): string {
  return (
    input
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "")
      .slice(0, 60) +
    "-" +
    Date.now().toString().slice(-4)
  );
}

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (isSupabaseConfigured()) {
    await ensureSupabaseSeeded();
    const sb = getSupabaseAdmin();
    const [
      banners,
      leaders,
      states,
      news,
      events,
      gallery,
      constitution,
      memberships,
      enquiries,
      pages,
      settingsRows,
      logs,
    ] = await Promise.all([
      sb.from("banners").select("*").order("sort_order").order("id", { ascending: false }),
      sb.from("leaders").select("*").order("sort_order").order("id", { ascending: false }),
      sb.from("states").select("*").order("name_en"),
      sb.from("news").select("*").order("published_date", { ascending: false }).order("id", { ascending: false }),
      sb.from("events").select("*").order("event_date", { ascending: false }).order("id", { ascending: false }),
      sb.from("gallery").select("*").order("id", { ascending: false }),
      sb.from("constitution_chapters").select("*").order("chapter_number"),
      sb.from("membership_applications").select("*").order("id", { ascending: false }),
      sb.from("contact_enquiries").select("*").order("id", { ascending: false }),
      sb.from("pages").select("*").order("slug"),
      sb.from("site_settings").select("key, value"),
      sb.from("activity_logs").select("*").order("id", { ascending: false }).limit(50),
    ]);

    const settings = Object.fromEntries(
      (settingsRows.data || []).map((r) => [r.key, r.value])
    );
    const memberList = memberships.data || [];

    return NextResponse.json({
      user: session,
      backend: "supabase",
      stats: {
        banners: (banners.data || []).length,
        leaders: (leaders.data || []).length,
        news: (news.data || []).length,
        events: (events.data || []).length,
        gallery: (gallery.data || []).length,
        memberships: memberList.length,
        pendingMemberships: memberList.filter((m) => m.status === "pending").length,
        enquiries: (enquiries.data || []).length,
      },
      banners: banners.data || [],
      leaders: leaders.data || [],
      states: states.data || [],
      news: news.data || [],
      events: events.data || [],
      gallery: gallery.data || [],
      constitution: constitution.data || [],
      memberships: memberList,
      enquiries: enquiries.data || [],
      pages: pages.data || [],
      settings,
      logs: logs.data || [],
    });
  }

  ensureSeeded();
  const db = getDb();

  const banners = db.prepare("SELECT * FROM banners ORDER BY sort_order ASC, id DESC").all();
  const leaders = db.prepare("SELECT * FROM leaders ORDER BY sort_order ASC, id DESC").all();
  const states = db.prepare("SELECT * FROM states ORDER BY name_en ASC").all();
  const news = db.prepare("SELECT * FROM news ORDER BY published_date DESC, id DESC").all();
  const events = db.prepare("SELECT * FROM events ORDER BY event_date DESC, id DESC").all();
  const gallery = db.prepare("SELECT * FROM gallery ORDER BY id DESC").all();
  const constitution = db
    .prepare("SELECT * FROM constitution_chapters ORDER BY chapter_number ASC")
    .all();
  const memberships = db
    .prepare("SELECT * FROM membership_applications ORDER BY id DESC")
    .all();
  const enquiries = db
    .prepare("SELECT * FROM contact_enquiries ORDER BY id DESC")
    .all();
  const pages = db.prepare("SELECT * FROM pages ORDER BY slug ASC").all();
  const settingsRows = db
    .prepare("SELECT key, value FROM site_settings")
    .all() as Array<{ key: string; value: string }>;
  const settings = Object.fromEntries(settingsRows.map((r) => [r.key, r.value]));
  const logs = db
    .prepare("SELECT * FROM activity_logs ORDER BY id DESC LIMIT 50")
    .all();

  return NextResponse.json({
    user: session,
    backend: "sqlite",
    stats: {
      banners: banners.length,
      leaders: leaders.length,
      news: news.length,
      events: events.length,
      gallery: gallery.length,
      memberships: memberships.length,
      pendingMemberships: (memberships as Array<{ status: string }>).filter(
        (m) => m.status === "pending"
      ).length,
      enquiries: enquiries.length,
    },
    banners,
    leaders,
    states,
    news,
    events,
    gallery,
    constitution,
    memberships,
    enquiries,
    pages,
    settings,
    logs,
  });
}

export async function POST(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await req.json();
  const { entity, action, payload } = body as {
    entity: string;
    action: "create" | "update" | "delete";
    payload: Record<string, unknown>;
  };

  try {
    if (isSupabaseConfigured()) {
      await ensureSupabaseSeeded();
      const sb = getSupabaseAdmin();

      if (entity === "banner") {
        if (action === "create") {
          const { data } = await sb
            .from("banners")
            .insert({
              title_en: String(payload.title_en || ""),
              title_hi: String(payload.title_hi || ""),
              subtitle_en: String(payload.subtitle_en || ""),
              subtitle_hi: String(payload.subtitle_hi || ""),
              cta_label_en: String(payload.cta_label_en || "Know Our Party"),
              cta_label_hi: String(payload.cta_label_hi || "दल को जानें"),
              cta_href: String(payload.cta_href || "/about"),
              image_url: String(payload.image_url || "/images/president-banner.jpeg"),
              sort_order: Number(payload.sort_order || 0),
              is_published: payload.is_published ? 1 : 0,
            })
            .select("id")
            .single();
          await logSupabaseActivity(session.email, "CREATE", "banner", String(data?.id || ""));
        } else if (action === "delete") {
          await sb.from("banners").delete().eq("id", Number(payload.id));
          await logSupabaseActivity(session.email, "DELETE", "banner", String(payload.id));
        }
        return NextResponse.json({ success: true });
      }

      if (entity === "leader") {
        if (action === "create") {
          const { data } = await sb
            .from("leaders")
            .insert({
              name_en: String(payload.name_en || ""),
              name_hi: String(payload.name_hi || ""),
              designation_en: String(payload.designation_en || ""),
              designation_hi: String(payload.designation_hi || ""),
              category: String(payload.category || "national_office_bearer"),
              level: String(payload.level || "national"),
              state_name: String(payload.state_name || ""),
              district_name: String(payload.district_name || ""),
              assembly_name: String(payload.assembly_name || ""),
              bio_en: String(payload.bio_en || ""),
              bio_hi: String(payload.bio_hi || ""),
              photo_url: String(payload.photo_url || "/images/party-logo.png"),
              is_verified: 1,
              is_published: payload.is_published ? 1 : 0,
              sort_order: Number(payload.sort_order || 10),
            })
            .select("id")
            .single();
          await logSupabaseActivity(session.email, "CREATE", "leader", String(data?.id || ""), String(payload.name_en || ""));
        } else if (action === "delete") {
          await sb.from("leaders").delete().eq("id", Number(payload.id));
          await logSupabaseActivity(session.email, "DELETE", "leader", String(payload.id));
        }
        return NextResponse.json({ success: true });
      }

      if (entity === "news") {
        if (action === "create") {
          const slug = slugify(String(payload.title_en || "article"));
          const { data } = await sb
            .from("news")
            .insert({
              slug,
              type: String(payload.type || "press_release"),
              title_en: String(payload.title_en || ""),
              title_hi: String(payload.title_hi || ""),
              summary_en: String(payload.summary_en || ""),
              summary_hi: String(payload.summary_hi || ""),
              content_en: String(payload.content_en || ""),
              content_hi: String(payload.content_hi || ""),
              image_url: String(payload.image_url || "/images/president-banner.jpeg"),
              document_url: String(payload.document_url || ""),
              published_date: String(payload.published_date || new Date().toISOString().slice(0, 10)),
              is_published: payload.is_published ? 1 : 0,
            })
            .select("id")
            .single();
          await logSupabaseActivity(session.email, "CREATE", "news", String(data?.id || ""), String(payload.title_en || ""));
        } else if (action === "delete") {
          await sb.from("news").delete().eq("id", Number(payload.id));
          await logSupabaseActivity(session.email, "DELETE", "news", String(payload.id));
        }
        return NextResponse.json({ success: true });
      }

      if (entity === "event") {
        if (action === "create") {
          const slug = slugify(String(payload.title_en || "event"));
          const { data } = await sb
            .from("events")
            .insert({
              slug,
              category: String(payload.category || "national_conference"),
              title_en: String(payload.title_en || ""),
              title_hi: String(payload.title_hi || ""),
              description_en: String(payload.description_en || ""),
              description_hi: String(payload.description_hi || ""),
              event_date: String(payload.event_date || new Date().toISOString().slice(0, 10)),
              event_time: String(payload.event_time || ""),
              venue_en: String(payload.venue_en || ""),
              venue_hi: String(payload.venue_hi || ""),
              cover_image: String(payload.cover_image || "/images/president-banner.jpeg"),
              is_upcoming: payload.is_upcoming ? 1 : 0,
              is_published: payload.is_published ? 1 : 0,
            })
            .select("id")
            .single();
          await logSupabaseActivity(session.email, "CREATE", "event", String(data?.id || ""), String(payload.title_en || ""));
        } else if (action === "delete") {
          await sb.from("events").delete().eq("id", Number(payload.id));
          await logSupabaseActivity(session.email, "DELETE", "event", String(payload.id));
        }
        return NextResponse.json({ success: true });
      }

      if (entity === "gallery") {
        if (action === "create") {
          const { data } = await sb
            .from("gallery")
            .insert({
              media_type: String(payload.media_type || "photo"),
              title_en: String(payload.title_en || ""),
              title_hi: String(payload.title_hi || ""),
              caption_en: String(payload.caption_en || ""),
              caption_hi: String(payload.caption_hi || ""),
              media_url: String(payload.media_url || ""),
              event_date: String(payload.event_date || new Date().toISOString().slice(0, 10)),
              is_published: 1,
            })
            .select("id")
            .single();
          await logSupabaseActivity(session.email, "CREATE", "gallery", String(data?.id || ""));
        } else if (action === "delete") {
          await sb.from("gallery").delete().eq("id", Number(payload.id));
          await logSupabaseActivity(session.email, "DELETE", "gallery", String(payload.id));
        }
        return NextResponse.json({ success: true });
      }

      if (entity === "membership" && action === "update") {
        await sb
          .from("membership_applications")
          .update({
            status: String(payload.status || "pending"),
            admin_notes: String(payload.admin_notes || ""),
            updated_at: new Date().toISOString(),
          })
          .eq("id", Number(payload.id));
        await logSupabaseActivity(session.email, "UPDATE", "membership", String(payload.id), `Status -> ${payload.status}`);
        return NextResponse.json({ success: true });
      }

      if (entity === "enquiry" && action === "update") {
        await sb
          .from("contact_enquiries")
          .update({ status: String(payload.status || "reviewed") })
          .eq("id", Number(payload.id));
        await logSupabaseActivity(session.email, "UPDATE", "enquiry", String(payload.id));
        return NextResponse.json({ success: true });
      }

      if (entity === "state" && action === "create") {
        const nameEn = String(payload.name_en || "").trim();
        const slug = nameEn.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || `state-${Date.now()}`;
        const { data: inserted, error: insertErr } = await sb
          .from("states")
          .insert({
            name_en: nameEn,
            name_hi: String(payload.name_hi || nameEn),
            slug,
            status: String(payload.status || "pending_setup"),
            office_address: String(payload.office_address || ""),
            contact_phone: String(payload.contact_phone || ""),
            contact_email: String(payload.contact_email || ""),
          })
          .select("id")
          .single();
        if (insertErr) {
          return NextResponse.json({ error: insertErr.message }, { status: 500 });
        }
        await logSupabaseActivity(session.email, "CREATE", "state", String(inserted?.id || ""), nameEn);
        return NextResponse.json({ success: true });
      }

      if (entity === "state" && action === "update") {
        await sb
          .from("states")
          .update({
            ...(payload.name_en ? { name_en: String(payload.name_en) } : {}),
            ...(payload.name_hi !== undefined ? { name_hi: String(payload.name_hi) } : {}),
            office_address: String(payload.office_address || ""),
            contact_phone: String(payload.contact_phone || ""),
            contact_email: String(payload.contact_email || ""),
            status: String(payload.status || "pending_setup"),
          })
          .eq("id", Number(payload.id));
        await logSupabaseActivity(session.email, "UPDATE", "state", String(payload.id));
        return NextResponse.json({ success: true });
      }

      if (entity === "state" && action === "delete") {
        await sb.from("states").delete().eq("id", Number(payload.id));
        await logSupabaseActivity(session.email, "DELETE", "state", String(payload.id));
        return NextResponse.json({ success: true });
      }

      if (entity === "page" && action === "update") {
        await sb
          .from("pages")
          .update({
            title_en: String(payload.title_en || ""),
            title_hi: String(payload.title_hi || ""),
            content_en: String(payload.content_en || ""),
            content_hi: String(payload.content_hi || ""),
            updated_at: new Date().toISOString(),
          })
          .eq("slug", String(payload.slug || ""));
        await logSupabaseActivity(session.email, "UPDATE", "page", String(payload.slug));
        return NextResponse.json({ success: true });
      }

      if (entity === "settings" && action === "update") {
        const upserts = Object.entries(payload).map(([k, v]) => ({
          key: k,
          value: String(v ?? ""),
          updated_at: new Date().toISOString(),
        }));
        await sb.from("site_settings").upsert(upserts, { onConflict: "key" });
        await logSupabaseActivity(session.email, "UPDATE", "settings", "site_settings");
        return NextResponse.json({ success: true });
      }

      return NextResponse.json({ error: "Unsupported operation." }, { status: 400 });
    }

    // Local SQLite fallback
    ensureSeeded();
    const db = getDb();

    if (entity === "banner") {
      if (action === "create") {
        const res = db
          .prepare(
            `INSERT INTO banners (title_en, title_hi, subtitle_en, subtitle_hi, cta_label_en, cta_label_hi, cta_href, image_url, sort_order, is_published)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
          )
          .run(
            String(payload.title_en || ""),
            String(payload.title_hi || ""),
            String(payload.subtitle_en || ""),
            String(payload.subtitle_hi || ""),
            String(payload.cta_label_en || "Know Our Party"),
            String(payload.cta_label_hi || "दल को जानें"),
            String(payload.cta_href || "/about"),
            String(payload.image_url || "/images/president-banner.jpeg"),
            Number(payload.sort_order || 0),
            payload.is_published ? 1 : 0
          );
        logActivity(session.email, "CREATE", "banner", String(res.lastInsertRowid));
      } else if (action === "delete") {
        db.prepare("DELETE FROM banners WHERE id = ?").run(Number(payload.id));
        logActivity(session.email, "DELETE", "banner", String(payload.id));
      }
      return NextResponse.json({ success: true });
    }

    if (entity === "leader") {
      if (action === "create") {
        const res = db
          .prepare(
            `INSERT INTO leaders (name_en, name_hi, designation_en, designation_hi, category, level, state_name, district_name, assembly_name, bio_en, bio_hi, photo_url, is_verified, is_published, sort_order)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?)`
          )
          .run(
            String(payload.name_en || ""),
            String(payload.name_hi || ""),
            String(payload.designation_en || ""),
            String(payload.designation_hi || ""),
            String(payload.category || "national_office_bearer"),
            String(payload.level || "national"),
            String(payload.state_name || ""),
            String(payload.district_name || ""),
            String(payload.assembly_name || ""),
            String(payload.bio_en || ""),
            String(payload.bio_hi || ""),
            String(payload.photo_url || "/images/party-logo.png"),
            payload.is_published ? 1 : 0,
            Number(payload.sort_order || 10)
          );
        logActivity(session.email, "CREATE", "leader", String(res.lastInsertRowid), String(payload.name_en || ""));
      } else if (action === "delete") {
        db.prepare("DELETE FROM leaders WHERE id = ?").run(Number(payload.id));
        logActivity(session.email, "DELETE", "leader", String(payload.id));
      }
      return NextResponse.json({ success: true });
    }

    if (entity === "news") {
      if (action === "create") {
        const slug = slugify(String(payload.title_en || "article"));
        const res = db
          .prepare(
            `INSERT INTO news (slug, type, title_en, title_hi, summary_en, summary_hi, content_en, content_hi, image_url, document_url, published_date, is_published)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
          )
          .run(
            slug,
            String(payload.type || "press_release"),
            String(payload.title_en || ""),
            String(payload.title_hi || ""),
            String(payload.summary_en || ""),
            String(payload.summary_hi || ""),
            String(payload.content_en || ""),
            String(payload.content_hi || ""),
            String(payload.image_url || "/images/president-banner.jpeg"),
            String(payload.document_url || ""),
            String(payload.published_date || new Date().toISOString().slice(0, 10)),
            payload.is_published ? 1 : 0
          );
        logActivity(session.email, "CREATE", "news", String(res.lastInsertRowid), String(payload.title_en || ""));
      } else if (action === "delete") {
        db.prepare("DELETE FROM news WHERE id = ?").run(Number(payload.id));
        logActivity(session.email, "DELETE", "news", String(payload.id));
      }
      return NextResponse.json({ success: true });
    }

    if (entity === "event") {
      if (action === "create") {
        const slug = slugify(String(payload.title_en || "event"));
        const res = db
          .prepare(
            `INSERT INTO events (slug, category, title_en, title_hi, description_en, description_hi, event_date, event_time, venue_en, venue_hi, cover_image, is_upcoming, is_published)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
          )
          .run(
            slug,
            String(payload.category || "national_conference"),
            String(payload.title_en || ""),
            String(payload.title_hi || ""),
            String(payload.description_en || ""),
            String(payload.description_hi || ""),
            String(payload.event_date || new Date().toISOString().slice(0, 10)),
            String(payload.event_time || ""),
            String(payload.venue_en || ""),
            String(payload.venue_hi || ""),
            String(payload.cover_image || "/images/president-banner.jpeg"),
            payload.is_upcoming ? 1 : 0,
            payload.is_published ? 1 : 0
          );
        logActivity(session.email, "CREATE", "event", String(res.lastInsertRowid), String(payload.title_en || ""));
      } else if (action === "delete") {
        db.prepare("DELETE FROM events WHERE id = ?").run(Number(payload.id));
        logActivity(session.email, "DELETE", "event", String(payload.id));
      }
      return NextResponse.json({ success: true });
    }

    if (entity === "gallery") {
      if (action === "create") {
        const res = db
          .prepare(
            `INSERT INTO gallery (media_type, title_en, title_hi, caption_en, caption_hi, media_url, event_date, is_published)
             VALUES (?, ?, ?, ?, ?, ?, ?, 1)`
          )
          .run(
            String(payload.media_type || "photo"),
            String(payload.title_en || ""),
            String(payload.title_hi || ""),
            String(payload.caption_en || ""),
            String(payload.caption_hi || ""),
            String(payload.media_url || ""),
            String(payload.event_date || new Date().toISOString().slice(0, 10))
          );
        logActivity(session.email, "CREATE", "gallery", String(res.lastInsertRowid));
      } else if (action === "delete") {
        db.prepare("DELETE FROM gallery WHERE id = ?").run(Number(payload.id));
        logActivity(session.email, "DELETE", "gallery", String(payload.id));
      }
      return NextResponse.json({ success: true });
    }

    if (entity === "membership" && action === "update") {
      db.prepare(
        "UPDATE membership_applications SET status = ?, admin_notes = ?, updated_at = datetime('now') WHERE id = ?"
      ).run(
        String(payload.status || "pending"),
        String(payload.admin_notes || ""),
        Number(payload.id)
      );
      logActivity(session.email, "UPDATE", "membership", String(payload.id), `Status -> ${payload.status}`);
      return NextResponse.json({ success: true });
    }

    if (entity === "enquiry" && action === "update") {
      db.prepare("UPDATE contact_enquiries SET status = ? WHERE id = ?").run(
        String(payload.status || "reviewed"),
        Number(payload.id)
      );
      logActivity(session.email, "UPDATE", "enquiry", String(payload.id));
      return NextResponse.json({ success: true });
    }

    if (entity === "state" && action === "create") {
      const nameEn = String(payload.name_en || "").trim();
      const slug = nameEn.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || `state-${Date.now()}`;
      const info = db
        .prepare(
          "INSERT INTO states (name_en, name_hi, slug, unit_type, status, office_address, contact_phone, contact_email) VALUES (?, ?, ?, ?, ?, ?, ?, ?)"
        )
        .run(
          nameEn,
          String(payload.name_hi || nameEn),
          slug,
          String(payload.unit_type || "State"),
          String(payload.status || "pending_setup"),
          String(payload.office_address || ""),
          String(payload.contact_phone || ""),
          String(payload.contact_email || "")
        );
      logActivity(session.email, "CREATE", "state", String(info.lastInsertRowid), nameEn);
      return NextResponse.json({ success: true });
    }

    if (entity === "state" && action === "update") {
      if (payload.name_en) {
        db.prepare(
          "UPDATE states SET name_en = ?, name_hi = ?, office_address = ?, contact_phone = ?, contact_email = ?, status = ? WHERE id = ?"
        ).run(
          String(payload.name_en),
          String(payload.name_hi || ""),
          String(payload.office_address || ""),
          String(payload.contact_phone || ""),
          String(payload.contact_email || ""),
          String(payload.status || "pending_setup"),
          Number(payload.id)
        );
      } else {
        db.prepare(
          "UPDATE states SET office_address = ?, contact_phone = ?, contact_email = ?, status = ? WHERE id = ?"
        ).run(
          String(payload.office_address || ""),
          String(payload.contact_phone || ""),
          String(payload.contact_email || ""),
          String(payload.status || "pending_setup"),
          Number(payload.id)
        );
      }
      logActivity(session.email, "UPDATE", "state", String(payload.id));
      return NextResponse.json({ success: true });
    }

    if (entity === "state" && action === "delete") {
      db.prepare("DELETE FROM states WHERE id = ?").run(Number(payload.id));
      logActivity(session.email, "DELETE", "state", String(payload.id));
      return NextResponse.json({ success: true });
    }

    if (entity === "page" && action === "update") {
      db.prepare(
        "UPDATE pages SET title_en = ?, title_hi = ?, content_en = ?, content_hi = ?, updated_at = datetime('now') WHERE slug = ?"
      ).run(
        String(payload.title_en || ""),
        String(payload.title_hi || ""),
        String(payload.content_en || ""),
        String(payload.content_hi || ""),
        String(payload.slug || "")
      );
      logActivity(session.email, "UPDATE", "page", String(payload.slug));
      return NextResponse.json({ success: true });
    }

    if (entity === "settings" && action === "update") {
      const upsert = db.prepare(
        "INSERT INTO site_settings (key, value, updated_at) VALUES (?, ?, datetime('now')) ON CONFLICT(key) DO UPDATE SET value = excluded.value, updated_at = datetime('now')"
      );
      for (const [k, v] of Object.entries(payload)) {
        upsert.run(k, String(v ?? ""));
      }
      logActivity(session.email, "UPDATE", "settings", "site_settings");
      return NextResponse.json({ success: true });
    }

    return NextResponse.json({ error: "Unsupported operation." }, { status: 400 });
  } catch (err) {
    console.error("Admin API error:", err);
    return NextResponse.json({ error: "Operation failed." }, { status: 500 });
  }
}
