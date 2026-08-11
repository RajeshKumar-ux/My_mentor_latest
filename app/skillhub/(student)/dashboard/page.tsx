import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowRight, Award, CheckCircle2, Flame, PlayCircle, Star, Trophy } from "lucide-react";
import { requireUser } from "@/lib/skillhub/auth";
import { getDb } from "@/lib/skillhub/db";
import { computeCourseProgress, getLevelStatuses, getOrderedLevels } from "@/lib/skillhub/logic";
import { ShCard } from "@/components/skillhub/ui/sh-card";
import { ShProgress } from "@/components/skillhub/ui/sh-progress";
import { ShButton } from "@/components/skillhub/ui/sh-button";

export default async function DashboardPage() {
  const user = await requireUser("student");
  if (!user) redirect("/skillhub/login");

  const db = await getDb();
  const enrollments = db.data.enrollments.filter((e) => e.userId === user.id);
  const courses = enrollments
    .map((e) => db.data.courses.find((c) => c.id === e.courseId))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  const courseSummaries = courses.map((course) => {
    const statuses = getLevelStatuses(db, user.id, course.id);
    const ordered = getOrderedLevels(db, course.id);
    const currentLevel = ordered.find((l) => statuses.get(l.id) === "current");
    const stage = currentLevel ? db.data.stages.find((s) => s.id === currentLevel.stageId) : undefined;
    const progress = computeCourseProgress(db, user.id, course.id);

    return { course, progress, currentLevel, stageName: stage?.name ?? "" };
  });

  const continueSummary = courseSummaries.find((c) => c.currentLevel);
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

  const recentlyCompleted = db.data.progress
    .filter((p) => p.userId === user.id && p.completed)
    .sort((a, b) => new Date(b.completedAt ?? 0).getTime() - new Date(a.completedAt ?? 0).getTime())
    .slice(0, 5)
    .map((p) => {
      const level = db.data.levels.find((l) => l.id === p.levelId);
      const course = db.data.courses.find((c) => c.id === p.courseId);
      return { level, course, p };
    });

  const totalCompletedLevels = db.data.progress.filter((p) => p.userId === user.id && p.completed).length;
  const certificates = db.data.certificates.filter((c) => c.userId === user.id);

  const achievements = [
    { id: "first-level", label: "First Level Complete", unlocked: totalCompletedLevels >= 1, icon: "🎯" },
    { id: "streak-3", label: "3-Day Streak", unlocked: user.streak >= 3, icon: "🔥" },
    { id: "xp-500", label: "500 XP Earned", unlocked: user.xp >= 500, icon: "⭐" },
    {
      id: "stage-clear",
      label: "Stage Cleared",
      unlocked: courseSummaries.some((c) => c.progress.percent >= 33),
      icon: "🏆",
    },
  ];

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold text-sh-heading">Welcome back, {user.name.split(" ")[0]}</h1>
        <p className="mt-1 text-sh-muted">Pick up right where you left off.</p>
      </div>

      {continueLearning && (
        <ShCard strong className="relative overflow-hidden">
          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-sh-primary/20 blur-3xl" />
          <div className="relative flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-sh-primary-2">
                Continue Learning
              </p>
              <h2 className="mt-2 text-2xl font-bold text-sh-heading">{continueLearning.levelTitle}</h2>
              <p className="mt-1 text-sm text-sh-muted">
                {continueLearning.courseName} · {continueLearning.stageName} · Level{" "}
                {continueLearning.levelNumber}
              </p>
            </div>
            <Link href={`/skillhub/learn/${continueLearning.levelId}`}>
              <ShButton size="lg">
                <PlayCircle className="h-5 w-5" />
                Continue Learning
                <ArrowRight className="h-4 w-4" />
              </ShButton>
            </Link>
          </div>
        </ShCard>
      )}

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <ShCard className="flex items-center gap-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sh-primary/15">
            <Star className="h-5 w-5 text-sh-primary-2" />
          </div>
          <div>
            <p className="text-xl font-bold text-sh-heading">{user.xp.toLocaleString("en-IN")}</p>
            <p className="text-xs text-sh-muted">Total XP</p>
          </div>
        </ShCard>
        <ShCard className="flex items-center gap-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sh-warning/15">
            <Flame className="h-5 w-5 text-sh-warning" />
          </div>
          <div>
            <p className="text-xl font-bold text-sh-heading">{user.streak}</p>
            <p className="text-xs text-sh-muted">Day Streak</p>
          </div>
        </ShCard>
        <ShCard className="flex items-center gap-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sh-success/15">
            <CheckCircle2 className="h-5 w-5 text-sh-success" />
          </div>
          <div>
            <p className="text-xl font-bold text-sh-heading">{totalCompletedLevels}</p>
            <p className="text-xs text-sh-muted">Levels Completed</p>
          </div>
        </ShCard>
        <ShCard className="flex items-center gap-4">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-sh-gold/15">
            <Award className="h-5 w-5 text-sh-gold" />
          </div>
          <div>
            <p className="text-xl font-bold text-sh-heading">{certificates.length}</p>
            <p className="text-xs text-sh-muted">Certificates</p>
          </div>
        </ShCard>
      </div>

      <div>
        <h2 className="mb-4 text-lg font-bold text-sh-heading">My Courses</h2>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {courseSummaries.map(({ course, progress }) => (
            <ShCard key={course.id}>
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sh-primary/15 text-2xl">
                  {course.thumbnailEmoji}
                </div>
                <div className="min-w-0 flex-1">
                  <h3 className="truncate font-bold text-sh-heading">{course.name}</h3>
                  <p className="text-xs text-sh-muted">{course.language}</p>
                </div>
              </div>
              <div className="mt-4">
                <div className="mb-1.5 flex justify-between text-xs font-medium text-sh-muted">
                  <span>
                    {progress.completedLevels} / {progress.totalLevels} levels
                  </span>
                  <span>{progress.percent}%</span>
                </div>
                <ShProgress value={progress.percent} />
              </div>
              <Link
                href={`/skillhub/journey/${course.id}`}
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-sh-primary-2"
              >
                View Journey
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </ShCard>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div>
          <h2 className="mb-4 text-lg font-bold text-sh-heading">Achievements</h2>
          <ShCard>
            <div className="grid grid-cols-2 gap-4">
              {achievements.map((a) => (
                <div
                  key={a.id}
                  className={`flex items-center gap-3 rounded-xl border p-3 ${
                    a.unlocked ? "border-sh-gold/30 bg-sh-gold/5" : "border-sh-border opacity-40"
                  }`}
                >
                  <span className="text-2xl">{a.icon}</span>
                  <span className="text-xs font-semibold text-sh-heading">{a.label}</span>
                </div>
              ))}
            </div>
          </ShCard>
        </div>

        <div>
          <h2 className="mb-4 text-lg font-bold text-sh-heading">Recently Completed</h2>
          <ShCard className="flex flex-col gap-3">
            {recentlyCompleted.length === 0 && (
              <p className="text-sm text-sh-muted">Complete your first level to see it here.</p>
            )}
            {recentlyCompleted.map(({ level, course, p }) => (
              <div key={p.levelId} className="flex items-center justify-between gap-3 border-b border-sh-border pb-3 last:border-0 last:pb-0">
                <div className="flex items-center gap-3">
                  <Trophy className="h-4 w-4 shrink-0 text-sh-gold" />
                  <div>
                    <p className="text-sm font-semibold text-sh-heading">{level?.title}</p>
                    <p className="text-xs text-sh-muted">{course?.name}</p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-sh-primary-2">+{p.xpEarned} XP</span>
              </div>
            ))}
          </ShCard>
        </div>
      </div>
    </div>
  );
}
