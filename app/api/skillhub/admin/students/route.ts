import { NextResponse } from "next/server";
import { requireUser } from "@/lib/skillhub/auth";
import { getDb } from "@/lib/skillhub/db";
import { computeCourseProgress } from "@/lib/skillhub/logic";

export async function GET() {
  const user = await requireUser("admin");
  if (!user) return NextResponse.json({ error: "Not authenticated." }, { status: 401 });

  const db = await getDb();
  const students = db.data.users
    .filter((u) => u.role === "student")
    .map((s) => {
      const enrollments = db.data.enrollments.filter((e) => e.userId === s.id);
      const courseNames = enrollments
        .map((e) => db.data.courses.find((c) => c.id === e.courseId)?.name)
        .filter(Boolean);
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

  return NextResponse.json({ students });
}
