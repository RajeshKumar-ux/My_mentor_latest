"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { RevealGroup, RevealItem } from "@/components/ui/reveal";
import { PERSONAS } from "@/data/personas";

export function CareerPersonas() {
  return (
    <section className="relative overflow-hidden bg-alt py-28 lg:py-40">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          title="Every Career Begins With A Different Mindset."
          subtitle={
            <>
              No matter where you are today,
              <br />
              MyMentor adapts to your journey.
            </>
          }
        />

        <RevealGroup
          className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          stagger={0.08}
        >
          {PERSONAS.map((p) => (
            <RevealItem key={p.key} direction="up">
              <motion.div
                whileHover={{ y: -10 }}
                transition={{ type: "spring", stiffness: 300, damping: 22 }}
                className="group relative h-full overflow-hidden rounded-3xl p-[1.5px]"
              >
                <div className="absolute inset-0 bg-gradient-premium opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="absolute inset-0 rounded-3xl bg-border" />
                <div className="glass relative flex h-full flex-col rounded-3xl p-8">
                  <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-primary text-3xl shadow-soft-sm">
                    {p.icon}
                  </div>
                  <h3 className="text-xl font-bold text-heading">{p.title}</h3>
                  <p className="mt-3 flex-1 text-body">&ldquo;{p.quote}&rdquo;</p>
                  <button className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary-blue transition-transform group-hover:translate-x-1">
                    {p.cta}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </motion.div>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
