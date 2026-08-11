"use client";

import { motion } from "framer-motion";
import { MapPin, ArrowRight, ChevronRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Avatar } from "@/components/ui/avatar";
import { SUCCESS_STORIES } from "@/data/success-stories";

export function SuccessStories() {
  return (
    <section className="relative overflow-hidden bg-alt py-28 lg:py-40">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          title="Real Journeys. Real Transformations."
          subtitle="See how MyMentor helps learners transform dreams into careers."
        />

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SUCCESS_STORIES.map((s, i) => (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
              whileHover={{ y: -8 }}
              className="flex flex-col rounded-3xl bg-card p-7 shadow-soft-md"
            >
              <div className="flex items-center gap-4">
                <Avatar name={s.name} size={64} ring />
                <div>
                  <h3 className="text-lg font-bold text-heading">{s.name}</h3>
                  <div className="flex items-center gap-1 text-sm text-muted">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    {s.city}
                  </div>
                  <p className="mt-0.5 text-sm font-semibold text-primary-blue">{s.outcome}</p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-y-2">
                {s.journey.map((step, idx) => (
                  <span key={step} className="flex items-center">
                    <span className="rounded-full bg-alt px-3 py-1.5 text-xs font-semibold text-body">
                      {step}
                    </span>
                    {idx < s.journey.length - 1 && (
                      <ChevronRight className="mx-1 h-3.5 w-3.5 text-muted" aria-hidden="true" />
                    )}
                  </span>
                ))}
              </div>

              <button className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary-blue">
                Read Full Journey
                <ArrowRight className="h-4 w-4" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
