"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Lock, Star, Zap } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { GradientText } from "@/components/ui/gradient-text";
import { CAREER_LEVELS } from "@/data/career-levels";
import { cn } from "@/lib/utils";

const currentLevel = CAREER_LEVELS.find((l) => l.status === "current") ?? CAREER_LEVELS[0];
const totalXp = CAREER_LEVELS.filter((l) => l.status === "completed").reduce(
  (sum, l) => sum + l.xp,
  0
);
const careerScore = Math.round(
  (CAREER_LEVELS.filter((l) => l.status === "completed").length / CAREER_LEVELS.length) * 100
);

export function CareerJourney() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section className="relative overflow-hidden bg-bg py-28 lg:py-40" id="career-journey">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          eyebrow="Career Elevator"
          eyebrowIcon={Zap}
          title={
            <>
              Your Career Doesn&apos;t Grow Overnight.
              <br />
              It Grows <GradientText variant="career">One Step At A Time.</GradientText>
            </>
          }
          subtitle="Every achievement unlocks the next opportunity. MyMentor transforms your career journey into a structured progression where every milestone prepares you for the next."
        />
      </div>

      <div className="relative mt-20">
        <div className="no-scrollbar snap-x-mandatory flex gap-6 overflow-x-auto px-6 pb-8 lg:justify-center lg:px-8">
          {CAREER_LEVELS.map((lvl, i) => {
            const isLocked = lvl.status === "locked";
            const isCompleted = lvl.status === "completed";
            const isCurrent = lvl.status === "current";
            const isHovered = hovered === lvl.level;

            return (
              <div key={lvl.level} className="flex shrink-0 snap-center items-center">
                <motion.div
                  onHoverStart={() => setHovered(lvl.level)}
                  onHoverEnd={() => setHovered(null)}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                  animate={{ scale: isHovered ? 1.06 : 1, y: isHovered ? -8 : 0 }}
                  className={cn(
                    "relative w-52 cursor-pointer rounded-3xl border p-6 shadow-soft-sm transition-shadow",
                    isCompleted && "border-warning/40 bg-white shadow-[0_0_0_1px_rgba(245,158,11,0.15),0_20px_40px_rgba(245,158,11,0.15)]",
                    isCurrent &&
                      "border-primary-blue/40 bg-white shadow-[0_0_0_2px_rgba(37,99,235,0.25),0_20px_40px_rgba(37,99,235,0.2)]",
                    isLocked && "border-border bg-alt/60"
                  )}
                >
                  {isCompleted && (
                    <span className="absolute -top-3 right-4 rounded-full bg-gradient-success px-2.5 py-1 text-[10px] font-bold text-white shadow-soft-sm">
                      COMPLETED
                    </span>
                  )}
                  {isCurrent && (
                    <span className="absolute -top-3 right-4 rounded-full bg-gradient-primary px-2.5 py-1 text-[10px] font-bold text-white shadow-soft-sm">
                      IN PROGRESS
                    </span>
                  )}

                  <div
                    className={cn(
                      "mb-4 flex h-16 w-16 items-center justify-center rounded-2xl text-3xl",
                      isLocked ? "bg-slate-200 grayscale" : "bg-gradient-primary"
                    )}
                  >
                    {isLocked ? <Lock className="h-6 w-6 text-muted" /> : lvl.icon}
                  </div>

                  <p className="text-xs font-bold uppercase tracking-wider text-muted">
                    Level {lvl.level}
                  </p>
                  <h3
                    className={cn(
                      "mt-1 text-lg font-bold",
                      isLocked ? "text-muted" : "text-heading"
                    )}
                  >
                    {lvl.title}
                  </h3>
                  <p className="mt-2 text-sm text-body">{lvl.description}</p>

                  <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-primary-blue">
                    <Star className="h-3.5 w-3.5 fill-current" />
                    {lvl.xp.toLocaleString("en-IN")} XP
                  </div>

                  <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={cn(
                        "h-full rounded-full",
                        isCompleted && "bg-gradient-success w-full",
                        isCurrent && "bg-gradient-primary w-1/2",
                        isLocked && "w-0"
                      )}
                    />
                  </div>
                </motion.div>

                {i < CAREER_LEVELS.length - 1 && (
                  <div className="mx-2 h-1 w-10 shrink-0 rounded-full bg-gradient-to-r from-primary-blue/30 to-border" />
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="mx-auto mt-16 max-w-4xl px-6 lg:px-8">
        <div className="glass grid grid-cols-2 gap-6 rounded-3xl p-8 shadow-soft-md sm:grid-cols-4">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">
              Current Level
            </p>
            <p className="mt-1 text-2xl font-bold text-heading">{currentLevel.level}</p>
          </div>
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">XP</p>
            <p className="mt-1 text-2xl font-bold text-gradient-primary">
              {totalXp.toLocaleString("en-IN")}
            </p>
          </div>
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">
              Career Score
            </p>
            <p className="mt-1 text-2xl font-bold text-gradient-success">{careerScore}</p>
          </div>
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">
              Next Unlock
            </p>
            <p className="mt-1 text-2xl font-bold text-heading">Projects</p>
          </div>
        </div>
      </div>
    </section>
  );
}
