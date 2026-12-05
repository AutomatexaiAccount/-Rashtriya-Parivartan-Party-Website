import { NextRequest, NextResponse } from "next/server";
import { getDb } from "@/lib/db";
import { ensureSeeded } from "@/lib/seed";
import { getSupabaseAdmin, isSupabaseConfigured } from "@/lib/supabase";
import { ensureSupabaseSeeded } from "@/lib/supabase-seed";

const FEE_MAP: Record<string, number> = {
  primary: 100,
  active: 500,
  lifetime: 11000,
};

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const full_name = String(body.full_name || "").trim();
    const mobile = String(body.mobile || "").trim();
    const email = String(body.email || "").trim();
    const dob = String(body.dob || "").trim();
    const state = String(body.state || "").trim();
    const district = String(body.district || "").trim();
    const assembly_constituency = String(body.assembly_constituency || "").trim();
    const address = String(body.address || "").trim();
    const category = String(body.category || "primary").trim().toLowerCase();

    if (!full_name || !mobile || !state || !district || !address) {
      return NextResponse.json(
        { error: "Please fill all required fields (Name, Mobile, State, District, Address)." },
        { status: 400 }
      );
    }

    if (!/^[0-9+\-\s]{10,15}$/.test(mobile)) {
      return NextResponse.json(
        { error: "Please enter a valid 10-digit mobile number." },
        { status: 400 }
      );
    }

    const fee_amount = FEE_MAP[category] ?? 100;
    const validCat = category in FEE_MAP ? category : "primary";
    const randomPart = Math.floor(100000 + Math.random() * 900000);
    const application_no = `RPP-${new Date().getFullYear()}-${randomPart}`;

    if (isSupabaseConfigured()) {
      await ensureSupabaseSeeded();
      const { error } = await getSupabaseAdmin()
        .from("membership_applications")
        .insert({
          application_no,
          full_name,
          mobile,
          email,
          dob,
          state,
          district,
          assembly_constituency,
          address,
          category: validCat,
          fee_amount,
          status: "pending",
        });
      if (error) throw error;
    } else {
      ensureSeeded();
      const db = getDb();
      db.prepare(`
        INSERT INTO membership_applications (
          application_no, full_name, mobile, email, dob, state, district,
          assembly_constituency, address, category, fee_amount, status
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'pending')
      `).run(
        application_no,
        full_name,
        mobile,
        email,
        dob,
        state,
        district,
        assembly_constituency,
        address,
        validCat,
        fee_amount
      );
    }

    return NextResponse.json(
      {
        success: true,
        application_no,
        category: validCat,
        fee_amount,
        status: "pending",
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("Membership POST error:", err);
    return NextResponse.json(
      { error: "Failed to submit membership application." },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const q = (searchParams.get("q") || "").trim();
    if (!q) {
      return NextResponse.json(
        { error: "Provide application number or mobile number." },
        { status: 400 }
      );
    }

    if (isSupabaseConfigured()) {
      await ensureSupabaseSeeded();
      const { data } = await getSupabaseAdmin()
        .from("membership_applications")
        .select(
          "application_no, full_name, state, district, category, fee_amount, status, admin_notes, created_at, updated_at"
        )
        .or(`application_no.eq.${q},mobile.eq.${q}`)
        .order("id", { ascending: false })
        .limit(1)
        .maybeSingle();

      if (!data) {
        return NextResponse.json(
          { error: "No membership application found for this reference." },
          { status: 404 }
        );
      }
      return NextResponse.json({ application: data });
    }

    ensureSeeded();
    const db = getDb();
    const record = db
      .prepare(
        `SELECT application_no, full_name, state, district, category, fee_amount, status, admin_notes, created_at, updated_at
         FROM membership_applications
         WHERE application_no = ? OR mobile = ?
         ORDER BY id DESC LIMIT 1`
      )
      .get(q, q);

    if (!record) {
      return NextResponse.json(
        { error: "No membership application found for this reference." },
        { status: 404 }
      );
    }

    return NextResponse.json({ application: record });
  } catch (err) {
    console.error("Membership GET error:", err);
    return NextResponse.json(
      { error: "Failed to check application status." },
      { status: 500 }
    );
  }
}
