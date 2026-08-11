import { NextRequest, NextResponse } from "next/server";
import { requireUser } from "@/lib/skillhub/auth";
import { getDb } from "@/lib/skillhub/db";
import type { Level, Video } from "@/lib/skillhub/types";

export async function POST(req: NextRequest, { params }: { params: Promise<{ courseId: string }> }) {
  const user = await requireUser("admin");
  if (!user) return NextResponse.json({ error: "Not authenticated." }, { status: 401 });

  const { courseId } = await params;
  const body = await req.json().catch(() => null);
  const stageId = typeof body?.stageId === "string" ? body.stageId : "";
  const title = typeof body?.title === "string" ? body.title.trim() : "";

  if (!title) return NextResponse.json({ error: "Level title is required." }, { status: 400 });

  const db = await getDb();
  const course = db.data.courses.find((c) => c.id === courseId);
  if (!course) return NextResponse.json({ error: "Course not found." }, { status: 404 });

  const stage = db.data.stages.find((s) => s.id === stageId && s.courseId === courseId);
  if (!stage) return NextResponse.json({ error: "Stage not found." }, { status: 404 });

  const nextNumber = db.data.levels.filter((l) => l.stageId === stageId).length + 1;
  const levelId = `level-${courseId}-${stageId}-${Date.now()}`;
  const videoId = `video-${levelId}`;

  const video: Video = {
    id: videoId,
    levelId,
    url: "simulated:lecture",
    thumbnail: "",
    durationSeconds: Number(body?.durationSeconds) || 600,
    transcript: "",
    notes: "",
    resources: [],
    checkpointIds: [],
  };

  const level: Level = {
    id: levelId,
    courseId,
    stageId,
    number: nextNumber,
    title,
    description: typeof body?.description === "string" ? body.description : "",
    objectives: Array.isArray(body?.objectives) ? body.objectives : [],
    xpReward: Number(body?.xpReward) || 100,
    passPercentage: Number(body?.passPercentage) || 70,
    estimatedDuration: typeof body?.estimatedDuration === "string" ? body.estimatedDuration : "15 min",
    videoId,
    theory: {
      objectives: Array.isArray(body?.objectives) ? body.objectives : [],
      explanation: "",
      codeExamples: [],
      bestPractices: [],
      commonMistakes: [],
      notesUrl: "#",
      referenceLinks: [],
    },
  };

  db.data.levels.push(level);
  db.data.videos.push(video);
  stage.levelIds.push(levelId);
  await db.write();

  return NextResponse.json({ level, video }, { status: 201 });
}
