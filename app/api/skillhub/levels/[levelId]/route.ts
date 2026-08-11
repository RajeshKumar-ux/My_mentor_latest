import { NextResponse } from "next/server";
import { requireUser } from "@/lib/skillhub/auth";
import { getDb } from "@/lib/skillhub/db";
import { getLevelStatuses, serializeCheckpointForStudent } from "@/lib/skillhub/logic";

export async function GET(_req: Request, { params }: { params: Promise<{ levelId: string }> }) {
  const user = await requireUser();
  if (!user) return NextResponse.json({ error: "Not authenticated." }, { status: 401 });

  const { levelId } = await params;
  const db = await getDb();
  const level = db.data.levels.find((l) => l.id === levelId);
  if (!level) return NextResponse.json({ error: "Level not found." }, { status: 404 });

  if (user.role === "student") {
    const statuses = getLevelStatuses(db, user.id, level.courseId);
    const status = statuses.get(level.id);
    if (status === "locked") {
      return NextResponse.json({ error: "This level is locked. Complete earlier levels first." }, { status: 403 });
    }
  }

  const video = db.data.videos.find((v) => v.id === level.videoId);
  const checkpoints = db.data.checkpoints
    .filter((c) => c.levelId === level.id)
    .sort((a, b) => a.order - b.order);

  const progress = db.data.progress.find((p) => p.userId === user.id && p.levelId === level.id);
  const course = db.data.courses.find((c) => c.id === level.courseId);
  const stage = db.data.stages.find((s) => s.id === level.stageId);

  return NextResponse.json({
    level: {
      id: level.id,
      number: level.number,
      title: level.title,
      description: level.description,
      objectives: level.objectives,
      xpReward: level.xpReward,
      estimatedDuration: level.estimatedDuration,
      theory: level.theory,
    },
    course: course ? { id: course.id, name: course.name, language: course.language } : null,
    stage: stage ? { id: stage.id, name: stage.name } : null,
    video: video
      ? {
          id: video.id,
          url: video.url,
          durationSeconds: video.durationSeconds,
          transcript: video.transcript,
          notes: video.notes,
          resources: video.resources,
        }
      : null,
    checkpoints: checkpoints.map(serializeCheckpointForStudent),
    progress: progress
      ? {
          videoWatched: progress.videoWatched,
          checkpointsCompleted: progress.checkpointsCompleted,
          completed: progress.completed,
        }
      : { videoWatched: false, checkpointsCompleted: [], completed: false },
  });
}
