import { redirect } from "next/navigation";
import {
  Activity,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  Code2,
  Layers,
  Users,
  Video,
} from "lucide-react";
import { requireUser } from "@/lib/skillhub/auth";
import { getDb } from "@/lib/skillhub/db";
import { computeAdminOverview } from "@/lib/skillhub/admin-stats";
import { ShCard } from "@/components/skillhub/ui/sh-card";
import { Avatar } from "@/components/ui/avatar";

export default async function AdminOverviewPage() {
  const user = await requireUser("admin");
  if (!user) redirect("/skillhub/login");

  const db = await getDb();
  const stats = computeAdminOverview(db);

  const cards = [
    { label: "Total Students", value: stats.totalStudents, icon: Users },
    { label: "Active Students (7d)", value: stats.activeStudents, icon: Activity },
    { label: "Total Courses", value: stats.totalCourses, icon: BookOpen },
    { label: "Total Levels", value: stats.totalLevels, icon: Layers },
    { label: "Videos Uploaded", value: stats.videosUploaded, icon: Video },
    { label: "Coding Challenges", value: stats.codingChallenges, icon: Code2 },
    { label: "Completed Levels", value: stats.completedLevels, icon: CheckCircle2 },
    { label: "Learning Hours", value: stats.learningHours, icon: Clock },
    { label: "Daily Active Users", value: stats.dau, icon: Users },
    { label: "Monthly Active Users", value: stats.mau, icon: Award },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold text-sh-heading">Admin Overview</h1>
      <p className="mt-1 text-sh-muted">Platform-wide analytics for Digipin Academy.</p>

      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {cards.map((c) => (
          <ShCard key={c.label} className="flex flex-col gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-sh-primary/15">
              <c.icon className="h-5 w-5 text-sh-primary-2" />
            </div>
            <div>
              <p className="text-2xl font-bold text-sh-heading">{c.value}</p>
              <p className="text-xs text-sh-muted">{c.label}</p>
            </div>
          </ShCard>
        ))}
      </div>

      <div className="mt-10">
        <h2 className="mb-4 text-lg font-bold text-sh-heading">Recently Active Students</h2>
        <ShCard className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-sm">
            <thead>
              <tr className="border-b border-sh-border text-left text-xs uppercase tracking-wider text-sh-muted">
                <th className="pb-3 font-semibold">Student</th>
                <th className="pb-3 font-semibold">XP</th>
                <th className="pb-3 font-semibold">Streak</th>
                <th className="pb-3 font-semibold">Last Active</th>
              </tr>
            </thead>
            <tbody>
              {stats.recentlyActive.map((s) => (
                <tr key={s.id} className="border-b border-sh-border last:border-0">
                  <td className="py-3">
                    <div className="flex items-center gap-3">
                      <Avatar name={s.name} size={32} />
                      <div>
                        <p className="font-semibold text-sh-heading">{s.name}</p>
                        <p className="text-xs text-sh-muted">{s.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 text-sh-body">{s.xp}</td>
                  <td className="py-3 text-sh-body">{s.streak} days</td>
                  <td className="py-3 text-sh-body">
                    {s.lastActiveDate ? new Date(s.lastActiveDate).toLocaleString() : "—"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </ShCard>
      </div>
    </div>
  );
}
