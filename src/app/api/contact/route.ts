import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { ensureSeeded } from "@/lib/seed";
import { getSupabaseAdmin, isSupabaseConfigured } from "@/lib/supabase";
import { ensureSupabaseSeeded } from "@/lib/supabase-seed";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim();
    const phone = String(body.phone || "").trim();
    const state = String(body.state || "").trim();
    const subject = String(body.subject || "").trim();
    const message = String(body.message || "").trim();

    if (!name || !phone || !subject || !message) {
      return NextResponse.json(
        { error: "Name, phone, subject, and message are required." },
        { status: 400 }
      );
    }

    if (isSupabaseConfigured()) {
      await ensureSupabaseSeeded();
      const { error } = await getSupabaseAdmin()
        .from("contact_enquiries")
        .insert({ name, email, phone, state, subject, message, status: "new" });
      if (error) throw error;
    } else {
      ensureSeeded();
      const db = getDb();
      db.prepare(`
        INSERT INTO contact_enquiries (name, email, phone, state, subject, message, status)
        VALUES (?, ?, ?, ?, ?, ?, 'new')
      `).run(name, email, phone, state, subject, message);
    }

    return NextResponse.json({ success: true }, { status: 201 });
  } catch (err) {
    console.error("Contact POST error:", err);
    return NextResponse.json(
      { error: "Failed to submit enquiry." },
      { status: 500 }
    );
  }
}
