"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Code2, Plus, Star, X } from "lucide-react";
import { ShCard } from "@/components/skillhub/ui/sh-card";
import { ShButton } from "@/components/skillhub/ui/sh-button";

type AdminLevel = {
  id: string;
  number: number;
  title: string;
  xpReward: number;
  estimatedDuration: string;
  checkpointCount: number;
};

type AdminStage = {
  id: string;
  name: string;
  order: number;
  levels: AdminLevel[];
};

export function StageLevelBuilder({
  courseId,
  initialStages,
}: {
  courseId: string;
  initialStages: AdminStage[];
}) {
  const [stages, setStages] = useState(initialStages);
  const [activeStageId, setActiveStageId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({ title: "", description: "", xpReward: 100, estimatedDuration: "15 min" });

  async function handleCreateLevel(e: React.FormEvent) {
    e.preventDefault();
    if (!activeStageId) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/skillhub/admin/courses/${courseId}/levels`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, stageId: activeStageId }),
      });
      const data = await res.json();
      if (res.ok) {
        setStages((prev) =>
          prev.map((s) =>
            s.id === activeStageId
              ? {
                  ...s,
                  levels: [
                    ...s.levels,
                    {
                      id: data.level.id,
                      number: data.level.number,
                      title: data.level.title,
                      xpReward: data.level.xpReward,
                      estimatedDuration: data.level.estimatedDuration,
                      checkpointCount: 0,
                    },
                  ],
                }
              : s
          )
        );
        setActiveStageId(null);
        setForm({ title: "", description: "", xpReward: 100, estimatedDuration: "15 min" });
      }
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="flex flex-col gap-10">
      {stages.map((stage) => (
        <section key={stage.id}>
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-bold text-sh-heading">
              Stage {stage.order} · {stage.name}
            </h2>
            <ShButton size="sm" variant="secondary" onClick={() => setActiveStageId(stage.id)}>
              <Plus className="h-4 w-4" />
              Add Level
            </ShButton>
          </div>

          {stage.levels.length === 0 ? (
            <ShCard className="text-center text-sm text-sh-muted">No levels yet in this stage.</ShCard>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {stage.levels.map((level) => (
                <Link key={level.id} href={`/skillhub/admin/levels/${level.id}`}>
                  <ShCard className="h-full">
                    <p className="text-xs font-semibold uppercase tracking-wider text-sh-muted">
                      Level {level.number}
                    </p>
                    <h3 className="mt-1 font-bold text-sh-heading">{level.title}</h3>
                    <div className="mt-3 flex items-center gap-4 text-xs text-sh-muted">
                      <span className="flex items-center gap-1">
                        <Star className="h-3.5 w-3.5 text-sh-gold" /> {level.xpReward} XP
                      </span>
                      <span className="flex items-center gap-1">
                        <Code2 className="h-3.5 w-3.5" /> {level.checkpointCount}/4 checkpoints
                      </span>
                    </div>
                  </ShCard>
                </Link>
              ))}
            </div>
          )}
        </section>
      ))}

      <AnimatePresence>
        {activeStageId && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveStageId(null)}
          >
            <motion.form
              onSubmit={handleCreateLevel}
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="sh-glass-strong w-full max-w-md rounded-2xl p-6"
            >
              <div className="mb-5 flex items-center justify-between">
                <h2 className="text-lg font-bold text-sh-heading">New Level</h2>
                <button type="button" onClick={() => setActiveStageId(null)} aria-label="Close" className="text-sh-muted">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="flex flex-col gap-3">
                <input
                  required
                  placeholder="Level title"
                  value={form.title}
                  onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                  className="rounded-lg border border-sh-border bg-white/5 px-3 py-2 text-sm text-sh-heading outline-none placeholder:text-sh-muted"
                />
                <textarea
                  placeholder="Description"
                  value={form.description}
                  onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                  rows={3}
                  className="rounded-lg border border-sh-border bg-white/5 px-3 py-2 text-sm text-sh-heading outline-none placeholder:text-sh-muted"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="number"
                    placeholder="XP Reward"
                    value={form.xpReward}
                    onChange={(e) => setForm((f) => ({ ...f, xpReward: Number(e.target.value) }))}
                    className="rounded-lg border border-sh-border bg-white/5 px-3 py-2 text-sm text-sh-heading outline-none placeholder:text-sh-muted"
                  />
                  <input
                    placeholder="Duration (e.g. 15 min)"
                    value={form.estimatedDuration}
                    onChange={(e) => setForm((f) => ({ ...f, estimatedDuration: e.target.value }))}
                    className="rounded-lg border border-sh-border bg-white/5 px-3 py-2 text-sm text-sh-heading outline-none placeholder:text-sh-muted"
                  />
                </div>
                <p className="text-xs text-sh-muted">
                  You&apos;ll add the video and its 4 checkpoint challenges next.
                </p>
                <ShButton type="submit" disabled={saving} className="mt-1 w-full justify-center">
                  {saving ? "Creating…" : "Create Level"}
                </ShButton>
              </div>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
