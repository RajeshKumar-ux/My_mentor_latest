import { notFound, redirect } from "next/navigation";
import { requireUser } from "@/lib/skillhub/auth";
import { getDb } from "@/lib/skillhub/db";
import { StageLevelBuilder } from "@/components/skillhub/admin/stage-level-builder";

export default async function AdminCourseDetailPage({ params }: { params: Promise<{ courseId: string }> }) {
  const user = await requireUser("admin");
  if (!user) redirect("/skillhub/login");

  const { courseId } = await params;
  const db = await getDb();
  const course = db.data.courses.find((c) => c.id === courseId);
  if (!course) notFound();

  const stages = db.data.stages
    .filter((s) => s.courseId === courseId)
    .sort((a, b) => a.order - b.order)
    .map((stage) => ({
      id: stage.id,
      name: stage.name,
      order: stage.order,
      levels: db.data.levels
        .filter((l) => l.stageId === stage.id)
        .sort((a, b) => a.number - b.number)
        .map((l) => ({
          id: l.id,
          number: l.number,
          title: l.title,
          xpReward: l.xpReward,
          estimatedDuration: l.estimatedDuration,
          checkpointCount: db.data.checkpoints.filter((c) => c.levelId === l.id).length,
        })),
    }));

  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-widest text-sh-primary-2">
        {course.language} · {course.difficulty}
      </p>
      <h1 className="mt-1 text-3xl font-bold text-sh-heading">{course.name}</h1>
      <p className="mt-1 max-w-2xl text-sm text-sh-muted">{course.description}</p>

      <div className="mt-10">
        <StageLevelBuilder courseId={courseId} initialStages={stages} />
      </div>
    </div>
  );
}
