"use client";

import { Download, Trophy } from "lucide-react";
import { ShCard } from "@/components/skillhub/ui/sh-card";
import { ShButton } from "@/components/skillhub/ui/sh-button";
import { Avatar } from "@/components/ui/avatar";
import { downloadCsv } from "@/lib/skillhub/csv";

type CourseReport = { id: string; name: string; enrolledCount: number; avgCompletion: number; certificatesIssued: number; levelCount: number };
type ChallengeReport = { id: string; title: string; levelTitle: string; attempts: number; passRate: number | null };
type LeaderboardEntry = { rank: number; id: string; name: string; xp: number; streak: number };

export function ReportsView({
  courseReports,
  challengeReports,
  leaderboard,
  overallAccuracy,
}: {
  courseReports: CourseReport[];
  challengeReports: ChallengeReport[];
  leaderboard: LeaderboardEntry[];
  overallAccuracy: number;
}) {
  return (
    <div className="flex flex-col gap-8">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <ShCard className="lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-base font-bold text-sh-heading">Course Reports</h2>
            <ShButton
              size="sm"
              variant="secondary"
              onClick={() =>
                downloadCsv(
                  "digipin-course-reports.csv",
                  ["Course", "Enrolled", "Avg Completion %", "Certificates Issued", "Levels"],
                  courseReports.map((c) => [c.name, c.enrolledCount, c.avgCompletion, c.certificatesIssued, c.levelCount])
                )
              }
            >
              <Download className="h-4 w-4" /> CSV
            </ShButton>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[480px] text-sm">
              <thead>
                <tr className="border-b border-sh-border text-left text-xs uppercase tracking-wider text-sh-muted">
                  <th className="py-2 font-semibold">Course</th>
                  <th className="py-2 font-semibold">Enrolled</th>
                  <th className="py-2 font-semibold">Avg Completion</th>
                  <th className="py-2 font-semibold">Certificates</th>
                </tr>
              </thead>
              <tbody>
                {courseReports.map((c) => (
                  <tr key={c.id} className="border-b border-sh-border last:border-0">
                    <td className="py-2.5 text-sh-heading">{c.name}</td>
                    <td className="py-2.5 text-sh-body">{c.enrolledCount}</td>
                    <td className="py-2.5 text-sh-body">{c.avgCompletion}%</td>
                    <td className="py-2.5 text-sh-body">{c.certificatesIssued}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ShCard>

        <ShCard>
          <h2 className="mb-1 text-base font-bold text-sh-heading">Coding Accuracy</h2>
          <p className="mb-4 text-xs text-sh-muted">Pass rate across every submission platform-wide.</p>
          <p className="text-4xl font-bold text-sh-primary-2">{overallAccuracy}%</p>
        </ShCard>
      </div>

      <ShCard>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-base font-bold text-sh-heading">Challenge Reports</h2>
          <ShButton
            size="sm"
            variant="secondary"
            onClick={() =>
              downloadCsv(
                "digipin-challenge-reports.csv",
                ["Challenge", "Level", "Attempts", "Pass Rate %"],
                challengeReports.map((c) => [c.title, c.levelTitle, c.attempts, c.passRate ?? "—"])
              )
            }
          >
            <Download className="h-4 w-4" /> CSV
          </ShButton>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-sm">
            <thead>
              <tr className="border-b border-sh-border text-left text-xs uppercase tracking-wider text-sh-muted">
                <th className="py-2 font-semibold">Challenge</th>
                <th className="py-2 font-semibold">Level</th>
                <th className="py-2 font-semibold">Attempts</th>
                <th className="py-2 font-semibold">Pass Rate</th>
              </tr>
            </thead>
            <tbody>
              {challengeReports.map((c) => (
                <tr key={c.id} className="border-b border-sh-border last:border-0">
                  <td className="py-2.5 text-sh-heading">{c.title}</td>
                  <td className="py-2.5 text-sh-body">{c.levelTitle}</td>
                  <td className="py-2.5 text-sh-body">{c.attempts}</td>
                  <td className="py-2.5 text-sh-body">{c.passRate === null ? "—" : `${c.passRate}%`}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ShCard>

      <ShCard>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-base font-bold text-sh-heading">
            <Trophy className="h-4 w-4 text-sh-gold" /> Leaderboard
          </h2>
          <ShButton
            size="sm"
            variant="secondary"
            onClick={() =>
              downloadCsv(
                "digipin-leaderboard.csv",
                ["Rank", "Name", "XP", "Streak"],
                leaderboard.map((l) => [l.rank, l.name, l.xp, l.streak])
              )
            }
          >
            <Download className="h-4 w-4" /> CSV
          </ShButton>
        </div>
        <div className="flex flex-col gap-2">
          {leaderboard.map((entry) => (
            <div key={entry.id} className="flex items-center gap-4 rounded-lg border border-sh-border px-3 py-2.5">
              <span className="w-6 text-center text-sm font-bold text-sh-muted">#{entry.rank}</span>
              <Avatar name={entry.name} size={32} />
              <span className="flex-1 text-sm font-semibold text-sh-heading">{entry.name}</span>
              <span className="text-sm text-sh-primary-2">{entry.xp} XP</span>
              <span className="text-xs text-sh-muted">{entry.streak}d streak</span>
            </div>
          ))}
        </div>
      </ShCard>
    </div>
  );
}
