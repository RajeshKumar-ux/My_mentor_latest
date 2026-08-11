import type { Low } from "lowdb";
import type { SkillHubDB } from "@/lib/skillhub/types";

function parseMinutes(duration: string): number {
  const match = duration.match(/(\d+)/);
  return match ? Number(match[1]) : 0;
}

function daysAgo(iso: string | null): number {
  if (!iso) return Infinity;
  return (Date.now() - new Date(iso).getTime()) / (1000 * 60 * 60 * 24);
}

export function computeAdminOverview(db: Low<SkillHubDB>) {
  const students = db.data.users.filter((u) => u.role === "student");
  const activeStudents = students.filter((s) => daysAgo(s.lastActiveDate) <= 7);
  const dau = students.filter((s) => daysAgo(s.lastActiveDate) <= 1).length;
  const mau = students.filter((s) => daysAgo(s.lastActiveDate) <= 30).length;

  const completedProgress = db.data.progress.filter((p) => p.completed);
  const learningMinutes = completedProgress.reduce((sum, p) => {
    const level = db.data.levels.find((l) => l.id === p.levelId);
    return sum + (level ? parseMinutes(level.estimatedDuration) : 0);
  }, 0);

  const recentlyActive = [...students]
    .sort((a, b) => new Date(b.lastActiveDate ?? 0).getTime() - new Date(a.lastActiveDate ?? 0).getTime())
    .slice(0, 6)
    .map((s) => ({
      id: s.id,
      name: s.name,
      email: s.email,
      xp: s.xp,
      streak: s.streak,
      lastActiveDate: s.lastActiveDate,
    }));

  return {
    totalStudents: students.length,
    activeStudents: activeStudents.length,
    totalCourses: db.data.courses.length,
    totalLevels: db.data.levels.length,
    videosUploaded: db.data.videos.length,
    codingChallenges: db.data.checkpoints.length,
    completedLevels: completedProgress.length,
    learningHours: Math.round((learningMinutes / 60) * 10) / 10,
    dau,
    mau,
    recentlyActive,
  };
}
