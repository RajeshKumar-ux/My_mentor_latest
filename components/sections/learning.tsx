"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Star, PlayCircle, BookOpen } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { GradientText } from "@/components/ui/gradient-text";
import { SKILLHUB_CATEGORIES, SKILLHUB_COURSES } from "@/data/learning";
import { cn } from "@/lib/utils";

export function Learning() {
  const [active, setActive] = useState(SKILLHUB_CATEGORIES[0]);
  const courses = SKILLHUB_COURSES.filter((c) => c.category === active);

  return (
    <section className="relative overflow-hidden bg-bg py-28 lg:py-40" id="learning">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          eyebrow="SkillHub"
          eyebrowIcon={BookOpen}
          title="Learning Becomes Just One Part Of MyMentor."
          subtitle={
            <>
              Learning alone doesn&apos;t build careers.{" "}
              <GradientText variant="career">
                Projects, Roadmaps, Mentorship, Career Readiness and Career Graph
              </GradientText>{" "}
              together create career success.
            </>
          }
        />

        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-[280px_1fr]">
          <Reveal direction="left">
            <nav aria-label="SkillHub categories" className="flex flex-col gap-2 lg:sticky lg:top-28">
              {SKILLHUB_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActive(cat)}
                  aria-pressed={active === cat}
                  className={cn(
                    "rounded-xl px-5 py-3.5 text-left text-sm font-semibold transition-all",
                    active === cat
                      ? "bg-gradient-primary text-white shadow-soft-sm"
                      : "text-body hover:bg-alt"
                  )}
                >
                  {cat}
                </button>
              ))}
            </nav>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {courses.map((course, i) => (
              <motion.div
                key={course.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                whileHover={{ y: -6 }}
                className="rounded-3xl border border-border bg-card p-6 shadow-soft-sm hover:shadow-soft-md"
              >
                <div className="flex h-36 items-center justify-center rounded-2xl bg-gradient-primary">
                  <PlayCircle className="h-12 w-12 text-white/90" aria-hidden="true" />
                </div>
                <p className="mt-5 text-xs font-semibold uppercase tracking-wide text-primary-blue">
                  {course.category}
                </p>
                <h3 className="mt-1 text-lg font-bold text-heading">{course.title}</h3>
                <div className="mt-3 flex items-center justify-between text-sm text-muted">
                  <span>{course.lessons} lessons</span>
                  <span>{course.level}</span>
                </div>
                <div className="mt-3 flex items-center gap-1 text-sm font-semibold text-heading">
                  <Star className="h-4 w-4 fill-warning text-warning" />
                  {course.rating}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
