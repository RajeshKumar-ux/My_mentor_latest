import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { requireUser } from "@/lib/skillhub/auth";
import { getDb } from "@/lib/skillhub/db";
import { computeCourseProgress } from "@/lib/skillhub/logic";
import { ShCard } from "@/components/skillhub/ui/sh-card";
import { ShProgress } from "@/components/skillhub/ui/sh-progress";

export default async function CoursesPage() {
  const user = await requireUser("student");
  if (!user) redirect("/skillhub/login");

  const db = await getDb();
  const enrolledIds = new Set(db.data.enrollments.filter((e) => e.userId === user.id).map((e) => e.courseId));
  const courses = db.data.courses.filter((c) => c.status === "published");

  return (
    <div>
      <h1 className="text-3xl font-bold text-sh-heading">My Courses</h1>
      <p className="mt-1 text-sh-muted">Every course available on Digipin Academy.</p>

      <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {courses.map((course) => {
          const enrolled = enrolledIds.has(course.id);
          const progress = enrolled ? computeCourseProgress(db, user.id, course.id) : null;
          return (
            <ShCard key={course.id} className="flex flex-col">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sh-primary/15 text-2xl">
                  {course.thumbnailEmoji}
                </div>
                <div>
                  <h3 className="font-bold text-sh-heading">{course.name}</h3>
                  <p className="text-xs text-sh-muted">
                    {course.language} · {course.difficulty}
                  </p>
                </div>
              </div>
              <p className="mt-4 flex-1 text-sm text-sh-body">{course.description}</p>

              {progress && (
                <div className="mt-4">
                  <div className="mb-1.5 flex justify-between text-xs font-medium text-sh-muted">
                    <span>
                      {progress.completedLevels} / {progress.totalLevels} levels
                    </span>
                    <span>{progress.percent}%</span>
                  </div>
                  <ShProgress value={progress.percent} />
                </div>
              )}

              <Link
                href={`/skillhub/journey/${course.id}`}
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-sh-primary-2"
              >
                {enrolled ? "View Journey" : "Explore Course"}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </ShCard>
          );
        })}
      </div>
    </div>
  );
}
