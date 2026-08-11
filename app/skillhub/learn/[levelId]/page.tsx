import { notFound, redirect } from "next/navigation";
import { requireUser } from "@/lib/skillhub/auth";
import { getDb } from "@/lib/skillhub/db";
import { getLevelStatuses, getOrderedLevels, serializeCheckpointForStudent } from "@/lib/skillhub/logic";
import { LearningWorkspace } from "@/components/skillhub/workspace/learning-workspace";

export default async function LearnPage({ params }: { params: Promise<{ levelId: string }> }) {
  const user = await requireUser("student");
  if (!user) redirect("/skillhub/login");

  const { levelId } = await params;
  const db = await getDb();
  const level = db.data.levels.find((l) => l.id === levelId);
  if (!level) notFound();

  const statuses = getLevelStatuses(db, user.id, level.courseId);
  if (statuses.get(level.id) === "locked") {
    redirect(`/skillhub/journey/${level.courseId}`);
  }

  const course = db.data.courses.find((c) => c.id === level.courseId);
  const video = db.data.videos.find((v) => v.id === level.videoId);
  const checkpoints = db.data.checkpoints
    .filter((c) => c.levelId === level.id)
    .sort((a, b) => a.order - b.order);
  const progress = db.data.progress.find((p) => p.userId === user.id && p.levelId === level.id);

  const ordered = getOrderedLevels(db, level.courseId);
  const currentIndex = ordered.findIndex((l) => l.id === level.id);
  const nextLevelId = currentIndex >= 0 && currentIndex < ordered.length - 1 ? ordered[currentIndex + 1].id : null;

  if (!video) notFound();

  return (
    <LearningWorkspace
      level={{
        id: level.id,
        number: level.number,
        title: level.title,
        xpReward: level.xpReward,
        theory: level.theory,
      }}
      courseId={level.courseId}
      courseName={course?.name ?? ""}
      video={{ id: video.id, url: video.url, durationSeconds: video.durationSeconds }}
      checkpoints={checkpoints.map(serializeCheckpointForStudent)}
      initialProgress={{
        videoWatched: progress?.videoWatched ?? false,
        checkpointsCompleted: progress?.checkpointsCompleted ?? [],
        completed: progress?.completed ?? false,
      }}
      nextLevelId={nextLevelId}
    />
  );
}
