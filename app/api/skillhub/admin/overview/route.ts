import { NextResponse } from "next/server";
import { requireUser } from "@/lib/skillhub/auth";
import { getDb } from "@/lib/skillhub/db";
import { computeAdminOverview } from "@/lib/skillhub/admin-stats";

export async function GET() {
  const user = await requireUser("admin");
  if (!user) return NextResponse.json({ error: "Not authenticated." }, { status: 401 });

  const db = await getDb();
  return NextResponse.json(computeAdminOverview(db));
}
