import { NextResponse } from "next/server";
import { requireUser } from "@/lib/skillhub/auth";
import { getDb } from "@/lib/skillhub/db";
import { computeCourseProgress } from "@/lib/skillhub/logic";

export async function GET() {
  const user = await requireUser();
  if (!user) return NextResponse.json({ error: "Not authenticated." }, { status: 401 });

  const db = await getDb();
  const courses = db.data.courses.filter((c) => user.role === "admin" || c.status === "published");
  const enrolledIds = new Set(
    db.data.enrollments.filter((e) => e.userId === user.id).map((e) => e.courseId)
  );

  return NextResponse.json({
    courses: courses.map((c) => ({
      id: c.id,
      name: c.name,
      description: c.description,
      thumbnailEmoji: c.thumbnailEmoji,
      language: c.language,
      difficulty: c.difficulty,
      estimatedDuration: c.estimatedDuration,
      status: c.status,
      enrolled: enrolledIds.has(c.id),
      progress: enrolledIds.has(c.id) ? computeCourseProgress(db, user.id, c.id) : null,
    })),
  });
}
