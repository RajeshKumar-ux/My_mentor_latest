import { notFound, redirect } from "next/navigation";
import { requireUser } from "@/lib/skillhub/auth";
import { getDb } from "@/lib/skillhub/db";
import { computeCourseProgress, getLevelStatuses } from "@/lib/skillhub/logic";
import { JourneyPath, type JourneyStage } from "@/components/skillhub/journey/journey-path";
import { ShProgress } from "@/components/skillhub/ui/sh-progress";

export default async function JourneyPage({ params }: { params: Promise<{ courseId: string }> }) {
  const user = await requireUser("student");
  if (!user) redirect("/skillhub/login");

  const { courseId } = await params;
  const db = await getDb();
  const course = db.data.courses.find((c) => c.id === courseId);
  if (!course) notFound();

  const statuses = getLevelStatuses(db, user.id, courseId);
  const stages: JourneyStage[] = db.data.stages
    .filter((s) => s.courseId === courseId)
    .sort((a, b) => a.order - b.order)
    .map((stage) => {
      const levels = db.data.levels
        .filter((l) => l.stageId === stage.id)
        .sort((a, b) => a.number - b.number)
        .map((level) => ({
          id: level.id,
          number: level.number,
          title: level.title,
          description: level.description,
          xpReward: level.xpReward,
          estimatedDuration: level.estimatedDuration,
          status: statuses.get(level.id) ?? "locked",
        }));
      const completed = levels.filter((l) => l.status === "completed").length;
      return {
        id: stage.id,
        name: stage.name,
        order: stage.order,
        levels,
        progressPercent: levels.length === 0 ? 0 : Math.round((completed / levels.length) * 100),
      };
    });

  const progress = computeCourseProgress(db, user.id, courseId);

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-sh-primary-2">
            {course.language} · {course.difficulty}
          </p>
          <h1 className="mt-1 text-3xl font-bold text-sh-heading">{course.name}</h1>
          <p className="mt-1 max-w-xl text-sm text-sh-muted">{course.description}</p>
        </div>
        <div className="w-full sm:w-56">
          <div className="mb-1.5 flex justify-between text-xs font-medium text-sh-muted">
            <span>Overall Progress</span>
            <span>{progress.percent}%</span>
          </div>
          <ShProgress value={progress.percent} />
        </div>
      </div>

      <div className="mt-14">
        <JourneyPath stages={stages} />
      </div>
    </div>
  );
}
