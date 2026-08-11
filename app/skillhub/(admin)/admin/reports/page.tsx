import { redirect } from "next/navigation";
import { requireUser } from "@/lib/skillhub/auth";
import { getDb } from "@/lib/skillhub/db";
import { computeChallengeReports, computeCourseReports, computeLeaderboard, computeOverallAccuracy } from "@/lib/skillhub/reports";
import { ReportsView } from "@/components/skillhub/admin/reports-view";

export default async function AdminReportsPage() {
  const user = await requireUser("admin");
  if (!user) redirect("/skillhub/login");

  const db = await getDb();

  return (
    <div>
      <h1 className="text-3xl font-bold text-sh-heading">Reports</h1>
      <p className="mt-1 text-sh-muted">Course, challenge, and student performance across Digipin Academy.</p>

      <div className="mt-8">
        <ReportsView
          courseReports={computeCourseReports(db)}
          challengeReports={computeChallengeReports(db)}
          leaderboard={computeLeaderboard(db)}
          overallAccuracy={computeOverallAccuracy(db)}
        />
      </div>
    </div>
  );
}
