import { NextRequest, NextResponse } from "next/server";
import fs from "node:fs";
import path from "node:path";
import { getAdminSession } from "@/lib/auth";
import { logActivity } from "@/lib/db";
import { getSupabaseAdmin, isSupabaseConfigured } from "@/lib/supabase";
import { logSupabaseActivity } from "@/lib/supabase-seed";

const ALLOWED_EXT = new Set([".png", ".jpg", ".jpeg", ".webp", ".pdf"]);

export async function POST(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await req.formData();
    const file = formData.get("file");
    if (!(file instanceof File)) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    const ext = path.extname(file.name).toLowerCase();
    if (!ALLOWED_EXT.has(ext)) {
      return NextResponse.json(
        { error: "Only PNG, JPG, JPEG, WEBP, and PDF files are allowed." },
        { status: 400 }
      );
    }

    const safeName = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, "_")}`;
    const buffer = Buffer.from(await file.arrayBuffer());

    if (isSupabaseConfigured()) {
      const sb = getSupabaseAdmin();
      const { error } = await sb.storage
        .from("rpp-media")
        .upload(safeName, buffer, {
          contentType: file.type || "application/octet-stream",
          upsert: false,
        });
      if (error) throw error;

      const { data: pub } = sb.storage.from("rpp-media").getPublicUrl(safeName);
      await logSupabaseActivity(session.email, "UPLOAD", "file", safeName, pub.publicUrl);
      return NextResponse.json({ success: true, url: pub.publicUrl });
    }

    const uploadDir = path.join(process.cwd(), "public", "uploads");
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }

    const dest = path.join(uploadDir, safeName);
    fs.writeFileSync(dest, buffer);

    const url = `/uploads/${safeName}`;
    logActivity(session.email, "UPLOAD", "file", safeName, url);

    return NextResponse.json({ success: true, url });
  } catch (err) {
    console.error("Upload error:", err);
    return NextResponse.json({ error: "Upload failed." }, { status: 500 });
  }
}
