import { NextRequest, NextResponse } from "next/server";
import { requireUser } from "@/lib/skillhub/auth";
import { getDb } from "@/lib/skillhub/db";
import { executeCode, matchOutput, type SupportedLanguage } from "@/lib/skillhub/execute";
import { bumpStreak, maybeIssueCertificate, nextCheckpointToUnlock } from "@/lib/skillhub/logic";
import type { Submission, SubmissionResult } from "@/lib/skillhub/types";

const SUPPORTED: SupportedLanguage[] = ["python", "javascript", "java", "cpp"];

export async function POST(req: NextRequest, { params }: { params: Promise<{ checkpointId: string }> }) {
  const user = await requireUser("student");
  if (!user) return NextResponse.json({ error: "Not authenticated." }, { status: 401 });

  const { checkpointId } = await params;
  const body = await req.json().catch(() => null);
  const language = (body?.language as SupportedLanguage) ?? "python";
  const code = typeof body?.code === "string" ? body.code : "";

  if (!SUPPORTED.includes(language)) {
    return NextResponse.json({ error: "Unsupported language." }, { status: 400 });
  }
  if (code.length > 20_000) {
    return NextResponse.json({ error: "Code is too long." }, { status: 400 });
  }

  const db = await getDb();
  const checkpoint = db.data.checkpoints.find((c) => c.id === checkpointId);
  if (!checkpoint) return NextResponse.json({ error: "Checkpoint not found." }, { status: 404 });

  const level = db.data.levels.find((l) => l.id === checkpoint.levelId);
  if (!level) return NextResponse.json({ error: "Level not found." }, { status: 404 });

  let progress = db.data.progress.find((p) => p.userId === user.id && p.levelId === level.id);
  const attemptsSoFar = db.data.submissions.filter(
    (s) => s.userId === user.id && s.checkpointId === checkpointId
  ).length;

  if (attemptsSoFar >= checkpoint.retryLimit) {
    return NextResponse.json({ error: "Retry limit reached for this checkpoint." }, { status: 429 });
  }

  const start = Date.now();
  const results: SubmissionResult[] = [];
  for (const testCase of checkpoint.testCases) {
    const execResult = await executeCode(language, code, testCase.input);
    const passed =
      !execResult.timedOut &&
      execResult.exitCode === 0 &&
      matchOutput(execResult.stdout, testCase.expectedOutput, testCase.matchType);

    results.push({
      testCaseId: testCase.id,
      passed,
      actualOutput: testCase.hidden ? "" : execResult.stdout,
      expectedOutput: testCase.hidden ? "" : testCase.expectedOutput,
      error: execResult.stderr || (execResult.timedOut ? "Execution timed out." : null),
      hidden: testCase.hidden,
    });
  }

  const allPassed = results.every((r) => r.passed);
  const executionTimeMs = Date.now() - start;

  const submission: Submission = {
    id: `sub-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    userId: user.id,
    checkpointId,
    levelId: level.id,
    code,
    language,
    passed: allPassed,
    results,
    executionTimeMs,
    submittedAt: new Date().toISOString(),
  };
  db.data.submissions.push(submission);

  let levelJustCompleted = false;

  if (allPassed) {
    if (!progress) {
      progress = {
        userId: user.id,
        levelId: level.id,
        courseId: level.courseId,
        stageId: level.stageId,
        videoWatched: false,
        checkpointsCompleted: [],
        completed: false,
        completedAt: null,
        xpEarned: 0,
      };
      db.data.progress.push(progress);
    }

    if (!progress.checkpointsCompleted.includes(checkpointId)) {
      progress.checkpointsCompleted.push(checkpointId);
      progress.xpEarned += checkpoint.xp;
      user.xp += checkpoint.xp;
    }

    const video = db.data.videos.find((v) => v.id === checkpoint.videoId);
    const allCheckpointsDone = video
      ? video.checkpointIds.every((id) => progress!.checkpointsCompleted.includes(id))
      : false;

    if (allCheckpointsDone && progress.videoWatched && !progress.completed) {
      progress.completed = true;
      progress.completedAt = new Date().toISOString();
      progress.xpEarned += level.xpReward - checkpoint.xp; // level bonus on top of checkpoint XP already added
      user.xp += level.xpReward - checkpoint.xp;
      user.streak = bumpStreak(user.lastActiveDate, user.streak);
      user.lastActiveDate = new Date().toISOString();
      levelJustCompleted = true;
      maybeIssueCertificate(db, user.id, level.courseId);
    }
  }

  await db.write();

  const video = db.data.videos.find((v) => v.id === checkpoint.videoId);
  const nextCheckpointId = video ? nextCheckpointToUnlock(video, progress?.checkpointsCompleted ?? []) : null;

  return NextResponse.json({
    passed: allPassed,
    results,
    executionTimeMs,
    xpEarned: allPassed ? checkpoint.xp : 0,
    levelCompleted: levelJustCompleted,
    levelBonusXp: levelJustCompleted ? level.xpReward - checkpoint.xp : 0,
    nextCheckpointId,
    attemptsRemaining: checkpoint.retryLimit - (attemptsSoFar + 1),
  });
}
