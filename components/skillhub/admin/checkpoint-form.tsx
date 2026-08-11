"use client";

import { useState } from "react";
import { Plus, Save, Trash2, X } from "lucide-react";
import { ShButton } from "@/components/skillhub/ui/sh-button";
import { ShCard } from "@/components/skillhub/ui/sh-card";
import type { Checkpoint, CheckpointType, Difficulty, TestCase } from "@/lib/skillhub/types";

export type CheckpointFormValue = {
  title: string;
  type: CheckpointType;
  businessScenario: string;
  problemStatement: string;
  learningObjective: string;
  expectedSkills: string;
  difficulty: Difficulty;
  programmingLanguage: string;
  starterCode: string;
  constraints: string;
  testCases: TestCase[];
  hints: string;
  solution: string;
  explanation: string;
  marks: number;
  xp: number;
  retryLimit: number;
  timestampSeconds: number;
};

function toFormValue(cp: Checkpoint): CheckpointFormValue {
  return {
    title: cp.title,
    type: cp.type,
    businessScenario: cp.businessScenario,
    problemStatement: cp.problemStatement,
    learningObjective: cp.learningObjective,
    expectedSkills: cp.expectedSkills.join(", "),
    difficulty: cp.difficulty,
    programmingLanguage: cp.programmingLanguage,
    starterCode: cp.starterCode,
    constraints: cp.constraints.join("\n"),
    testCases: cp.testCases,
    hints: cp.hints.join("\n"),
    solution: cp.solution,
    explanation: cp.explanation,
    marks: cp.marks,
    xp: cp.xp,
    retryLimit: cp.retryLimit,
    timestampSeconds: cp.timestampSeconds,
  };
}

export function emptyCheckpointForm(timestampSeconds: number): CheckpointFormValue {
  return {
    title: "",
    type: "concept",
    businessScenario: "",
    problemStatement: "",
    learningObjective: "",
    expectedSkills: "",
    difficulty: "Beginner",
    programmingLanguage: "python",
    starterCode: "",
    constraints: "",
    testCases: [],
    hints: "",
    solution: "",
    explanation: "",
    marks: 10,
    xp: 20,
    retryLimit: 5,
    timestampSeconds,
  };
}

export { toFormValue };

export function CheckpointForm({
  initial,
  onSave,
  onDelete,
  onCancel,
  saving,
}: {
  initial: CheckpointFormValue;
  onSave: (value: CheckpointFormValue) => void;
  onDelete?: () => void;
  onCancel: () => void;
  saving: boolean;
}) {
  const [form, setForm] = useState(initial);

  function updateTestCase(index: number, patch: Partial<TestCase>) {
    setForm((f) => ({
      ...f,
      testCases: f.testCases.map((tc, i) => (i === index ? { ...tc, ...patch } : tc)),
    }));
  }

  function addTestCase(hidden: boolean) {
    setForm((f) => ({
      ...f,
      testCases: [
        ...f.testCases,
        { id: `new-${Date.now()}-${f.testCases.length}`, input: "", expectedOutput: "", hidden, matchType: "exact" },
      ],
    }));
  }

  function removeTestCase(index: number) {
    setForm((f) => ({ ...f, testCases: f.testCases.filter((_, i) => i !== index) }));
  }

  return (
    <ShCard strong className="mt-4">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-base font-bold text-sh-heading">Checkpoint Challenge</h3>
        <button onClick={onCancel} aria-label="Close" className="text-sh-muted">
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="flex flex-col gap-4">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-sh-muted">Challenge Title</label>
            <input
              value={form.title}
              onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
              className="w-full rounded-lg border border-sh-border bg-white/5 px-3 py-2 text-sm text-sh-heading outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-sh-muted">Type</label>
            <select
              value={form.type}
              onChange={(e) => setForm((f) => ({ ...f, type: e.target.value as CheckpointType }))}
              className="w-full rounded-lg border border-sh-border bg-white/5 px-3 py-2 text-sm text-sh-heading outline-none"
            >
              <option value="concept" className="bg-sh-card">Concept Practice</option>
              <option value="business" className="bg-sh-card">Business Scenario</option>
              <option value="feature" className="bg-sh-card">Feature Development</option>
              <option value="project" className="bg-sh-card">Mini Project</option>
            </select>
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-sh-muted">Business Scenario</label>
          <textarea
            value={form.businessScenario}
            onChange={(e) => setForm((f) => ({ ...f, businessScenario: e.target.value }))}
            rows={2}
            className="w-full rounded-lg border border-sh-border bg-white/5 px-3 py-2 text-sm text-sh-heading outline-none"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-sh-muted">Problem Statement</label>
          <textarea
            value={form.problemStatement}
            onChange={(e) => setForm((f) => ({ ...f, problemStatement: e.target.value }))}
            rows={3}
            className="w-full rounded-lg border border-sh-border bg-white/5 px-3 py-2 text-sm text-sh-heading outline-none"
          />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-sh-muted">Learning Objective</label>
            <input
              value={form.learningObjective}
              onChange={(e) => setForm((f) => ({ ...f, learningObjective: e.target.value }))}
              className="w-full rounded-lg border border-sh-border bg-white/5 px-3 py-2 text-sm text-sh-heading outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-sh-muted">Expected Skills (comma separated)</label>
            <input
              value={form.expectedSkills}
              onChange={(e) => setForm((f) => ({ ...f, expectedSkills: e.target.value }))}
              className="w-full rounded-lg border border-sh-border bg-white/5 px-3 py-2 text-sm text-sh-heading outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-sh-muted">Difficulty</label>
            <select
              value={form.difficulty}
              onChange={(e) => setForm((f) => ({ ...f, difficulty: e.target.value as Difficulty }))}
              className="w-full rounded-lg border border-sh-border bg-white/5 px-3 py-2 text-sm text-sh-heading outline-none"
            >
              <option className="bg-sh-card">Beginner</option>
              <option className="bg-sh-card">Intermediate</option>
              <option className="bg-sh-card">Advanced</option>
            </select>
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-sh-muted">Language</label>
            <select
              value={form.programmingLanguage}
              onChange={(e) => setForm((f) => ({ ...f, programmingLanguage: e.target.value }))}
              className="w-full rounded-lg border border-sh-border bg-white/5 px-3 py-2 text-sm text-sh-heading outline-none"
            >
              <option value="python" className="bg-sh-card">Python</option>
              <option value="javascript" className="bg-sh-card">JavaScript</option>
              <option value="java" className="bg-sh-card">Java</option>
              <option value="cpp" className="bg-sh-card">C++</option>
            </select>
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-sh-muted">Marks</label>
            <input
              type="number"
              value={form.marks}
              onChange={(e) => setForm((f) => ({ ...f, marks: Number(e.target.value) }))}
              className="w-full rounded-lg border border-sh-border bg-white/5 px-3 py-2 text-sm text-sh-heading outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-sh-muted">XP</label>
            <input
              type="number"
              value={form.xp}
              onChange={(e) => setForm((f) => ({ ...f, xp: Number(e.target.value) }))}
              className="w-full rounded-lg border border-sh-border bg-white/5 px-3 py-2 text-sm text-sh-heading outline-none"
            />
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-sh-muted">Starter Code</label>
          <textarea
            value={form.starterCode}
            onChange={(e) => setForm((f) => ({ ...f, starterCode: e.target.value }))}
            rows={4}
            className="w-full rounded-lg border border-sh-border bg-black/30 px-3 py-2 font-mono text-xs text-sh-body outline-none"
          />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-sh-muted">Constraints (one per line)</label>
            <textarea
              value={form.constraints}
              onChange={(e) => setForm((f) => ({ ...f, constraints: e.target.value }))}
              rows={3}
              className="w-full rounded-lg border border-sh-border bg-white/5 px-3 py-2 text-sm text-sh-heading outline-none"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-sh-muted">Hints (one per line)</label>
            <textarea
              value={form.hints}
              onChange={(e) => setForm((f) => ({ ...f, hints: e.target.value }))}
              rows={3}
              className="w-full rounded-lg border border-sh-border bg-white/5 px-3 py-2 text-sm text-sh-heading outline-none"
            />
          </div>
        </div>

        <div>
          <div className="mb-2 flex items-center justify-between">
            <label className="text-xs font-semibold text-sh-muted">Test Cases</label>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => addTestCase(false)}
                className="flex items-center gap-1 text-xs font-semibold text-sh-primary-2"
              >
                <Plus className="h-3.5 w-3.5" /> Visible
              </button>
              <button
                type="button"
                onClick={() => addTestCase(true)}
                className="flex items-center gap-1 text-xs font-semibold text-sh-primary-2"
              >
                <Plus className="h-3.5 w-3.5" /> Hidden
              </button>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            {form.testCases.map((tc, i) => (
              <div key={tc.id} className="rounded-lg border border-sh-border p-3">
                <div className="mb-2 flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-wide text-sh-muted">
                    {tc.hidden ? "Hidden" : "Visible"} · Test {i + 1}
                  </span>
                  <button type="button" onClick={() => removeTestCase(i)} aria-label="Remove test case">
                    <Trash2 className="h-3.5 w-3.5 text-sh-error" />
                  </button>
                </div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <textarea
                    placeholder="Input (stdin)"
                    value={tc.input}
                    onChange={(e) => updateTestCase(i, { input: e.target.value })}
                    rows={2}
                    className="rounded-lg border border-sh-border bg-black/20 px-2.5 py-1.5 font-mono text-xs text-sh-body outline-none"
                  />
                  <textarea
                    placeholder="Expected output"
                    value={tc.expectedOutput}
                    onChange={(e) => updateTestCase(i, { expectedOutput: e.target.value })}
                    rows={2}
                    className="rounded-lg border border-sh-border bg-black/20 px-2.5 py-1.5 font-mono text-xs text-sh-body outline-none"
                  />
                </div>
              </div>
            ))}
            {form.testCases.length === 0 && (
              <p className="text-xs text-sh-muted">No test cases yet — add at least one visible and one hidden.</p>
            )}
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-sh-muted">Solution</label>
          <textarea
            value={form.solution}
            onChange={(e) => setForm((f) => ({ ...f, solution: e.target.value }))}
            rows={4}
            className="w-full rounded-lg border border-sh-border bg-black/30 px-3 py-2 font-mono text-xs text-sh-body outline-none"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-semibold text-sh-muted">Explanation</label>
          <textarea
            value={form.explanation}
            onChange={(e) => setForm((f) => ({ ...f, explanation: e.target.value }))}
            rows={2}
            className="w-full rounded-lg border border-sh-border bg-white/5 px-3 py-2 text-sm text-sh-heading outline-none"
          />
        </div>

        <div className="flex items-center gap-3 border-t border-sh-border pt-4">
          <ShButton onClick={() => onSave(form)} disabled={saving}>
            <Save className="h-4 w-4" />
            {saving ? "Saving…" : "Save Checkpoint"}
          </ShButton>
          {onDelete && (
            <ShButton variant="danger" onClick={onDelete} disabled={saving}>
              <Trash2 className="h-4 w-4" />
              Delete
            </ShButton>
          )}
        </div>
      </div>
    </ShCard>
  );
}
