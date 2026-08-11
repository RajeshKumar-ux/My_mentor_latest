import { NextRequest, NextResponse } from "next/server";
import { requireUser } from "@/lib/skillhub/auth";
import { getDb } from "@/lib/skillhub/db";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ courseId: string }> }) {
  const user = await requireUser("admin");
  if (!user) return NextResponse.json({ error: "Not authenticated." }, { status: 401 });

  const { courseId } = await params;
  const db = await getDb();
  const course = db.data.courses.find((c) => c.id === courseId);
  if (!course) return NextResponse.json({ error: "Course not found." }, { status: 404 });

  const stages = db.data.stages
    .filter((s) => s.courseId === courseId)
    .sort((a, b) => a.order - b.order)
    .map((stage) => ({
      ...stage,
      levels: db.data.levels
        .filter((l) => l.stageId === stage.id)
        .sort((a, b) => a.number - b.number)
        .map((l) => ({
          id: l.id,
          number: l.number,
          title: l.title,
          xpReward: l.xpReward,
          estimatedDuration: l.estimatedDuration,
          checkpointCount: db.data.checkpoints.filter((c) => c.levelId === l.id).length,
        })),
    }));

  return NextResponse.json({ course, stages });
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ courseId: string }> }) {
  const user = await requireUser("admin");
  if (!user) return NextResponse.json({ error: "Not authenticated." }, { status: 401 });

  const { courseId } = await params;
  const body = await req.json().catch(() => null);
  const db = await getDb();
  const course = db.data.courses.find((c) => c.id === courseId);
  if (!course) return NextResponse.json({ error: "Course not found." }, { status: 404 });

  if (typeof body?.name === "string" && body.name.trim()) course.name = body.name.trim();
  if (typeof body?.description === "string") course.description = body.description;
  if (typeof body?.thumbnailEmoji === "string" && body.thumbnailEmoji) course.thumbnailEmoji = body.thumbnailEmoji;
  if (typeof body?.language === "string" && body.language) course.language = body.language;
  if (["Beginner", "Intermediate", "Advanced"].includes(body?.difficulty)) course.difficulty = body.difficulty;
  if (typeof body?.estimatedDuration === "string") course.estimatedDuration = body.estimatedDuration;
  if (body?.status === "published" || body?.status === "draft") course.status = body.status;
  if (typeof body?.certificateTemplate === "string") course.certificateTemplate = body.certificateTemplate;

  await db.write();
  return NextResponse.json({ course });
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ courseId: string }> }) {
  const user = await requireUser("admin");
  if (!user) return NextResponse.json({ error: "Not authenticated." }, { status: 401 });

  const { courseId } = await params;
  const db = await getDb();
  const course = db.data.courses.find((c) => c.id === courseId);
  if (!course) return NextResponse.json({ error: "Course not found." }, { status: 404 });

  const stageIds = db.data.stages.filter((s) => s.courseId === courseId).map((s) => s.id);
  const levelIds = db.data.levels.filter((l) => l.courseId === courseId).map((l) => l.id);
  const videoIds = db.data.videos.filter((v) => levelIds.includes(v.levelId)).map((v) => v.id);
  const checkpointIds = db.data.checkpoints.filter((c) => levelIds.includes(c.levelId)).map((c) => c.id);

  db.data.courses = db.data.courses.filter((c) => c.id !== courseId);
  db.data.stages = db.data.stages.filter((s) => s.courseId !== courseId);
  db.data.levels = db.data.levels.filter((l) => l.courseId !== courseId);
  db.data.videos = db.data.videos.filter((v) => !videoIds.includes(v.id));
  db.data.checkpoints = db.data.checkpoints.filter((c) => !checkpointIds.includes(c.id));
  db.data.enrollments = db.data.enrollments.filter((e) => e.courseId !== courseId);
  db.data.progress = db.data.progress.filter((p) => p.courseId !== courseId);
  db.data.submissions = db.data.submissions.filter((s) => !checkpointIds.includes(s.checkpointId));
  db.data.certificates = db.data.certificates.filter((c) => c.courseId !== courseId);

  await db.write();
  return NextResponse.json({ ok: true, deletedStages: stageIds.length, deletedLevels: levelIds.length });
}
