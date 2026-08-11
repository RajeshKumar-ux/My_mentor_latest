import { NextRequest, NextResponse } from "next/server";
import { requireUser } from "@/lib/skillhub/auth";
import { getDb } from "@/lib/skillhub/db";
import type { Course, Stage } from "@/lib/skillhub/types";

export async function GET() {
  const user = await requireUser("admin");
  if (!user) return NextResponse.json({ error: "Not authenticated." }, { status: 401 });

  const db = await getDb();
  const courses = db.data.courses.map((c) => {
    const stages = db.data.stages.filter((s) => s.courseId === c.id);
    const levelCount = db.data.levels.filter((l) => l.courseId === c.id).length;
    const enrolledCount = db.data.enrollments.filter((e) => e.courseId === c.id).length;
    return { ...c, stageCount: stages.length, levelCount, enrolledCount };
  });

  return NextResponse.json({ courses });
}

export async function POST(req: NextRequest) {
  const user = await requireUser("admin");
  if (!user) return NextResponse.json({ error: "Not authenticated." }, { status: 401 });

  const body = await req.json().catch(() => null);
  const name = typeof body?.name === "string" ? body.name.trim() : "";
  if (!name) return NextResponse.json({ error: "Course name is required." }, { status: 400 });

  const db = await getDb();
  const id = `course-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

  const course: Course = {
    id,
    name,
    description: typeof body?.description === "string" ? body.description : "",
    thumbnailEmoji: typeof body?.thumbnailEmoji === "string" && body.thumbnailEmoji ? body.thumbnailEmoji : "💻",
    language: typeof body?.language === "string" && body.language ? body.language : "Python",
    difficulty: ["Beginner", "Intermediate", "Advanced"].includes(body?.difficulty) ? body.difficulty : "Beginner",
    estimatedDuration: typeof body?.estimatedDuration === "string" ? body.estimatedDuration : "10 hours",
    status: body?.status === "published" ? "published" : "draft",
    certificateTemplate: typeof body?.certificateTemplate === "string" ? body.certificateTemplate : "classic-blue",
    stageIds: [],
    createdAt: new Date().toISOString(),
  };

  const stageNames: Stage["name"][] = ["Beginner", "Intermediate", "Expert"];
  const stages: Stage[] = stageNames.map((stageName, i) => ({
    id: `stage-${id}-${stageName.toLowerCase()}`,
    courseId: id,
    name: stageName,
    order: i + 1,
    levelIds: [],
  }));

  course.stageIds = stages.map((s) => s.id);

  db.data.courses.push(course);
  db.data.stages.push(...stages);
  await db.write();

  return NextResponse.json({ course }, { status: 201 });
}
