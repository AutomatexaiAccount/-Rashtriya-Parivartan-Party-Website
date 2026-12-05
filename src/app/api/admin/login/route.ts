import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { getDb, logActivity } from "@/lib/db";
import { ensureSeeded } from "@/lib/seed";
import { SESSION_COOKIE, signAdminToken } from "@/lib/auth";
import { getSupabaseAdmin, isSupabaseConfigured } from "@/lib/supabase";
import { ensureSupabaseSeeded, logSupabaseActivity } from "@/lib/supabase-seed";

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json();
    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required." },
        { status: 400 }
      );
    }

    const normalizedEmail = String(email).trim().toLowerCase();
    let user:
      | {
          id: number;
          email: string;
          name: string;
          password_hash: string;
          role: "super_admin" | "editor" | "moderator";
        }
      | undefined;

    if (isSupabaseConfigured()) {
      await ensureSupabaseSeeded();
      const { data } = await getSupabaseAdmin()
        .from("users")
        .select("id, email, name, password_hash, role")
        .eq("email", normalizedEmail)
        .maybeSingle();
      user = (data as typeof user) || undefined;
    } else {
      ensureSeeded();
      const db = getDb();
      user = db
        .prepare("SELECT id, email, name, password_hash, role FROM users WHERE email = ?")
        .get(normalizedEmail) as typeof user;
    }

    if (!user || !bcrypt.compareSync(String(password), user.password_hash)) {
      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 401 }
      );
    }

    const token = await signAdminToken({
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    });

    if (isSupabaseConfigured()) {
      await logSupabaseActivity(user.email, "LOGIN", "user", String(user.id), "Admin signed in");
    } else {
      logActivity(user.email, "LOGIN", "user", String(user.id), "Admin signed in");
    }

    const res = NextResponse.json({
      success: true,
      user: { id: user.id, email: user.email, name: user.name, role: user.role },
    });
    res.cookies.set(SESSION_COOKIE, token, {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24,
    });
    return res;
  } catch (err) {
    console.error("Login error:", err);
    return NextResponse.json({ error: "Login failed." }, { status: 500 });
  }
}
