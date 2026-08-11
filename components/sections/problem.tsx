"use client";

import { ArrowDown } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { GradientText } from "@/components/ui/gradient-text";

const TRADITIONAL = ["Study", "Marks", "Degree", "Job Search", "Confusion"];
const MYMENTOR = [
  "Dream",
  "Discover",
  "Plan",
  "Learn",
  "Build Skills",
  "Projects",
  "Career Graph",
  "Career Readiness",
  "Placement",
  "Career Growth",
];

export function Problem() {
  return (
    <section className="relative overflow-hidden bg-alt py-28 lg:py-40" id="problem">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          title={
            <>
              The Education System Was Designed To Help You Pass Exams.
              <br />
              <GradientText variant="career">Not Build Careers.</GradientText>
            </>
          }
          subtitle={
            <>
              Most students spend years studying without understanding
              <br className="hidden sm:block" />
              which career suits them, which skills they need, how to build projects, how to
              become industry ready.
            </>
          }
        />

        <div className="mt-20 grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal direction="left">
            <div className="rounded-3xl border border-border bg-card p-8 shadow-soft-sm">
              <h3 className="mb-8 text-center text-2xl font-bold text-muted">
                Traditional Education
              </h3>
              <div className="flex flex-col items-center gap-3">
                {TRADITIONAL.map((step, i) => (
                  <div key={step} className="flex flex-col items-center gap-3">
                    <div className="w-full rounded-2xl border border-border bg-alt px-6 py-4 text-center font-semibold text-body">
                      {step}
                    </div>
                    {i < TRADITIONAL.length - 1 && (
                      <ArrowDown className="h-5 w-5 text-muted" aria-hidden="true" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal direction="right">
            <div className="relative rounded-3xl bg-gradient-hero p-8 shadow-soft-lg">
              <h3 className="mb-8 text-center text-2xl font-bold text-white">With MyMentor</h3>
              <div className="flex flex-col items-center gap-3">
                {MYMENTOR.map((step, i) => (
                  <div key={step} className="flex flex-col items-center gap-3">
                    <div className="w-full rounded-2xl bg-white/10 px-6 py-4 text-center font-semibold text-white backdrop-blur">
                      {step}
                    </div>
                    {i < MYMENTOR.length - 1 && (
                      <ArrowDown className="h-5 w-5 text-cyan-300" aria-hidden="true" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
