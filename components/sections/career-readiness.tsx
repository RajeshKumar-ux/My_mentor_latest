"use client";

import { Check, Info, Target } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { CircularProgress } from "@/components/ui/circular-progress";
import { ProgressBar } from "@/components/ui/progress-bar";
import { Button } from "@/components/ui/button";

const BENEFITS = [
  "Identifies your strengths",
  "Reveals skill gaps",
  "Improves interview preparation",
  "Tracks career growth",
  "Increases employability",
  "Provides personalized recommendations",
  "Helps recruiters understand your profile",
];

const SKILLS = [
  { label: "Communication", value: 80 },
  { label: "Technical Skills", value: 65 },
  { label: "Problem Solving", value: 74 },
  { label: "Critical Thinking", value: 69 },
  { label: "Interview Readiness", value: 60 },
  { label: "Soft Skills", value: 76 },
];

const SUGGESTIONS = [
  "Improve Problem Solving",
  "Complete Industry Project",
  "Attend Mock Interview",
  "Improve Communication",
  "Practice Aptitude",
];

export function CareerReadiness() {
  return (
    <section className="relative overflow-hidden bg-alt py-28 lg:py-40" id="career-readiness">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          eyebrow="Career Readiness Index"
          eyebrowIcon={Target}
          title="Measure Your Career Readiness."
          subtitle="Don't wait until graduation to know whether you're industry-ready. Track your growth continuously."
        />

        <div className="mt-20 grid grid-cols-1 items-start gap-16 lg:grid-cols-2 lg:gap-20">
          <Reveal direction="left" className="flex flex-col items-center text-center lg:items-start lg:text-left">
            <CircularProgress value={72} size={400} className="mx-auto" />

            <h3 className="mt-10 text-2xl font-bold text-heading">
              Why Your Career Readiness Score Matters
            </h3>
            <ul className="mt-6 flex flex-col gap-3 text-left">
              {BENEFITS.map((b) => (
                <li key={b} className="flex items-start gap-3 text-body">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-success/15">
                    <Check className="h-3.5 w-3.5 text-success" />
                  </span>
                  {b}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex items-start gap-3 rounded-2xl border border-border bg-card p-5 shadow-soft-sm">
              <Info className="mt-0.5 h-5 w-5 shrink-0 text-primary-blue" aria-hidden="true" />
              <p className="text-sm text-body">
                Your CRI updates automatically as you complete learning, projects, assessments and
                mentorship.
              </p>
            </div>
          </Reveal>

          <Reveal direction="right">
            <div className="rounded-3xl border border-border bg-card p-8 shadow-soft-md">
              <h3 className="mb-6 text-lg font-bold text-heading">Skill Breakdown</h3>
              <div className="flex flex-col gap-6">
                {SKILLS.map((s) => (
                  <ProgressBar key={s.label} label={s.label} value={s.value} gradient="career" />
                ))}
              </div>

              <h3 className="mb-4 mt-10 text-lg font-bold text-heading">
                Improvement Suggestions
              </h3>
              <div className="flex flex-wrap gap-2">
                {SUGGESTIONS.map((s) => (
                  <span
                    key={s}
                    className="rounded-full border border-primary-blue/20 bg-primary-blue/5 px-4 py-2 text-sm font-medium text-primary-blue"
                  >
                    {s}
                  </span>
                ))}
              </div>

              <Button size="lg" className="mt-10 w-full justify-center">
                View Full Career Score
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
