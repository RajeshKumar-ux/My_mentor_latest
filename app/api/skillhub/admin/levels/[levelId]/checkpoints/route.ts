import { NextRequest, NextResponse } from "next/server";
import { requireUser } from "@/lib/skillhub/auth";
import { getDb } from "@/lib/skillhub/db";
import type { Checkpoint, TestCase } from "@/lib/skillhub/types";

function parseTestCases(input: unknown): TestCase[] {
  if (!Array.isArray(input)) return [];
  return input.map((t, i) => ({
    id: `tc-${Date.now()}-${i}`,
    input: typeof t?.input === "string" ? t.input : "",
    expectedOutput: typeof t?.expectedOutput === "string" ? t.expectedOutput : "",
    description: typeof t?.description === "string" ? t.description : undefined,
    matchType: ["exact", "contains", "regex"].includes(t?.matchType) ? t.matchType : "exact",
    hidden: Boolean(t?.hidden),
  }));
}

export async function POST(req: NextRequest, { params }: { params: Promise<{ levelId: string }> }) {
  const user = await requireUser("admin");
  if (!user) return NextResponse.json({ error: "Not authenticated." }, { status: 401 });

  const { levelId } = await params;
  const body = await req.json().catch(() => null);
  const title = typeof body?.title === "string" ? body.title.trim() : "";
  if (!title) return NextResponse.json({ error: "Checkpoint title is required." }, { status: 400 });

  const db = await getDb();
  const level = db.data.levels.find((l) => l.id === levelId);
  if (!level) return NextResponse.json({ error: "Level not found." }, { status: 404 });

  const video = db.data.videos.find((v) => v.id === level.videoId);
  if (!video) return NextResponse.json({ error: "Video not found." }, { status: 404 });

  if (video.checkpointIds.length >= 4) {
    return NextResponse.json({ error: "A video can have at most 4 checkpoints." }, { status: 400 });
  }

  const timestampSeconds = Number(body?.timestampSeconds);
  if (!Number.isFinite(timestampSeconds) || timestampSeconds < 0 || timestampSeconds > video.durationSeconds) {
    return NextResponse.json({ error: "Invalid timestamp for this video." }, { status: 400 });
  }

  const order = (video.checkpointIds.length + 1) as 1 | 2 | 3 | 4;
  const checkpointId = `cp-${levelId}-${Date.now()}`;

  const checkpoint: Checkpoint = {
    id: checkpointId,
    videoId: video.id,
    levelId,
    order,
    timestampSeconds,
    type: ["concept", "business", "feature", "project"].includes(body?.type) ? body.type : "concept",
    title,
    businessScenario: typeof body?.businessScenario === "string" ? body.businessScenario : "",
    problemStatement: typeof body?.problemStatement === "string" ? body.problemStatement : "",
    learningObjective: typeof body?.learningObjective === "string" ? body.learningObjective : "",
    expectedSkills: Array.isArray(body?.expectedSkills) ? body.expectedSkills : [],
    difficulty: ["Beginner", "Intermediate", "Advanced"].includes(body?.difficulty) ? body.difficulty : "Beginner",
    programmingLanguage: typeof body?.programmingLanguage === "string" ? body.programmingLanguage : "python",
    starterCode: typeof body?.starterCode === "string" ? body.starterCode : "",
    constraints: Array.isArray(body?.constraints) ? body.constraints : [],
    testCases: parseTestCases(body?.testCases),
    hints: Array.isArray(body?.hints) ? body.hints : [],
    solution: typeof body?.solution === "string" ? body.solution : "",
    explanation: typeof body?.explanation === "string" ? body.explanation : "",
    marks: Number(body?.marks) || 10,
    xp: Number(body?.xp) || 20,
    retryLimit: Number(body?.retryLimit) || 5,
  };

  db.data.checkpoints.push(checkpoint);
  video.checkpointIds.push(checkpointId);
  await db.write();

  return NextResponse.json({ checkpoint }, { status: 201 });
}
