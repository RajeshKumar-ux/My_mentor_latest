"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Briefcase, Check, ChevronDown, Lightbulb, Lock, Target } from "lucide-react";
import { cn } from "@/lib/utils";

export type WorkspaceCheckpoint = {
  id: string;
  order: 1 | 2 | 3 | 4;
  timestampSeconds: number;
  type: "concept" | "business" | "feature" | "project";
  title: string;
  businessScenario: string;
  problemStatement: string;
  learningObjective: string;
  expectedSkills: string[];
  difficulty: string;
  programmingLanguage: string;
  starterCode: string;
  constraints: string[];
  hints: string[];
  marks: number;
  xp: number;
  retryLimit: number;
  visibleTestCases: { id: string; input: string; expectedOutput: string; description?: string }[];
  hiddenTestCaseCount: number;
};

const TYPE_LABEL: Record<WorkspaceCheckpoint["type"], string> = {
  concept: "Concept Practice",
  business: "Business Scenario",
  feature: "Feature Development",
  project: "Mini Project",
};

export function ChallengePanel({
  checkpoints,
  activeId,
  completedIds,
  onSelect,
}: {
  checkpoints: WorkspaceCheckpoint[];
  activeId: string | null;
  completedIds: string[];
  onSelect: (id: string) => void;
}) {
  const [hintsOpen, setHintsOpen] = useState(false);
  const active = checkpoints.find((c) => c.id === activeId) ?? null;

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center gap-2 border-b border-sh-border px-5 py-3">
        {checkpoints.map((cp) => {
          const isCompleted = completedIds.includes(cp.id);
          const isActive = cp.id === activeId;
          const isLocked = !isCompleted && !isActive;
          return (
            <button
              key={cp.id}
              onClick={() => (isCompleted || isActive) && onSelect(cp.id)}
              disabled={isLocked}
              aria-current={isActive ? "step" : undefined}
              className={cn(
                "flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold transition",
                isCompleted && "bg-sh-success/20 text-sh-success",
                isActive && "sh-gradient-primary text-white",
                isLocked && "bg-white/5 text-sh-muted"
              )}
              title={cp.title}
            >
              {isCompleted ? <Check className="h-4 w-4" /> : isLocked ? <Lock className="h-3.5 w-3.5" /> : cp.order}
            </button>
          );
        })}
        <span className="ml-auto text-xs text-sh-muted">Checkpoint Challenge</span>
      </div>

      <div className="flex-1 overflow-y-auto p-5">
        {!active ? (
          <p className="text-sm text-sh-muted">Watch the video to unlock this level&apos;s next checkpoint.</p>
        ) : (
          <motion.div key={active.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}>
            <div className="mb-3 flex items-center gap-2">
              <span className="rounded-full bg-sh-primary/15 px-2.5 py-1 text-[11px] font-bold text-sh-primary-2">
                {TYPE_LABEL[active.type]}
              </span>
              <span className="rounded-full bg-white/5 px-2.5 py-1 text-[11px] font-semibold text-sh-muted">
                {active.difficulty}
              </span>
              <span className="ml-auto text-[11px] font-semibold text-sh-gold">+{active.xp} XP</span>
            </div>

            <h3 className="text-lg font-bold text-sh-heading">{active.title}</h3>

            {active.businessScenario && (
              <div className="mt-3 flex gap-2 rounded-xl border border-sh-border bg-white/5 p-3">
                <Briefcase className="mt-0.5 h-4 w-4 shrink-0 text-sh-primary-2" />
                <p className="text-xs text-sh-body">{active.businessScenario}</p>
              </div>
            )}

            <div className="mt-4">
              <h4 className="mb-1.5 text-xs font-bold uppercase tracking-wider text-sh-muted">
                Problem Statement
              </h4>
              <p className="whitespace-pre-line text-sm leading-relaxed text-sh-body">{active.problemStatement}</p>
            </div>

            <div className="mt-4 flex items-start gap-2">
              <Target className="mt-0.5 h-4 w-4 shrink-0 text-sh-primary-2" />
              <p className="text-xs text-sh-muted">{active.learningObjective}</p>
            </div>

            {active.constraints.length > 0 && (
              <div className="mt-4">
                <h4 className="mb-1.5 text-xs font-bold uppercase tracking-wider text-sh-muted">Constraints</h4>
                <ul className="flex flex-col gap-1 text-xs text-sh-body">
                  {active.constraints.map((c) => (
                    <li key={c}>• {c}</li>
                  ))}
                </ul>
              </div>
            )}

            {active.visibleTestCases.length > 0 && (
              <div className="mt-4">
                <h4 className="mb-1.5 text-xs font-bold uppercase tracking-wider text-sh-muted">
                  Sample Test Cases
                </h4>
                <div className="flex flex-col gap-2">
                  {active.visibleTestCases.map((tc, i) => (
                    <div key={tc.id} className="rounded-lg border border-sh-border bg-black/20 p-2.5 font-mono text-xs">
                      <p className="text-sh-muted">Input {i + 1}:</p>
                      <p className="whitespace-pre-wrap text-sh-body">{tc.input || "(none)"}</p>
                      <p className="mt-1 text-sh-muted">Expected Output:</p>
                      <p className="whitespace-pre-wrap text-sh-body">{tc.expectedOutput}</p>
                    </div>
                  ))}
                  {active.hiddenTestCaseCount > 0 && (
                    <p className="text-[11px] text-sh-muted">
                      + {active.hiddenTestCaseCount} hidden test case{active.hiddenTestCaseCount > 1 ? "s" : ""} evaluated on submit
                    </p>
                  )}
                </div>
              </div>
            )}

            {active.hints.length > 0 && (
              <div className="mt-4">
                <button
                  onClick={() => setHintsOpen((v) => !v)}
                  className="flex items-center gap-1.5 text-xs font-semibold text-sh-primary-2"
                >
                  <Lightbulb className="h-3.5 w-3.5" />
                  {hintsOpen ? "Hide Hints" : `Show Hints (${active.hints.length})`}
                  <ChevronDown className={cn("h-3.5 w-3.5 transition-transform", hintsOpen && "rotate-180")} />
                </button>
                {hintsOpen && (
                  <ul className="mt-2 flex flex-col gap-1.5 text-xs text-sh-body">
                    {active.hints.map((h) => (
                      <li key={h} className="rounded-lg bg-white/5 p-2">
                        {h}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
}
