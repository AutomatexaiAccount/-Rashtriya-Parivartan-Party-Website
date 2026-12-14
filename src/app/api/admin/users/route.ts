import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { getAdminSession } from "@/lib/auth";
import { getDb, logActivity } from "@/lib/db";
import { getSupabaseAdmin, isSupabaseConfigured } from "@/lib/supabase";
import { logSupabaseActivity } from "@/lib/supabase-seed";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (session.role !== "super_admin") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  try {
    if (isSupabaseConfigured()) {
      const { data, error } = await getSupabaseAdmin()
        .from("users")
        .select("id, email, name, role, created_at")
        .order("id", { ascending: true });
      if (error) throw error;
      return NextResponse.json({ users: data || [] });
    }

    const db = getDb();
    const users = db
      .prepare("SELECT id, email, name, role, created_at FROM users ORDER BY id ASC")
      .all();
    return NextResponse.json({ users });
  } catch (err) {
    console.error("GET /api/admin/users error:", err);
    return NextResponse.json({ error: "Failed to load admin users." }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (session.role !== "super_admin") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  try {
    const { name, email, password, role } = await req.json();
    const cleanName = String(name || "").trim();
    const cleanEmail = String(email || "").trim().toLowerCase();
    const cleanPass = String(password || "");
    const cleanRole = ["super_admin", "editor", "moderator"].includes(role)
      ? role
      : "editor";

    if (!cleanName || !cleanEmail || cleanPass.length < 6) {
      return NextResponse.json(
        { error: "Name, valid email, and password (min 6 chars) are required." },
        { status: 400 }
      );
    }

    const passwordHash = bcrypt.hashSync(cleanPass, 10);

    if (isSupabaseConfigured()) {
      const supabase = getSupabaseAdmin();
      const { data: existing } = await supabase
        .from("users")
        .select("id")
        .eq("email", cleanEmail)
        .maybeSingle();

      if (existing) {
        return NextResponse.json(
          { error: "An admin with this email already exists." },
          { status: 409 }
        );
      }

      const { data: inserted, error } = await supabase
        .from("users")
        .insert({
          name: cleanName,
          email: cleanEmail,
          password_hash: passwordHash,
          role: cleanRole,
        })
        .select("id, email, name, role, created_at")
        .single();

      if (error) throw error;

      // Also create in Supabase Built-in Auth (Authentication -> Users)
      await supabase.auth.admin
        .createUser({
          email: cleanEmail,
          password: cleanPass,
          email_confirm: true,
          user_metadata: { name: cleanName, role: cleanRole },
        })
        .catch(() => {});

      await logSupabaseActivity(
        session.email,
        "CREATE_ADMIN",
        "user",
        String(inserted.id),
        `Created ${cleanRole}: ${cleanEmail}`
      );

      return NextResponse.json({ success: true, user: inserted });
    }

    const db = getDb();
    const existing = db
      .prepare("SELECT id FROM users WHERE email = ?")
      .get(cleanEmail);
    if (existing) {
      return NextResponse.json(
        { error: "An admin with this email already exists." },
        { status: 409 }
      );
    }

    const info = db
      .prepare(
        "INSERT INTO users (email, name, password_hash, role) VALUES (?, ?, ?, ?)"
      )
      .run(cleanEmail, cleanName, passwordHash, cleanRole);

    logActivity(
      session.email,
      "CREATE_ADMIN",
      "user",
      String(info.lastInsertRowid),
      `Created ${cleanRole}: ${cleanEmail}`
    );

    return NextResponse.json({
      success: true,
      user: {
        id: Number(info.lastInsertRowid),
        email: cleanEmail,
        name: cleanName,
        role: cleanRole,
      },
    });
  } catch (err) {
    console.error("POST /api/admin/users error:", err);
    return NextResponse.json({ error: "Failed to create admin user." }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (session.role !== "super_admin") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  try {
    const id = Number(req.nextUrl.searchParams.get("id"));
    if (!id) {
      return NextResponse.json({ error: "User ID is required." }, { status: 400 });
    }

    if (isSupabaseConfigured()) {
      const supabase = getSupabaseAdmin();
      const { data: target } = await supabase
        .from("users")
        .select("id, email")
        .eq("id", id)
        .maybeSingle();

      if (!target) {
        return NextResponse.json({ error: "User not found." }, { status: 404 });
      }
      if (target.email.toLowerCase() === session.email.toLowerCase()) {
        return NextResponse.json(
          { error: "You cannot delete your own active account." },
          { status: 400 }
        );
      }

      const { error } = await supabase.from("users").delete().eq("id", id);
      if (error) throw error;

      // Also remove from Supabase Built-in Auth if present
      const { data: authList } = await supabase.auth.admin.listUsers();
      const authUser = authList?.users?.find(
        (u) => u.email?.toLowerCase() === target.email.toLowerCase()
      );
      if (authUser) {
        await supabase.auth.admin.deleteUser(authUser.id).catch(() => {});
      }

      await logSupabaseActivity(
        session.email,
        "DELETE_ADMIN",
        "user",
        String(id),
        `Deleted admin: ${target.email}`
      );
      return NextResponse.json({ success: true });
    }

    const db = getDb();
    const target = db
      .prepare("SELECT id, email FROM users WHERE id = ?")
      .get(id) as { id: number; email: string } | undefined;

    if (!target) {
      return NextResponse.json({ error: "User not found." }, { status: 404 });
    }
    if (target.email.toLowerCase() === session.email.toLowerCase()) {
      return NextResponse.json(
        { error: "You cannot delete your own active account." },
        { status: 400 }
      );
    }

    db.prepare("DELETE FROM users WHERE id = ?").run(id);
    logActivity(
      session.email,
      "DELETE_ADMIN",
      "user",
      String(id),
      `Deleted admin: ${target.email}`
    );

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("DELETE /api/admin/users error:", err);
    return NextResponse.json({ error: "Failed to delete admin user." }, { status: 500 });
  }
}

