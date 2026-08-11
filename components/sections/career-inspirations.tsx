"use client";

import { motion } from "framer-motion";
import { Quote, ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Avatar } from "@/components/ui/avatar";
import { INSPIRATIONS } from "@/data/inspirations";

export function CareerInspirations() {
  return (
    <section className="relative overflow-hidden bg-bg py-28 lg:py-40">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          title="Learn From People Who Changed The World."
          subtitle={
            <>
              Every great career begins with inspiration.
              <br />
              Meet pioneers who transformed industries.
            </>
          }
        />

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {INSPIRATIONS.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
              whileHover={{ y: -8 }}
              className="flex flex-col rounded-3xl border border-border bg-card p-7 shadow-soft-sm hover:shadow-soft-md"
            >
              <div className="flex items-center gap-4">
                <Avatar name={p.name} size={56} ring />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-primary-blue">
                    {p.field}
                  </p>
                  <h3 className="text-base font-bold text-heading">{p.name}</h3>
                  <p className="text-sm text-muted">
                    {p.role} · {p.org}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex-1 rounded-2xl bg-alt p-4">
                <Quote className="h-4 w-4 text-primary-blue" aria-hidden="true" />
                <p className="mt-2 text-sm italic text-body">&ldquo;{p.quote}&rdquo;</p>
              </div>

              <p className="mt-4 text-sm text-body">{p.achievement}</p>

              <button className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary-blue">
                Read Story
                <ArrowRight className="h-4 w-4" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
