import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { getDb, logActivity } from "@/lib/db";
import { ensureSeeded } from "@/lib/seed";
import { SESSION_COOKIE, signAdminToken } from "@/lib/auth";
import { getSupabaseAdmin, isSupabaseConfigured } from "@/lib/supabase";
import { ensureSupabaseSeeded, logSupabaseActivity } from "@/lib/supabase-seed";

export async function POST(req: NextRequest) {
  try {
    const { email, password, turnstileToken } = await req.json();
    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required." },
        { status: 400 }
      );
    }

    const turnstileSecret = process.env.TURNSTILE_SECRET_KEY;
    if (turnstileSecret) {
      if (!turnstileToken) {
        return NextResponse.json(
          { error: "Please complete the security verification." },
          { status: 400 }
        );
      }
      const verifyRes = await fetch(
        "https://challenges.cloudflare.com/turnstile/v0/siteverify",
        {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams({
            secret: turnstileSecret,
            response: String(turnstileToken),
          }),
        }
      );
      const verifyData = await verifyRes.json();
      if (!verifyData?.success) {
        return NextResponse.json(
          { error: "Security verification failed. Please try again." },
          { status: 400 }
        );
      }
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
      const supabase = getSupabaseAdmin();

      // 1. Try Supabase Built-in Auth (Authentication -> Users)
      const { data: authData } = await supabase.auth.signInWithPassword({
        email: normalizedEmail,
        password: String(password),
      });

      const { data: dbUser } = await supabase
        .from("users")
        .select("id, email, name, password_hash, role")
        .eq("email", normalizedEmail)
        .maybeSingle();

      if (authData?.user) {
        user = (dbUser as typeof user) || {
          id: 1,
          email: normalizedEmail,
          name: String(authData.user.user_metadata?.name || "RPP Administrator"),
          password_hash: "",
          role: (authData.user.user_metadata?.role as "super_admin" | "editor" | "moderator") || "super_admin",
        };
      } else if (dbUser && bcrypt.compareSync(String(password), dbUser.password_hash)) {
        // Auto-sync existing public.users account into Supabase Authentication -> Users
        await supabase.auth.admin.createUser({
          email: dbUser.email,
          password: String(password),
          email_confirm: true,
          user_metadata: { name: dbUser.name, role: dbUser.role },
        }).catch(() => {});
        user = dbUser as typeof user;
      }
    } else {
      ensureSeeded();
      const db = getDb();
      const localUser = db
        .prepare("SELECT id, email, name, password_hash, role FROM users WHERE email = ?")
        .get(normalizedEmail) as typeof user;
      if (localUser && bcrypt.compareSync(String(password), localUser.password_hash)) {
        user = localUser;
      }
    }

    if (!user) {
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
