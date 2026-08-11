import type { Low } from "lowdb";
import type { SkillHubDB } from "@/lib/skillhub/types";
import { computeCourseProgress } from "@/lib/skillhub/logic";

export function computeCourseReports(db: Low<SkillHubDB>) {
  return db.data.courses.map((course) => {
    const enrollments = db.data.enrollments.filter((e) => e.courseId === course.id);
    const avgCompletion = enrollments.length
      ? Math.round(
          enrollments.reduce((sum, e) => sum + computeCourseProgress(db, e.userId, course.id).percent, 0) /
            enrollments.length
        )
      : 0;
    const certificates = db.data.certificates.filter((c) => c.courseId === course.id).length;
    return {
      id: course.id,
      name: course.name,
      enrolledCount: enrollments.length,
      avgCompletion,
      certificatesIssued: certificates,
      levelCount: db.data.levels.filter((l) => l.courseId === course.id).length,
    };
  });
}

export function computeChallengeReports(db: Low<SkillHubDB>) {
  return db.data.checkpoints.map((cp) => {
    const submissions = db.data.submissions.filter((s) => s.checkpointId === cp.id);
    const passed = submissions.filter((s) => s.passed).length;
    const level = db.data.levels.find((l) => l.id === cp.levelId);
    return {
      id: cp.id,
      title: cp.title,
      levelTitle: level?.title ?? "",
      attempts: submissions.length,
      passRate: submissions.length ? Math.round((passed / submissions.length) * 100) : null,
    };
  });
}

export function computeLeaderboard(db: Low<SkillHubDB>) {
  return db.data.users
    .filter((u) => u.role === "student")
    .sort((a, b) => b.xp - a.xp)
    .slice(0, 10)
    .map((u, i) => ({ rank: i + 1, id: u.id, name: u.name, xp: u.xp, streak: u.streak }));
}

export function computeOverallAccuracy(db: Low<SkillHubDB>) {
  const total = db.data.submissions.length;
  const passed = db.data.submissions.filter((s) => s.passed).length;
  return total ? Math.round((passed / total) * 100) : 0;
}
