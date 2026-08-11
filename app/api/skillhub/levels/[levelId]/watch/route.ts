import { NextResponse } from "next/server";
import { requireUser } from "@/lib/skillhub/auth";
import { getDb } from "@/lib/skillhub/db";
import { maybeIssueCertificate } from "@/lib/skillhub/logic";

export async function POST(_req: Request, { params }: { params: Promise<{ levelId: string }> }) {
  const user = await requireUser("student");
  if (!user) return NextResponse.json({ error: "Not authenticated." }, { status: 401 });

  const { levelId } = await params;
  const db = await getDb();
  const level = db.data.levels.find((l) => l.id === levelId);
  if (!level) return NextResponse.json({ error: "Level not found." }, { status: 404 });

  let progress = db.data.progress.find((p) => p.userId === user.id && p.levelId === levelId);
  if (!progress) {
    progress = {
      userId: user.id,
      levelId,
      courseId: level.courseId,
      stageId: level.stageId,
      videoWatched: true,
      checkpointsCompleted: [],
      completed: false,
      completedAt: null,
      xpEarned: 0,
    };
    db.data.progress.push(progress);
  } else {
    progress.videoWatched = true;
  }

  const video = db.data.videos.find((v) => v.id === level.videoId);
  const allCheckpointsDone = video
    ? video.checkpointIds.every((id) => progress!.checkpointsCompleted.includes(id))
    : false;

  let levelJustCompleted = false;
  if (allCheckpointsDone && !progress.completed) {
    progress.completed = true;
    progress.completedAt = new Date().toISOString();
    levelJustCompleted = true;
    maybeIssueCertificate(db, user.id, level.courseId);
  }

  await db.write();
  return NextResponse.json({ ok: true, levelCompleted: levelJustCompleted });
}
