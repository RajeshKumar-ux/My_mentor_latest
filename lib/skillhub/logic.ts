import type { Low } from "lowdb";
import type { Checkpoint, Level, SkillHubDB, Stage } from "@/lib/skillhub/types";

/** Issues a certificate the moment every level in a course is completed (idempotent). */
export function maybeIssueCertificate(db: Low<SkillHubDB>, userId: string, courseId: string): boolean {
  const { percent } = computeCourseProgress(db, userId, courseId);
  if (percent < 100) return false;

  const alreadyIssued = db.data.certificates.some((c) => c.userId === userId && c.courseId === courseId);
  if (alreadyIssued) return false;

  db.data.certificates.push({
    id: `cert-${userId}-${courseId}`,
    userId,
    courseId,
    issuedAt: new Date().toISOString(),
  });
  return true;
}

export function getOrderedLevels(db: Low<SkillHubDB>, courseId: string): Level[] {
  const stages = db.data.stages
    .filter((s) => s.courseId === courseId)
    .sort((a, b) => a.order - b.order);

  const levels: Level[] = [];
  for (const stage of stages) {
    const stageLevels = db.data.levels
      .filter((l) => l.stageId === stage.id)
      .sort((a, b) => a.number - b.number);
    levels.push(...stageLevels);
  }
  return levels;
}

export type LevelStatus = "locked" | "current" | "completed";

export function getLevelStatuses(
  db: Low<SkillHubDB>,
  userId: string,
  courseId: string
): Map<string, LevelStatus> {
  const ordered = getOrderedLevels(db, courseId);
  const progressByLevel = new Map(
    db.data.progress.filter((p) => p.userId === userId && p.courseId === courseId).map((p) => [p.levelId, p])
  );

  const statuses = new Map<string, LevelStatus>();
  let unlockedNext = true;

  for (const level of ordered) {
    const progress = progressByLevel.get(level.id);
    if (progress?.completed) {
      statuses.set(level.id, "completed");
      continue;
    }
    if (unlockedNext) {
      statuses.set(level.id, "current");
      unlockedNext = false;
    } else {
      statuses.set(level.id, "locked");
    }
  }

  return statuses;
}

export function computeCourseProgress(db: Low<SkillHubDB>, userId: string, courseId: string) {
  const ordered = getOrderedLevels(db, courseId);
  const completedCount = db.data.progress.filter(
    (p) => p.userId === userId && p.courseId === courseId && p.completed
  ).length;
  return {
    totalLevels: ordered.length,
    completedLevels: completedCount,
    percent: ordered.length === 0 ? 0 : Math.round((completedCount / ordered.length) * 100),
  };
}

export function getStageForLevel(db: Low<SkillHubDB>, level: Level): Stage | undefined {
  return db.data.stages.find((s) => s.id === level.stageId);
}

/** Strips hidden-test-case answers before sending a checkpoint to the client. */
export function serializeCheckpointForStudent(cp: Checkpoint) {
  return {
    id: cp.id,
    order: cp.order,
    timestampSeconds: cp.timestampSeconds,
    type: cp.type,
    title: cp.title,
    businessScenario: cp.businessScenario,
    problemStatement: cp.problemStatement,
    learningObjective: cp.learningObjective,
    expectedSkills: cp.expectedSkills,
    difficulty: cp.difficulty,
    programmingLanguage: cp.programmingLanguage,
    starterCode: cp.starterCode,
    constraints: cp.constraints,
    hints: cp.hints,
    marks: cp.marks,
    xp: cp.xp,
    retryLimit: cp.retryLimit,
    visibleTestCases: cp.testCases
      .filter((t) => !t.hidden)
      .map((t) => ({ id: t.id, input: t.input, expectedOutput: t.expectedOutput, description: t.description })),
    hiddenTestCaseCount: cp.testCases.filter((t) => t.hidden).length,
  };
}

export function nextCheckpointToUnlock(video: { checkpointIds: string[] }, checkpointsCompleted: string[]) {
  return video.checkpointIds.find((id) => !checkpointsCompleted.includes(id)) ?? null;
}

const STREAK_GRACE_MS = 1000 * 60 * 60 * 36; // allow a 36h window so "daily" doesn't break on timezones

export function bumpStreak(lastActiveDate: string | null, currentStreak: number): number {
  if (!lastActiveDate) return 1;
  const last = new Date(lastActiveDate).getTime();
  const now = Date.now();
  const diff = now - last;
  if (diff <= 1000 * 60 * 60 * 20) return currentStreak || 1; // same day, keep streak
  if (diff <= STREAK_GRACE_MS) return (currentStreak || 0) + 1; // next day, extend streak
  return 1; // streak broken, restart
}
