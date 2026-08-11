import { NextRequest, NextResponse } from "next/server";
import { requireUser } from "@/lib/skillhub/auth";
import { getDb } from "@/lib/skillhub/db";
import type { TestCase } from "@/lib/skillhub/types";

function parseTestCases(input: unknown): TestCase[] | undefined {
  if (!Array.isArray(input)) return undefined;
  return input.map((t, i) => ({
    id: typeof t?.id === "string" ? t.id : `tc-${Date.now()}-${i}`,
    input: typeof t?.input === "string" ? t.input : "",
    expectedOutput: typeof t?.expectedOutput === "string" ? t.expectedOutput : "",
    description: typeof t?.description === "string" ? t.description : undefined,
    matchType: ["exact", "contains", "regex"].includes(t?.matchType) ? t.matchType : "exact",
    hidden: Boolean(t?.hidden),
  }));
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ checkpointId: string }> }) {
  const user = await requireUser("admin");
  if (!user) return NextResponse.json({ error: "Not authenticated." }, { status: 401 });

  const { checkpointId } = await params;
  const body = await req.json().catch(() => null);
  const db = await getDb();
  const checkpoint = db.data.checkpoints.find((c) => c.id === checkpointId);
  if (!checkpoint) return NextResponse.json({ error: "Checkpoint not found." }, { status: 404 });

  if (typeof body?.title === "string" && body.title.trim()) checkpoint.title = body.title.trim();
  if (typeof body?.businessScenario === "string") checkpoint.businessScenario = body.businessScenario;
  if (typeof body?.problemStatement === "string") checkpoint.problemStatement = body.problemStatement;
  if (typeof body?.learningObjective === "string") checkpoint.learningObjective = body.learningObjective;
  if (Array.isArray(body?.expectedSkills)) checkpoint.expectedSkills = body.expectedSkills;
  if (["Beginner", "Intermediate", "Advanced"].includes(body?.difficulty)) checkpoint.difficulty = body.difficulty;
  if (typeof body?.programmingLanguage === "string") checkpoint.programmingLanguage = body.programmingLanguage;
  if (typeof body?.starterCode === "string") checkpoint.starterCode = body.starterCode;
  if (Array.isArray(body?.constraints)) checkpoint.constraints = body.constraints;
  if (Array.isArray(body?.hints)) checkpoint.hints = body.hints;
  if (typeof body?.solution === "string") checkpoint.solution = body.solution;
  if (typeof body?.explanation === "string") checkpoint.explanation = body.explanation;
  if (Number.isFinite(body?.marks)) checkpoint.marks = Number(body.marks);
  if (Number.isFinite(body?.xp)) checkpoint.xp = Number(body.xp);
  if (Number.isFinite(body?.retryLimit)) checkpoint.retryLimit = Number(body.retryLimit);
  if (["concept", "business", "feature", "project"].includes(body?.type)) checkpoint.type = body.type;

  const parsedTestCases = parseTestCases(body?.testCases);
  if (parsedTestCases) checkpoint.testCases = parsedTestCases;

  if (Number.isFinite(body?.timestampSeconds)) {
    const video = db.data.videos.find((v) => v.id === checkpoint.videoId);
    if (video && body.timestampSeconds >= 0 && body.timestampSeconds <= video.durationSeconds) {
      checkpoint.timestampSeconds = Number(body.timestampSeconds);
    }
  }

  await db.write();
  return NextResponse.json({ checkpoint });
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ checkpointId: string }> }) {
  const user = await requireUser("admin");
  if (!user) return NextResponse.json({ error: "Not authenticated." }, { status: 401 });

  const { checkpointId } = await params;
  const db = await getDb();
  const checkpoint = db.data.checkpoints.find((c) => c.id === checkpointId);
  if (!checkpoint) return NextResponse.json({ error: "Checkpoint not found." }, { status: 404 });

  const video = db.data.videos.find((v) => v.id === checkpoint.videoId);
  db.data.checkpoints = db.data.checkpoints.filter((c) => c.id !== checkpointId);
  if (video) {
    video.checkpointIds = video.checkpointIds.filter((id) => id !== checkpointId);
  }
  // Re-sequence remaining checkpoints' order (1..N) to stay contiguous.
  const remaining = db.data.checkpoints
    .filter((c) => c.videoId === checkpoint.videoId)
    .sort((a, b) => a.timestampSeconds - b.timestampSeconds);
  remaining.forEach((c, i) => {
    c.order = (i + 1) as 1 | 2 | 3 | 4;
  });

  db.data.submissions = db.data.submissions.filter((s) => s.checkpointId !== checkpointId);

  await db.write();
  return NextResponse.json({ ok: true });
}
