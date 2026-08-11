import { redirect } from "next/navigation";
import { requireUser } from "@/lib/skillhub/auth";
import { getDb } from "@/lib/skillhub/db";
import { computeCourseProgress } from "@/lib/skillhub/logic";
import { StudentsTable } from "@/components/skillhub/admin/students-table";

export default async function AdminStudentsPage() {
  const user = await requireUser("admin");
  if (!user) redirect("/skillhub/login");

  const db = await getDb();
  const students = db.data.users
    .filter((u) => u.role === "student")
    .map((s) => {
      const enrollments = db.data.enrollments.filter((e) => e.userId === s.id);
      const courseNames = enrollments
        .map((e) => db.data.courses.find((c) => c.id === e.courseId)?.name)
        .filter((n): n is string => Boolean(n));
      const avgCompletion = enrollments.length
        ? Math.round(
            enrollments.reduce((sum, e) => sum + computeCourseProgress(db, s.id, e.courseId).percent, 0) /
              enrollments.length
          )
        : 0;
      const certificates = db.data.certificates.filter((c) => c.userId === s.id).length;

      return {
        id: s.id,
        name: s.name,
        email: s.email,
        xp: s.xp,
        streak: s.streak,
        courses: courseNames,
        avgCompletion,
        certificates,
        lastActiveDate: s.lastActiveDate,
      };
    });

  return (
    <div>
      <h1 className="text-3xl font-bold text-sh-heading">Students</h1>
      <p className="mt-1 text-sh-muted">Every student enrolled on Digipin Academy.</p>

      <div className="mt-8">
        <StudentsTable students={students} />
      </div>
    </div>
  );
}
