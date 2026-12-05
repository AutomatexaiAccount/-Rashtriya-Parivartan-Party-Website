import { NextResponse } from "next/server";
import fs from "node:fs";
import { getAdminSession } from "@/lib/auth";
import { getDbPath, logActivity } from "@/lib/db";

export async function GET() {
  const session = await getAdminSession();
  if (!session || session.role !== "super_admin") {
    return NextResponse.json(
      { error: "Super Admin access required for database backup." },
      { status: 403 }
    );
  }

  const dbPath = getDbPath();
  if (!fs.existsSync(dbPath)) {
    return NextResponse.json({ error: "Database file not found." }, { status: 404 });
  }

  const bytes = fs.readFileSync(dbPath);
  logActivity(session.email, "BACKUP", "database", "rpp.db", "Downloaded SQLite backup");

  return new NextResponse(bytes, {
    status: 200,
    headers: {
      "Content-Type": "application/octet-stream",
      "Content-Disposition": `attachment; filename="rpp-backup-${new Date()
        .toISOString()
        .slice(0, 10)}.db"`,
    },
  });
}

