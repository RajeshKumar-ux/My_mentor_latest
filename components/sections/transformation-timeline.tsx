"use client";

import { motion } from "framer-motion";
import { LineChart, Sparkles } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { GradientText } from "@/components/ui/gradient-text";
import { Blobs } from "@/components/ui/blobs";
import { TRANSFORMATION_TIMELINE } from "@/data/timeline";

export function TransformationTimeline() {
  return (
    <section className="relative overflow-hidden bg-navy py-28 lg:py-40">
      <Blobs dark />
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          dark
          eyebrow="The MyMentor Journey"
          eyebrowIcon={Sparkles}
          title={
            <GradientText variant="premium">
              One Decision. One Journey. One Transformation.
            </GradientText>
          }
          subtitle="A single career decision made at the right time can completely transform someone's future. MyMentor guides learners through every important milestone."
        />

        <div className="relative mx-auto mt-24 max-w-2xl">
          <div
            className="absolute left-6 top-0 h-full w-px bg-gradient-to-b from-primary-blue via-career-cyan to-growth-green sm:left-1/2"
            aria-hidden="true"
          />

          <ol className="flex flex-col gap-10">
            {TRANSFORMATION_TIMELINE.map((step, i) => {
              const isEven = i % 2 === 0;
              return (
                <motion.li
                  key={step.title}
                  initial={{ opacity: 0, x: isEven ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: 0.5, delay: (i % 5) * 0.06 }}
                  className="relative flex items-center gap-6 pl-16 sm:pl-0"
                >
                  <div
                    className={`hidden sm:flex sm:w-1/2 ${isEven ? "justify-end pr-10 order-1" : "order-3 justify-start pl-10"}`}
                  >
                    <div className="glass-dark rounded-2xl px-5 py-3 text-right sm:text-left">
                      <p className="text-xs font-semibold text-cyan-300">Step {i + 1}</p>
                      <p className="text-base font-bold text-white">{step.title}</p>
                    </div>
                  </div>

                  <motion.div
                    whileHover={{ scale: 1.15 }}
                    className="absolute left-0 order-2 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-primary text-xl shadow-[0_0_24px_rgba(37,99,235,0.6)] sm:static sm:left-auto"
                  >
                    {step.icon}
                  </motion.div>

                  <div className="sm:hidden">
                    <p className="text-xs font-semibold text-cyan-300">Step {i + 1}</p>
                    <p className="text-base font-bold text-white">{step.title}</p>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
          className="glass-dark mx-auto mt-16 flex max-w-md items-center gap-4 rounded-2xl p-5"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-success">
            <LineChart className="h-6 w-6 text-white" />
          </div>
          <div>
            <p className="text-sm font-semibold text-white">Career Growth Tracked Live</p>
            <p className="text-xs text-slate-300">15 milestones · 1 lifelong companion</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
