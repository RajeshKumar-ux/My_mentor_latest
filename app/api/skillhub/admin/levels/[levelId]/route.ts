import { NextRequest, NextResponse } from "next/server";
import { requireUser } from "@/lib/skillhub/auth";
import { getDb } from "@/lib/skillhub/db";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ levelId: string }> }) {
  const user = await requireUser("admin");
  if (!user) return NextResponse.json({ error: "Not authenticated." }, { status: 401 });

  const { levelId } = await params;
  const db = await getDb();
  const level = db.data.levels.find((l) => l.id === levelId);
  if (!level) return NextResponse.json({ error: "Level not found." }, { status: 404 });

  const video = db.data.videos.find((v) => v.id === level.videoId);
  const checkpoints = db.data.checkpoints
    .filter((c) => c.levelId === levelId)
    .sort((a, b) => a.order - b.order);
  const course = db.data.courses.find((c) => c.id === level.courseId);
  const stage = db.data.stages.find((s) => s.id === level.stageId);

  return NextResponse.json({ level, video, checkpoints, course, stage });
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ levelId: string }> }) {
  const user = await requireUser("admin");
  if (!user) return NextResponse.json({ error: "Not authenticated." }, { status: 401 });

  const { levelId } = await params;
  const body = await req.json().catch(() => null);
  const db = await getDb();
  const level = db.data.levels.find((l) => l.id === levelId);
  if (!level) return NextResponse.json({ error: "Level not found." }, { status: 404 });

  if (typeof body?.title === "string" && body.title.trim()) level.title = body.title.trim();
  if (typeof body?.description === "string") level.description = body.description;
  if (Array.isArray(body?.objectives)) level.objectives = body.objectives;
  if (Number.isFinite(body?.xpReward)) level.xpReward = Number(body.xpReward);
  if (Number.isFinite(body?.passPercentage)) level.passPercentage = Number(body.passPercentage);
  if (typeof body?.estimatedDuration === "string") level.estimatedDuration = body.estimatedDuration;
  if (body?.theory && typeof body.theory === "object") {
    level.theory = { ...level.theory, ...body.theory };
  }

  await db.write();
  return NextResponse.json({ level });
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ levelId: string }> }) {
  const user = await requireUser("admin");
  if (!user) return NextResponse.json({ error: "Not authenticated." }, { status: 401 });

  const { levelId } = await params;
  const db = await getDb();
  const level = db.data.levels.find((l) => l.id === levelId);
  if (!level) return NextResponse.json({ error: "Level not found." }, { status: 404 });

  const checkpointIds = db.data.checkpoints.filter((c) => c.levelId === levelId).map((c) => c.id);

  db.data.levels = db.data.levels.filter((l) => l.id !== levelId);
  db.data.videos = db.data.videos.filter((v) => v.levelId !== levelId);
  db.data.checkpoints = db.data.checkpoints.filter((c) => c.levelId !== levelId);
  db.data.progress = db.data.progress.filter((p) => p.levelId !== levelId);
  db.data.submissions = db.data.submissions.filter((s) => !checkpointIds.includes(s.checkpointId));

  const stage = db.data.stages.find((s) => s.id === level.stageId);
  if (stage) stage.levelIds = stage.levelIds.filter((id) => id !== levelId);

  await db.write();
  return NextResponse.json({ ok: true });
}
