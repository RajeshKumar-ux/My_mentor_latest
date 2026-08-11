"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { loader } from "@monaco-editor/react";
import { CheckCircle2, Loader2, Play, Send, XCircle } from "lucide-react";
import { ShButton } from "@/components/skillhub/ui/sh-button";
import { cn } from "@/lib/utils";

// Self-hosted (see scripts/copy-monaco-assets.mjs) instead of the default
// cdn.jsdelivr.net loader, which is unreachable in some network-restricted
// environments.
loader.config({ paths: { vs: "/monaco-editor/vs" } });

const Editor = dynamic(() => import("@monaco-editor/react"), { ssr: false });

export type RunResult = {
  stdout: string;
  stderr: string;
  timedOut: boolean;
  exitCode: number | null;
  executionTimeMs: number;
};

export type SubmitResultView = {
  passed: boolean;
  results: {
    testCaseId: string;
    passed: boolean;
    actualOutput: string;
    expectedOutput: string;
    error: string | null;
    hidden: boolean;
  }[];
  executionTimeMs: number;
  attemptsRemaining: number;
};

const LANGUAGES = [
  { id: "python", label: "Python", monaco: "python" },
  { id: "javascript", label: "JavaScript", monaco: "javascript" },
  { id: "java", label: "Java", monaco: "java" },
  { id: "cpp", label: "C++", monaco: "cpp" },
];

export function CodingPanel({
  code,
  language,
  onCodeChange,
  onLanguageChange,
  onRun,
  onSubmit,
  running,
  submitting,
  runResult,
  submitResult,
  disabled,
  visibleTestCaseInputs,
}: {
  code: string;
  language: string;
  onCodeChange: (v: string) => void;
  onLanguageChange: (lang: string) => void;
  onRun: (stdin: string) => void;
  onSubmit: () => void;
  running: boolean;
  submitting: boolean;
  runResult: RunResult | null;
  submitResult: SubmitResultView | null;
  disabled?: boolean;
  visibleTestCaseInputs: string[];
}) {
  const [stdin, setStdin] = useState(visibleTestCaseInputs[0] ?? "");
  const [tab, setTab] = useState<"output" | "tests">("output");

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between gap-3 border-b border-sh-border px-4 py-2.5">
        <select
          value={language}
          onChange={(e) => onLanguageChange(e.target.value)}
          aria-label="Programming language"
          disabled={disabled}
          className="rounded-lg border border-sh-border bg-white/5 px-3 py-1.5 text-xs font-semibold text-sh-heading outline-none"
        >
          {LANGUAGES.map((l) => (
            <option key={l.id} value={l.id} className="bg-sh-card">
              {l.label}
            </option>
          ))}
        </select>
        <div className="flex items-center gap-2">
          <ShButton variant="secondary" size="sm" onClick={() => onRun(stdin)} disabled={disabled || running}>
            {running ? <Loader2 className="h-4 w-4 animate-spin" /> : <Play className="h-4 w-4" />}
            Run
          </ShButton>
          <ShButton size="sm" onClick={onSubmit} disabled={disabled || submitting}>
            {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
            Submit
          </ShButton>
        </div>
      </div>

      <div className="min-h-[220px] flex-1">
        <Editor
          height="100%"
          theme="vs-dark"
          language={LANGUAGES.find((l) => l.id === language)?.monaco ?? "python"}
          value={code}
          onChange={(v) => onCodeChange(v ?? "")}
          options={{
            fontSize: 14,
            minimap: { enabled: false },
            padding: { top: 16 },
            scrollBeyondLastLine: false,
            readOnly: disabled,
          }}
        />
      </div>

      <div className="border-t border-sh-border">
        <div className="flex border-b border-sh-border text-xs font-semibold">
          <button
            onClick={() => setTab("output")}
            className={cn("px-4 py-2.5", tab === "output" ? "border-b-2 border-sh-primary-2 text-sh-heading" : "text-sh-muted")}
          >
            Console
          </button>
          <button
            onClick={() => setTab("tests")}
            className={cn("px-4 py-2.5", tab === "tests" ? "border-b-2 border-sh-primary-2 text-sh-heading" : "text-sh-muted")}
          >
            Test Results {submitResult && `(${submitResult.results.filter((r) => r.passed).length}/${submitResult.results.length})`}
          </button>
        </div>

        <div className="max-h-52 overflow-y-auto p-4 font-mono text-xs">
          {tab === "output" && (
            <div className="flex flex-col gap-3">
              <div>
                <label htmlFor="stdin" className="mb-1 block font-sans text-[11px] font-semibold text-sh-muted">
                  Input (stdin)
                </label>
                <textarea
                  id="stdin"
                  value={stdin}
                  onChange={(e) => setStdin(e.target.value)}
                  rows={2}
                  className="w-full resize-y rounded-lg border border-sh-border bg-white/5 p-2 text-xs text-sh-body outline-none"
                />
              </div>
              {runResult ? (
                <div>
                  <p className="font-sans text-[11px] font-semibold text-sh-muted">
                    Output {runResult.timedOut && "(timed out)"} · {runResult.executionTimeMs}ms
                  </p>
                  <pre className="mt-1 whitespace-pre-wrap text-sh-body">{runResult.stdout || "(no output)"}</pre>
                  {runResult.stderr && <pre className="mt-1 whitespace-pre-wrap text-sh-error">{runResult.stderr}</pre>}
                </div>
              ) : (
                <p className="font-sans text-sh-muted">Run your code to see output here.</p>
              )}
            </div>
          )}

          {tab === "tests" && (
            <div className="flex flex-col gap-2">
              {!submitResult && <p className="font-sans text-sh-muted">Submit your solution to run it against all test cases.</p>}
              {submitResult?.results.map((r, i) => (
                <div key={r.testCaseId} className="rounded-lg border border-sh-border p-2.5">
                  <div className="flex items-center gap-2 font-sans text-[11px] font-semibold">
                    {r.passed ? (
                      <CheckCircle2 className="h-3.5 w-3.5 text-sh-success" />
                    ) : (
                      <XCircle className="h-3.5 w-3.5 text-sh-error" />
                    )}
                    <span className="text-sh-heading">
                      {r.hidden ? `Hidden Test ${i + 1}` : `Test ${i + 1}`}
                    </span>
                  </div>
                  {!r.hidden && !r.passed && (
                    <div className="mt-1.5 space-y-1 text-[11px] text-sh-muted">
                      <p>Expected: <span className="text-sh-body">{r.expectedOutput}</span></p>
                      <p>Got: <span className="text-sh-error">{r.actualOutput || "(empty)"}</span></p>
                    </div>
                  )}
                  {r.error && <p className="mt-1 text-[11px] text-sh-error">{r.error}</p>}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
