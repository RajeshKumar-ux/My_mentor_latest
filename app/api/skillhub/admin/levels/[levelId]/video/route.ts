import { NextRequest, NextResponse } from "next/server";
import { requireUser } from "@/lib/skillhub/auth";
import { getDb } from "@/lib/skillhub/db";

export async function PUT(req: NextRequest, { params }: { params: Promise<{ levelId: string }> }) {
  const user = await requireUser("admin");
  if (!user) return NextResponse.json({ error: "Not authenticated." }, { status: 401 });

  const { levelId } = await params;
  const body = await req.json().catch(() => null);
  const db = await getDb();
  const level = db.data.levels.find((l) => l.id === levelId);
  if (!level) return NextResponse.json({ error: "Level not found." }, { status: 404 });

  const video = db.data.videos.find((v) => v.id === level.videoId);
  if (!video) return NextResponse.json({ error: "Video not found." }, { status: 404 });

  if (typeof body?.url === "string" && body.url.trim()) video.url = body.url.trim();
  if (typeof body?.thumbnail === "string") video.thumbnail = body.thumbnail;
  if (Number.isFinite(body?.durationSeconds) && body.durationSeconds > 0) {
    video.durationSeconds = Number(body.durationSeconds);
  }
  if (typeof body?.transcript === "string") video.transcript = body.transcript;
  if (typeof body?.notes === "string") video.notes = body.notes;
  if (Array.isArray(body?.resources)) video.resources = body.resources;

  await db.write();
  return NextResponse.json({ video });
}
