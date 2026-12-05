import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { getDb, logActivity } from "@/lib/db";
import { ensureSeeded } from "@/lib/seed";
import { SESSION_COOKIE, signAdminToken } from "@/lib/auth";

export async function POST(req: NextRequest) {
  try {
    ensureSeeded();
    const { email, password } = await req.json();
    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required." },
        { status: 400 }
      );
    }

    const db = getDb();
    const user = db
      .prepare("SELECT id, email, name, password_hash, role FROM users WHERE email = ?")
      .get(String(email).trim().toLowerCase()) as
      | {
          id: number;
          email: string;
          name: string;
          password_hash: string;
          role: "super_admin" | "editor" | "moderator";
        }
      | undefined;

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

    logActivity(user.email, "LOGIN", "user", String(user.id), "Admin signed in");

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

