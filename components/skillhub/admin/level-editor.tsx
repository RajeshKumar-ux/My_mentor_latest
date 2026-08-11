"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Save } from "lucide-react";
import { ShCard } from "@/components/skillhub/ui/sh-card";
import { ShButton } from "@/components/skillhub/ui/sh-button";
import { VideoTimelineBuilder } from "@/components/skillhub/admin/video-timeline-builder";
import { cn } from "@/lib/utils";
import type { Checkpoint, Level, Video } from "@/lib/skillhub/types";

export function LevelEditor({
  courseId,
  courseName,
  stageName,
  level,
  video,
  initialCheckpoints,
}: {
  courseId: string;
  courseName: string;
  stageName: string;
  level: Level;
  video: Video;
  initialCheckpoints: Checkpoint[];
}) {
  const [tab, setTab] = useState<"details" | "video">("video");
  const [levelForm, setLevelForm] = useState({
    title: level.title,
    description: level.description,
    xpReward: level.xpReward,
    passPercentage: level.passPercentage,
    estimatedDuration: level.estimatedDuration,
    objectives: level.objectives.join("\n"),
    explanation: level.theory.explanation,
    bestPractices: level.theory.bestPractices.join("\n"),
    commonMistakes: level.theory.commonMistakes.join("\n"),
  });
  const [savingDetails, setSavingDetails] = useState(false);
  const [savedMsg, setSavedMsg] = useState<string | null>(null);

  async function handleSaveDetails(e: React.FormEvent) {
    e.preventDefault();
    setSavingDetails(true);
    try {
      const res = await fetch(`/api/skillhub/admin/levels/${level.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: levelForm.title,
          description: levelForm.description,
          xpReward: levelForm.xpReward,
          passPercentage: levelForm.passPercentage,
          estimatedDuration: levelForm.estimatedDuration,
          objectives: levelForm.objectives.split("\n").map((s) => s.trim()).filter(Boolean),
          theory: {
            objectives: levelForm.objectives.split("\n").map((s) => s.trim()).filter(Boolean),
            explanation: levelForm.explanation,
            bestPractices: levelForm.bestPractices.split("\n").map((s) => s.trim()).filter(Boolean),
            commonMistakes: levelForm.commonMistakes.split("\n").map((s) => s.trim()).filter(Boolean),
          },
        }),
      });
      if (res.ok) {
        setSavedMsg("Saved");
        setTimeout(() => setSavedMsg(null), 2000);
      }
    } finally {
      setSavingDetails(false);
    }
  }

  return (
    <div>
      <div className="flex items-center gap-3">
        <Link href={`/skillhub/admin/courses/${courseId}`} className="text-sh-muted hover:text-sh-heading">
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div>
          <p className="text-xs text-sh-muted">
            {courseName} · {stageName} · Level {level.number}
          </p>
          <h1 className="text-2xl font-bold text-sh-heading">{level.title}</h1>
        </div>
      </div>

      <div className="mt-6 flex gap-2 border-b border-sh-border">
        <button
          onClick={() => setTab("video")}
          className={cn(
            "px-4 py-2.5 text-sm font-semibold",
            tab === "video" ? "border-b-2 border-sh-primary-2 text-sh-heading" : "text-sh-muted"
          )}
        >
          Video &amp; Checkpoints
        </button>
        <button
          onClick={() => setTab("details")}
          className={cn(
            "px-4 py-2.5 text-sm font-semibold",
            tab === "details" ? "border-b-2 border-sh-primary-2 text-sh-heading" : "text-sh-muted"
          )}
        >
          Level Details &amp; Theory
        </button>
      </div>

      <div className="mt-6">
        {tab === "video" && (
          <VideoTimelineBuilder levelId={level.id} initialVideo={video} initialCheckpoints={initialCheckpoints} />
        )}

        {tab === "details" && (
          <ShCard>
            <form onSubmit={handleSaveDetails} className="flex flex-col gap-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-sh-muted">Title</label>
                  <input
                    value={levelForm.title}
                    onChange={(e) => setLevelForm((f) => ({ ...f, title: e.target.value }))}
                    className="w-full rounded-lg border border-sh-border bg-white/5 px-3 py-2 text-sm text-sh-heading outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-sh-muted">Estimated Duration</label>
                  <input
                    value={levelForm.estimatedDuration}
                    onChange={(e) => setLevelForm((f) => ({ ...f, estimatedDuration: e.target.value }))}
                    className="w-full rounded-lg border border-sh-border bg-white/5 px-3 py-2 text-sm text-sh-heading outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-sh-muted">Description</label>
                <textarea
                  value={levelForm.description}
                  onChange={(e) => setLevelForm((f) => ({ ...f, description: e.target.value }))}
                  rows={2}
                  className="w-full rounded-lg border border-sh-border bg-white/5 px-3 py-2 text-sm text-sh-heading outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-sh-muted">XP Reward</label>
                  <input
                    type="number"
                    value={levelForm.xpReward}
                    onChange={(e) => setLevelForm((f) => ({ ...f, xpReward: Number(e.target.value) }))}
                    className="w-full rounded-lg border border-sh-border bg-white/5 px-3 py-2 text-sm text-sh-heading outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-sh-muted">Pass Percentage</label>
                  <input
                    type="number"
                    value={levelForm.passPercentage}
                    onChange={(e) => setLevelForm((f) => ({ ...f, passPercentage: Number(e.target.value) }))}
                    className="w-full rounded-lg border border-sh-border bg-white/5 px-3 py-2 text-sm text-sh-heading outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-sh-muted">
                  Learning Objectives (one per line)
                </label>
                <textarea
                  value={levelForm.objectives}
                  onChange={(e) => setLevelForm((f) => ({ ...f, objectives: e.target.value }))}
                  rows={3}
                  className="w-full rounded-lg border border-sh-border bg-white/5 px-3 py-2 text-sm text-sh-heading outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-sh-muted">Lesson Explanation</label>
                <textarea
                  value={levelForm.explanation}
                  onChange={(e) => setLevelForm((f) => ({ ...f, explanation: e.target.value }))}
                  rows={4}
                  className="w-full rounded-lg border border-sh-border bg-white/5 px-3 py-2 text-sm text-sh-heading outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-sh-muted">
                    Best Practices (one per line)
                  </label>
                  <textarea
                    value={levelForm.bestPractices}
                    onChange={(e) => setLevelForm((f) => ({ ...f, bestPractices: e.target.value }))}
                    rows={3}
                    className="w-full rounded-lg border border-sh-border bg-white/5 px-3 py-2 text-sm text-sh-heading outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-xs font-semibold text-sh-muted">
                    Common Mistakes (one per line)
                  </label>
                  <textarea
                    value={levelForm.commonMistakes}
                    onChange={(e) => setLevelForm((f) => ({ ...f, commonMistakes: e.target.value }))}
                    rows={3}
                    className="w-full rounded-lg border border-sh-border bg-white/5 px-3 py-2 text-sm text-sh-heading outline-none"
                  />
                </div>
              </div>

              <div className="flex items-center gap-3">
                <ShButton type="submit" disabled={savingDetails}>
                  <Save className="h-4 w-4" />
                  {savingDetails ? "Saving…" : "Save Changes"}
                </ShButton>
                {savedMsg && <span className="text-sm text-sh-success">{savedMsg}</span>}
              </div>
            </form>
          </ShCard>
        )}
      </div>
    </div>
  );
}
