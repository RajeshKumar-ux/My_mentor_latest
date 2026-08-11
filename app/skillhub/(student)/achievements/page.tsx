import { redirect } from "next/navigation";
import { requireUser } from "@/lib/skillhub/auth";
import { getDb } from "@/lib/skillhub/db";
import { computeCourseProgress } from "@/lib/skillhub/logic";
import { ShCard } from "@/components/skillhub/ui/sh-card";

export default async function AchievementsPage() {
  const user = await requireUser("student");
  if (!user) redirect("/skillhub/login");

  const db = await getDb();
  const totalCompletedLevels = db.data.progress.filter((p) => p.userId === user.id && p.completed).length;
  const enrolledCourseIds = db.data.enrollments.filter((e) => e.userId === user.id).map((e) => e.courseId);
  const anyStageClear = enrolledCourseIds.some((id) => computeCourseProgress(db, user.id, id).percent >= 33);
  const courseCompleted = enrolledCourseIds.some((id) => computeCourseProgress(db, user.id, id).percent === 100);

  const achievements = [
    { id: "first-level", label: "First Level Complete", desc: "Complete your very first level.", unlocked: totalCompletedLevels >= 1, icon: "🎯" },
    { id: "streak-3", label: "3-Day Streak", desc: "Learn 3 days in a row.", unlocked: user.streak >= 3, icon: "🔥" },
    { id: "streak-7", label: "7-Day Streak", desc: "Learn 7 days in a row.", unlocked: user.streak >= 7, icon: "🔥" },
    { id: "xp-500", label: "500 XP Club", desc: "Earn 500 total XP.", unlocked: user.xp >= 500, icon: "⭐" },
    { id: "xp-1000", label: "1000 XP Club", desc: "Earn 1000 total XP.", unlocked: user.xp >= 1000, icon: "🌟" },
    { id: "stage-clear", label: "Stage Cleared", desc: "Clear an entire stage in a course.", unlocked: anyStageClear, icon: "🏆" },
    { id: "levels-5", label: "5 Levels Down", desc: "Complete 5 levels across any course.", unlocked: totalCompletedLevels >= 5, icon: "🧗" },
    { id: "course-complete", label: "Course Complete", desc: "Finish every level in a course.", unlocked: courseCompleted, icon: "🎓" },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold text-sh-heading">Achievements</h1>
      <p className="mt-1 text-sh-muted">Badges you unlock as you progress through Digipin Academy.</p>

      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {achievements.map((a) => (
          <ShCard
            key={a.id}
            className={`flex flex-col items-center gap-2 text-center ${a.unlocked ? "sh-glow-gold" : "opacity-40"}`}
          >
            <span className="text-4xl">{a.icon}</span>
            <p className="text-sm font-bold text-sh-heading">{a.label}</p>
            <p className="text-xs text-sh-muted">{a.desc}</p>
          </ShCard>
        ))}
      </div>
    </div>
  );
}
