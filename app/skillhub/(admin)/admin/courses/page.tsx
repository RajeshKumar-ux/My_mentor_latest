import { redirect } from "next/navigation";
import { requireUser } from "@/lib/skillhub/auth";
import { getDb } from "@/lib/skillhub/db";
import { AdminCoursesList } from "@/components/skillhub/admin/courses-list";

export default async function AdminCoursesPage() {
  const user = await requireUser("admin");
  if (!user) redirect("/skillhub/login");

  const db = await getDb();
  const courses = db.data.courses.map((c) => {
    const stageCount = db.data.stages.filter((s) => s.courseId === c.id).length;
    const levelCount = db.data.levels.filter((l) => l.courseId === c.id).length;
    const enrolledCount = db.data.enrollments.filter((e) => e.courseId === c.id).length;
    return {
      id: c.id,
      name: c.name,
      description: c.description,
      thumbnailEmoji: c.thumbnailEmoji,
      language: c.language,
      difficulty: c.difficulty,
      status: c.status,
      stageCount,
      levelCount,
      enrolledCount,
    };
  });

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-sh-heading">Courses</h1>
          <p className="mt-1 text-sh-muted">Create and manage every course on Digipin Academy.</p>
        </div>
      </div>

      <AdminCoursesList initialCourses={courses} />
    </div>
  );
}
