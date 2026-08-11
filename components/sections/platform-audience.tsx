"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { AUDIENCE } from "@/data/audience";

export function PlatformAudience() {
  return (
    <section className="relative overflow-hidden bg-alt py-28 lg:py-40">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          title="Built For Everyone In The Career Ecosystem"
          subtitle={
            <>
              Whether you&apos;re a student, parent, mentor, recruiter or institution,
              <br />
              MyMentor helps everyone grow together.
            </>
          }
        />

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {AUDIENCE.map((group, i) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
              whileHover={{ y: -8 }}
              className="group relative overflow-hidden rounded-3xl border border-border bg-card p-7 shadow-soft-sm transition-shadow hover:shadow-soft-lg"
            >
              <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-gradient-primary opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-20" />
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-primary text-3xl shadow-soft-sm">
                {group.icon}
              </div>
              <h3 className="mt-5 text-xl font-bold text-heading">{group.title}</h3>
              <ul className="mt-4 flex flex-col gap-2.5">
                {group.features.map((f) => (
                  <li key={f} className="flex items-center gap-2.5 text-sm text-body">
                    <Check className="h-4 w-4 shrink-0 text-growth-green" aria-hidden="true" />
                    {f}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
