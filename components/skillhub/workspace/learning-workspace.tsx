"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight, PartyPopper, Star } from "lucide-react";
import Link from "next/link";
import { VideoPanel, type VideoPanelHandle } from "@/components/skillhub/workspace/video-panel";
import { TheoryPanel } from "@/components/skillhub/workspace/theory-panel";
import { ChallengePanel, type WorkspaceCheckpoint } from "@/components/skillhub/workspace/challenge-panel";
import { CodingPanel, type RunResult, type SubmitResultView } from "@/components/skillhub/workspace/coding-panel";
import { ShButton } from "@/components/skillhub/ui/sh-button";
import type { TheoryContent } from "@/lib/skillhub/types";

type LevelInfo = {
  id: string;
  number: number;
  title: string;
  xpReward: number;
  theory: TheoryContent;
};

const LANGUAGE_MAP: Record<string, string> = { Python: "python", JavaScript: "javascript", Java: "java", "C++": "cpp" };

export function LearningWorkspace({
  level,
  courseId,
  courseName,
  video,
  checkpoints,
  initialProgress,
  nextLevelId,
}: {
  level: LevelInfo;
  courseId: string;
  courseName: string;
  video: { id: string; url: string; durationSeconds: number };
  checkpoints: WorkspaceCheckpoint[];
  initialProgress: { videoWatched: boolean; checkpointsCompleted: string[]; completed: boolean };
  nextLevelId: string | null;
}) {
  const router = useRouter();
  const videoHandleRef = useRef<VideoPanelHandle>(null);

  const [completedIds, setCompletedIds] = useState<string[]>(initialProgress.checkpointsCompleted);
  const [levelCompleted, setLevelCompleted] = useState(initialProgress.completed);
  const [showCelebration, setShowCelebration] = useState(false);
  const [earnedXp, setEarnedXp] = useState(0);

  const gatingCheckpoint = useMemo(
    () => checkpoints.find((c) => !completedIds.includes(c.id)) ?? null,
    [checkpoints, completedIds]
  );
  const [activeCheckpointId, setActiveCheckpointId] = useState<string | null>(
    gatingCheckpoint?.id ?? checkpoints[checkpoints.length - 1]?.id ?? null
  );

  const [codeByCheckpoint, setCodeByCheckpoint] = useState<Record<string, string>>(() =>
    Object.fromEntries(checkpoints.map((c) => [c.id, c.starterCode]))
  );
  const [languageByCheckpoint, setLanguageByCheckpoint] = useState<Record<string, string>>(() =>
    Object.fromEntries(checkpoints.map((c) => [c.id, LANGUAGE_MAP[c.programmingLanguage] ?? c.programmingLanguage]))
  );
  const [runResults, setRunResults] = useState<Record<string, RunResult | null>>({});
  const [submitResults, setSubmitResults] = useState<Record<string, SubmitResultView | null>>({});
  const [running, setRunning] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const activeCheckpoint = checkpoints.find((c) => c.id === activeCheckpointId) ?? null;

  const maxSeekableSeconds = gatingCheckpoint ? gatingCheckpoint.timestampSeconds : video.durationSeconds;

  const handleTimeUpdate = useCallback(
    (t: number) => {
      if (gatingCheckpoint && t >= gatingCheckpoint.timestampSeconds) {
        videoHandleRef.current?.pause();
        videoHandleRef.current?.seekTo(gatingCheckpoint.timestampSeconds);
        setActiveCheckpointId(gatingCheckpoint.id);
      }
    },
    [gatingCheckpoint]
  );

  async function handleVideoEnded() {
    if (gatingCheckpoint) return; // shouldn't happen, but guard
    const res = await fetch(`/api/skillhub/levels/${level.id}/watch`, { method: "POST" });
    const data = await res.json().catch(() => null);
    if (data?.levelCompleted) {
      setLevelCompleted(true);
      setShowCelebration(true);
    }
  }

  async function handleRun(stdin: string) {
    if (!activeCheckpoint) return;
    setRunning(true);
    try {
      const res = await fetch("/api/skillhub/execute", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          language: languageByCheckpoint[activeCheckpoint.id],
          code: codeByCheckpoint[activeCheckpoint.id],
          stdin,
        }),
      });
      const data = await res.json();
      setRunResults((prev) => ({ ...prev, [activeCheckpoint.id]: data }));
    } finally {
      setRunning(false);
    }
  }

  async function handleSubmit() {
    if (!activeCheckpoint) return;
    setSubmitting(true);
    setSubmitError(null);
    try {
      const res = await fetch(`/api/skillhub/checkpoints/${activeCheckpoint.id}/submit`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          language: languageByCheckpoint[activeCheckpoint.id],
          code: codeByCheckpoint[activeCheckpoint.id],
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setSubmitError(data.error ?? "Submission failed.");
        return;
      }
      setSubmitResults((prev) => ({ ...prev, [activeCheckpoint.id]: data }));

      if (data.passed) {
        setCompletedIds((prev) => (prev.includes(activeCheckpoint.id) ? prev : [...prev, activeCheckpoint.id]));
        setEarnedXp(data.xpEarned + (data.levelBonusXp ?? 0));
        if (data.levelCompleted) {
          setLevelCompleted(true);
        }
        setTimeout(() => {
          if (data.levelCompleted) {
            setShowCelebration(true);
          } else {
            // Resume playback — either toward the next checkpoint gate or, if
            // this was the last checkpoint, through to the end of the video.
            videoHandleRef.current?.play();
          }
        }, 600);
      }
    } finally {
      setSubmitting(false);
    }
  }

  const markers = checkpoints.map((c) => ({
    id: c.id,
    timestampSeconds: c.timestampSeconds,
    status: completedIds.includes(c.id) ? ("completed" as const) : c.id === gatingCheckpoint?.id ? ("current" as const) : ("locked" as const),
  }));

  return (
    <div className="flex h-screen flex-col bg-sh-bg">
      <header className="flex h-14 shrink-0 items-center justify-between border-b border-sh-border px-4">
        <div className="flex items-center gap-3 min-w-0">
          <Link href={`/skillhub/journey/${courseId}`} className="text-sh-muted hover:text-sh-heading">
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div className="min-w-0">
            <p className="truncate text-sm font-bold text-sh-heading">
              Level {level.number}: {level.title}
            </p>
            <p className="truncate text-xs text-sh-muted">{courseName}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {levelCompleted && (
            <span className="rounded-full bg-sh-success/15 px-2.5 py-1 text-[11px] font-bold text-sh-success">
              Completed
            </span>
          )}
          <div className="flex items-center gap-2 text-xs font-semibold text-sh-gold">
            <Star className="h-3.5 w-3.5" /> {level.xpReward} XP
          </div>
        </div>
      </header>

      <div className="grid min-h-0 flex-1 grid-cols-1 grid-rows-4 lg:grid-cols-2 lg:grid-rows-2">
        <div className="row-span-1 min-h-[280px] border-b border-sh-border lg:border-r">
          <VideoPanel
            ref={videoHandleRef}
            src={video.url}
            durationSeconds={video.durationSeconds}
            title={`Level ${level.number}: ${level.title}`}
            markers={markers}
            maxSeekableSeconds={maxSeekableSeconds}
            onTimeUpdate={handleTimeUpdate}
            onLoadedMetadata={() => {}}
            onEnded={handleVideoEnded}
            onPlayStateChange={() => {}}
          />
        </div>

        <div className="row-span-1 min-h-[280px] border-b border-sh-border">
          <TheoryPanel theory={level.theory} />
        </div>

        <div className="row-span-1 min-h-[320px] border-b border-sh-border lg:border-r lg:border-b-0">
          <ChallengePanel
            checkpoints={checkpoints}
            activeId={activeCheckpointId}
            completedIds={completedIds}
            onSelect={setActiveCheckpointId}
          />
        </div>

        <div className="row-span-1 min-h-[320px]">
          {activeCheckpoint ? (
            <CodingPanel
              code={codeByCheckpoint[activeCheckpoint.id]}
              language={languageByCheckpoint[activeCheckpoint.id]}
              onCodeChange={(v) => setCodeByCheckpoint((prev) => ({ ...prev, [activeCheckpoint.id]: v }))}
              onLanguageChange={(lang) => setLanguageByCheckpoint((prev) => ({ ...prev, [activeCheckpoint.id]: lang }))}
              onRun={handleRun}
              onSubmit={handleSubmit}
              running={running}
              submitting={submitting}
              runResult={runResults[activeCheckpoint.id] ?? null}
              submitResult={submitResults[activeCheckpoint.id] ?? null}
              disabled={completedIds.includes(activeCheckpoint.id) && activeCheckpoint.id !== gatingCheckpoint?.id}
              visibleTestCaseInputs={activeCheckpoint.visibleTestCases.map((t) => t.input)}
            />
          ) : (
            <div className="flex h-full items-center justify-center text-sm text-sh-muted">
              All checkpoints complete.
            </div>
          )}
        </div>
      </div>

      {submitError && (
        <div className="border-t border-sh-error/30 bg-sh-error/10 px-4 py-2 text-center text-xs text-sh-error">
          {submitError}
        </div>
      )}

      <AnimatePresence>
        {showCelebration && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{ scale: 0.85, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="sh-glass-strong mx-4 flex max-w-sm flex-col items-center rounded-3xl p-8 text-center"
            >
              <motion.div
                animate={{ rotate: [0, -10, 10, -10, 0] }}
                transition={{ duration: 1, repeat: Infinity, repeatDelay: 1 }}
                className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-sh-gold/20"
              >
                <PartyPopper className="h-8 w-8 text-sh-gold" />
              </motion.div>
              <h2 className="text-xl font-bold text-sh-heading">Level Complete!</h2>
              <p className="mt-1 text-sm text-sh-muted">
                You earned <span className="font-semibold text-sh-gold">+{earnedXp || level.xpReward} XP</span>
              </p>
              <div className="mt-6 flex w-full flex-col gap-2">
                {nextLevelId ? (
                  <ShButton
                    className="w-full justify-center"
                    onClick={() => router.push(`/skillhub/learn/${nextLevelId}`)}
                  >
                    Next Level
                    <ArrowRight className="h-4 w-4" />
                  </ShButton>
                ) : (
                  <ShButton
                    className="w-full justify-center"
                    onClick={() => router.push(`/skillhub/journey/${courseId}`)}
                  >
                    Back to Journey
                  </ShButton>
                )}
                <ShButton variant="secondary" className="w-full justify-center" onClick={() => setShowCelebration(false)}>
                  Stay Here
                </ShButton>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
