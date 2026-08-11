"use client";

import { motion } from "framer-motion";
import { Clock, TrendingUp, Award, BarChart3 } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { PROJECTS } from "@/data/projects";
import { cn } from "@/lib/utils";

const DIFFICULTY_COLOR: Record<string, string> = {
  Beginner: "bg-success/10 text-success",
  Intermediate: "bg-warning/10 text-warning",
  Advanced: "bg-error/10 text-error",
};

export function Projects() {
  return (
    <section className="relative overflow-hidden bg-alt py-28 lg:py-40" id="projects">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          eyebrow="Project Portfolio"
          eyebrowIcon={BarChart3}
          title={
            <>
              <span className="text-heading">Learn. </span>
              <span className="text-primary-blue">Build. </span>
              <span className="text-growth-green">Score.</span>
            </>
          }
          subtitle="Every completed project increases your Career Score and improves your Career Readiness."
        />

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROJECTS.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
              whileHover={{ y: -8 }}
              className="flex flex-col rounded-3xl border border-border bg-card p-6 shadow-soft-sm hover:shadow-soft-md"
            >
              <span
                className={cn(
                  "w-fit rounded-full px-3 py-1 text-xs font-bold",
                  DIFFICULTY_COLOR[project.difficulty]
                )}
              >
                {project.difficulty}
              </span>
              <h3 className="mt-4 text-lg font-bold leading-snug text-heading">{project.title}</h3>

              <div className="mt-3 flex items-center gap-1.5 text-sm text-muted">
                <Clock className="h-4 w-4" aria-hidden="true" />
                {project.duration}
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.skills.map((s) => (
                  <span
                    key={s}
                    className="rounded-full bg-alt px-2.5 py-1 text-[11px] font-medium text-body"
                  >
                    {s}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex flex-1 flex-col justify-end gap-2 border-t border-border pt-4">
                <div className="flex items-center gap-1.5 text-sm font-semibold text-growth-green">
                  <TrendingUp className="h-4 w-4" aria-hidden="true" />+{project.scoreReward} Career
                  Score
                </div>
                <div className="flex items-center gap-1.5 text-sm font-semibold text-primary-blue">
                  <Award className="h-4 w-4" aria-hidden="true" />+{project.readinessReward} Career
                  Readiness
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
