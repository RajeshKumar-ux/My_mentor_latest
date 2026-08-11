"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Check, Lock, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import type { LevelStatus } from "@/lib/skillhub/logic";

export type JourneyLevel = {
  id: string;
  number: number;
  title: string;
  description: string;
  xpReward: number;
  estimatedDuration: string;
  status: LevelStatus;
};

export type JourneyStage = {
  id: string;
  name: string;
  order: number;
  levels: JourneyLevel[];
  progressPercent: number;
};

const OFFSETS = [0, 72, 110, 72, 0, -72, -110, -72];

export function JourneyPath({ stages }: { stages: JourneyStage[] }) {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <div className="flex flex-col gap-16">
      {stages.map((stage) => (
        <section key={stage.id}>
          <div className="sh-glass sticky top-16 z-10 mb-10 flex items-center justify-between rounded-2xl px-5 py-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-sh-primary-2">
                Stage {stage.order}
              </p>
              <h2 className="text-lg font-bold text-sh-heading">{stage.name}</h2>
            </div>
            <div className="flex items-center gap-3">
              <div className="h-2 w-28 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full sh-gradient-primary"
                  style={{ width: `${stage.progressPercent}%` }}
                />
              </div>
              <span className="text-sm font-semibold text-sh-muted">{stage.progressPercent}%</span>
            </div>
          </div>

          <div className="relative mx-auto flex max-w-md flex-col items-center gap-8 py-4">
            {stage.levels.map((level, i) => {
              const offset = OFFSETS[i % OFFSETS.length];
              const isLocked = level.status === "locked";
              const isCompleted = level.status === "completed";
              const isCurrent = level.status === "current";
              const content = (
                <motion.div
                  onHoverStart={() => setHovered(level.id)}
                  onHoverEnd={() => setHovered(null)}
                  whileHover={!isLocked ? { scale: 1.08 } : undefined}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: 0.4, delay: (i % 6) * 0.05 }}
                  style={{ translateX: offset }}
                  className="relative flex flex-col items-center"
                >
                  {isCurrent && (
                    <motion.span
                      className="absolute inset-0 -z-10 rounded-full bg-sh-primary/40"
                      animate={{ scale: [1, 1.35, 1], opacity: [0.5, 0, 0.5] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    />
                  )}
                  <div
                    className={cn(
                      "flex h-16 w-16 items-center justify-center rounded-full text-xl font-bold transition-shadow",
                      isCompleted && "sh-glow-gold bg-sh-gold/20 text-sh-gold",
                      isCurrent && "sh-glow-current sh-gradient-primary text-white",
                      isLocked && "bg-white/5 text-sh-muted"
                    )}
                  >
                    {isCompleted ? <Check className="h-7 w-7" /> : isLocked ? <Lock className="h-6 w-6" /> : level.number}
                  </div>
                  <p
                    className={cn(
                      "mt-2 max-w-[7rem] text-center text-xs font-semibold",
                      isLocked ? "text-sh-muted" : "text-sh-heading"
                    )}
                  >
                    {level.title}
                  </p>
                  <span className="mt-0.5 flex items-center gap-1 text-[11px] text-sh-muted">
                    <Star className="h-3 w-3" /> {level.xpReward} XP
                  </span>

                  {hovered === level.id && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="sh-glass-strong absolute top-full z-20 mt-3 w-56 rounded-xl p-4 text-left shadow-xl"
                    >
                      <p className="text-sm font-bold text-sh-heading">{level.title}</p>
                      <p className="mt-1 text-xs text-sh-muted">{level.description}</p>
                      <div className="mt-2 flex items-center justify-between text-xs">
                        <span className="text-sh-primary-2">{level.estimatedDuration}</span>
                        <span className="text-sh-gold">+{level.xpReward} XP</span>
                      </div>
                      {isLocked && (
                        <p className="mt-2 text-[11px] text-sh-error">Complete earlier levels to unlock.</p>
                      )}
                    </motion.div>
                  )}
                </motion.div>
              );

              return isLocked ? (
                <div key={level.id} aria-disabled="true">
                  {content}
                </div>
              ) : (
                <Link key={level.id} href={`/skillhub/learn/${level.id}`} aria-label={`Open ${level.title}`}>
                  {content}
                </Link>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
