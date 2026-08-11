"use client";

import { useMemo, useState } from "react";
import { Award, Download, Search } from "lucide-react";
import { ShCard } from "@/components/skillhub/ui/sh-card";
import { ShButton } from "@/components/skillhub/ui/sh-button";
import { ShProgress } from "@/components/skillhub/ui/sh-progress";
import { Avatar } from "@/components/ui/avatar";
import { downloadCsv } from "@/lib/skillhub/csv";

type Student = {
  id: string;
  name: string;
  email: string;
  xp: number;
  streak: number;
  courses: string[];
  avgCompletion: number;
  certificates: number;
  lastActiveDate: string | null;
};

export function StudentsTable({ students }: { students: Student[] }) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return students;
    return students.filter(
      (s) => s.name.toLowerCase().includes(q) || s.email.toLowerCase().includes(q)
    );
  }, [students, query]);

  function handleExport() {
    downloadCsv(
      "digipin-students.csv",
      ["Name", "Email", "XP", "Streak", "Courses", "Avg Completion %", "Certificates", "Last Active"],
      filtered.map((s) => [
        s.name,
        s.email,
        s.xp,
        s.streak,
        s.courses.join("; "),
        s.avgCompletion,
        s.certificates,
        s.lastActiveDate ?? "",
      ])
    );
  }

  return (
    <ShCard className="overflow-hidden p-0">
      <div className="flex flex-col gap-3 border-b border-sh-border p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2 rounded-lg border border-sh-border bg-white/5 px-3 py-2">
          <Search className="h-4 w-4 text-sh-muted" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search students…"
            className="bg-transparent text-sm text-sh-heading outline-none placeholder:text-sh-muted"
          />
        </div>
        <ShButton size="sm" variant="secondary" onClick={handleExport}>
          <Download className="h-4 w-4" />
          Export CSV
        </ShButton>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] text-sm">
          <thead>
            <tr className="border-b border-sh-border text-left text-xs uppercase tracking-wider text-sh-muted">
              <th className="px-4 py-3 font-semibold">Student</th>
              <th className="px-4 py-3 font-semibold">Courses</th>
              <th className="px-4 py-3 font-semibold">XP</th>
              <th className="px-4 py-3 font-semibold">Streak</th>
              <th className="px-4 py-3 font-semibold">Progress</th>
              <th className="px-4 py-3 font-semibold">Certificates</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((s) => (
              <tr key={s.id} className="border-b border-sh-border last:border-0">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <Avatar name={s.name} size={32} />
                    <div>
                      <p className="font-semibold text-sh-heading">{s.name}</p>
                      <p className="text-xs text-sh-muted">{s.email}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 text-sh-body">{s.courses.join(", ") || "—"}</td>
                <td className="px-4 py-3 text-sh-body">{s.xp}</td>
                <td className="px-4 py-3 text-sh-body">{s.streak}d</td>
                <td className="px-4 py-3">
                  <div className="w-32">
                    <ShProgress value={s.avgCompletion} height={6} />
                    <span className="mt-1 block text-xs text-sh-muted">{s.avgCompletion}%</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-sh-body">
                  {s.certificates > 0 ? (
                    <span className="flex items-center gap-1 text-sh-gold">
                      <Award className="h-3.5 w-3.5" /> {s.certificates}
                    </span>
                  ) : (
                    "—"
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </ShCard>
  );
}
