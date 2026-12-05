import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { ensureSeeded } from "@/lib/seed";

export async function POST(req: NextRequest) {
  try {
    ensureSeeded();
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

    const db = getDb();
    db.prepare(`
      INSERT INTO contact_enquiries (name, email, phone, state, subject, message, status)
      VALUES (?, ?, ?, ?, ?, ?, 'new')
    `).run(name, email, phone, state, subject, message);

    return NextResponse.json({ success: true }, { status: 201 });
  } catch (err) {
    console.error("Contact POST error:", err);
    return NextResponse.json(
      { error: "Failed to submit enquiry." },
      { status: 500 }
    );
  }
}

