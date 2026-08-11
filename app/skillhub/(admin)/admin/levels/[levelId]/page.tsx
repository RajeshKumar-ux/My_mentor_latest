import { notFound, redirect } from "next/navigation";
import { requireUser } from "@/lib/skillhub/auth";
import { getDb } from "@/lib/skillhub/db";
import { LevelEditor } from "@/components/skillhub/admin/level-editor";

export default async function AdminLevelEditorPage({ params }: { params: Promise<{ levelId: string }> }) {
  const user = await requireUser("admin");
  if (!user) redirect("/skillhub/login");

  const { levelId } = await params;
  const db = await getDb();
  const level = db.data.levels.find((l) => l.id === levelId);
  if (!level) notFound();

  const video = db.data.videos.find((v) => v.id === level.videoId);
  const checkpoints = db.data.checkpoints
    .filter((c) => c.levelId === levelId)
    .sort((a, b) => a.order - b.order);
  const course = db.data.courses.find((c) => c.id === level.courseId);
  const stage = db.data.stages.find((s) => s.id === level.stageId);

  if (!video) notFound();

  return (
    <LevelEditor
      courseId={level.courseId}
      courseName={course?.name ?? ""}
      stageName={stage?.name ?? ""}
      level={level}
      video={video}
      initialCheckpoints={checkpoints}
    />
  );
}
