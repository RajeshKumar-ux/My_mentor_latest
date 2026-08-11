import { NextResponse } from "next/server";
import { requireUser } from "@/lib/skillhub/auth";
import { getDb } from "@/lib/skillhub/db";
import { computeCourseProgress, getLevelStatuses, getOrderedLevels } from "@/lib/skillhub/logic";

export async function GET() {
  const user = await requireUser("student");
  if (!user) return NextResponse.json({ error: "Not authenticated." }, { status: 401 });

  const db = await getDb();
  const enrollments = db.data.enrollments.filter((e) => e.userId === user.id);

  const courses = enrollments
    .map((e) => db.data.courses.find((c) => c.id === e.courseId))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  const enriched = courses.map((course) => {
    const statuses = getLevelStatuses(db, user.id, course.id);
    const ordered = getOrderedLevels(db, course.id);
    const currentLevel = ordered.find((l) => statuses.get(l.id) === "current");
    const stage = currentLevel ? db.data.stages.find((s) => s.id === currentLevel.stageId) : undefined;
    const progress = computeCourseProgress(db, user.id, course.id);
    return { course, progress, currentLevel, stageName: stage?.name ?? "" };
  });

  const continueSummary = enriched.find((c) => c.currentLevel);
  const continueLearning = continueSummary?.currentLevel
    ? {
        courseId: continueSummary.course.id,
        courseName: continueSummary.course.name,
        stageName: continueSummary.stageName,
        levelId: continueSummary.currentLevel.id,
        levelTitle: continueSummary.currentLevel.title,
        levelNumber: continueSummary.currentLevel.number,
      }
    : null;

  const courseSummaries = enriched.map(({ course, progress }) => ({
    id: course.id,
    name: course.name,
    thumbnailEmoji: course.thumbnailEmoji,
    language: course.language,
    progress,
  }));

  const completedLevels = db.data.progress
    .filter((p) => p.userId === user.id && p.completed)
    .sort((a, b) => new Date(b.completedAt ?? 0).getTime() - new Date(a.completedAt ?? 0).getTime())
    .slice(0, 5)
    .map((p) => {
      const level = db.data.levels.find((l) => l.id === p.levelId);
      const course = db.data.courses.find((c) => c.id === p.courseId);
      return {
        levelId: p.levelId,
        levelTitle: level?.title ?? "Level",
        courseName: course?.name ?? "",
        completedAt: p.completedAt,
        xpEarned: p.xpEarned,
      };
    });

  const totalCompletedLevels = db.data.progress.filter((p) => p.userId === user.id && p.completed).length;
  const certificates = db.data.certificates.filter((c) => c.userId === user.id);

  const achievements = [
    { id: "first-level", label: "First Level Complete", unlocked: totalCompletedLevels >= 1, icon: "🎯" },
    { id: "streak-3", label: "3-Day Streak", unlocked: user.streak >= 3, icon: "🔥" },
    { id: "xp-500", label: "500 XP Earned", unlocked: user.xp >= 500, icon: "⭐" },
    { id: "stage-clear", label: "Stage Cleared", unlocked: courseSummaries.some((c) => c.progress.percent >= 33), icon: "🏆" },
  ];

  return NextResponse.json({
    user: { id: user.id, name: user.name, xp: user.xp, streak: user.streak },
    continueLearning,
    courses: courseSummaries,
    recentlyCompleted: completedLevels,
    achievements,
    certificates: certificates.map((c) => ({ id: c.id, courseId: c.courseId, issuedAt: c.issuedAt })),
    totalCompletedLevels,
  });
}
