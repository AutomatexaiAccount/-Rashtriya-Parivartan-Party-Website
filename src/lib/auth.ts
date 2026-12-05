import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

export const SESSION_COOKIE = "rpp_admin_session";

function getSecret(): Uint8Array {
  const secret =
    process.env.JWT_SECRET ||
    "rpp-akhand-bharat-dev-secret-change-in-production-2026";
  return new TextEncoder().encode(secret);
}

export interface AdminSession {
  id: number;
  email: string;
  name: string;
  role: "super_admin" | "editor" | "moderator";
}

export async function signAdminToken(payload: AdminSession): Promise<string> {
  return new SignJWT({ ...payload })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("24h")
    .sign(getSecret());
}

export async function verifyAdminToken(
  token: string
): Promise<AdminSession | null> {
  try {
    const { payload } = await jwtVerify(token, getSecret());
    if (
      typeof payload.id === "number" &&
      typeof payload.email === "string" &&
      typeof payload.role === "string"
    ) {
      return {
        id: payload.id,
        email: payload.email,
        name: typeof payload.name === "string" ? payload.name : "Admin",
        role: payload.role as AdminSession["role"],
      };
    }
    return null;
  } catch {
    return null;
  }
}

export async function getAdminSession(): Promise<AdminSession | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (!token) return null;
  return verifyAdminToken(token);
}

