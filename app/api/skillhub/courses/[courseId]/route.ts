import { NextResponse } from "next/server";
import { requireUser } from "@/lib/skillhub/auth";
import { getDb } from "@/lib/skillhub/db";
import { computeCourseProgress, getLevelStatuses } from "@/lib/skillhub/logic";

export async function GET(_req: Request, { params }: { params: Promise<{ courseId: string }> }) {
  const user = await requireUser();
  if (!user) return NextResponse.json({ error: "Not authenticated." }, { status: 401 });

  const { courseId } = await params;
  const db = await getDb();
  const course = db.data.courses.find((c) => c.id === courseId);
  if (!course) return NextResponse.json({ error: "Course not found." }, { status: 404 });

  const statuses = getLevelStatuses(db, user.id, courseId);
  const stages = db.data.stages
    .filter((s) => s.courseId === courseId)
    .sort((a, b) => a.order - b.order)
    .map((stage) => {
      const levels = db.data.levels
        .filter((l) => l.stageId === stage.id)
        .sort((a, b) => a.number - b.number)
        .map((level) => ({
          id: level.id,
          number: level.number,
          title: level.title,
          description: level.description,
          xpReward: level.xpReward,
          estimatedDuration: level.estimatedDuration,
          status: statuses.get(level.id) ?? "locked",
        }));
      const completed = levels.filter((l) => l.status === "completed").length;
      return {
        id: stage.id,
        name: stage.name,
        order: stage.order,
        levels,
        progressPercent: levels.length === 0 ? 0 : Math.round((completed / levels.length) * 100),
      };
    });

  return NextResponse.json({
    course: {
      id: course.id,
      name: course.name,
      description: course.description,
      thumbnailEmoji: course.thumbnailEmoji,
      language: course.language,
      difficulty: course.difficulty,
    },
    stages,
    progress: computeCourseProgress(db, user.id, courseId),
  });
}
