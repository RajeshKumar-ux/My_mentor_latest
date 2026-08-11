"use client";

import { motion } from "framer-motion";
import { Check, Minus } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { COMPARISON_COLUMNS, COMPARISON_ROWS } from "@/data/comparison";
import { cn } from "@/lib/utils";

export function WhyMyMentor() {
  return (
    <section className="relative overflow-hidden bg-bg py-28 lg:py-40">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          title="Why Students Choose MyMentor"
          subtitle={
            <>
              Many platforms solve one part of your career journey.
              <br />
              MyMentor connects every part together.
            </>
          }
        />

        <Reveal className="mt-16 overflow-x-auto rounded-3xl border border-border bg-card shadow-soft-md">
          <table className="w-full min-w-[860px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-border">
                <th scope="col" className="sticky left-0 bg-card px-6 py-5 text-left font-bold text-heading">
                  Feature
                </th>
                {COMPARISON_COLUMNS.map((col) => (
                  <th
                    key={col}
                    scope="col"
                    className={cn(
                      "px-5 py-5 text-center font-bold",
                      col === "MyMentor" ? "bg-gradient-primary text-white" : "text-body"
                    )}
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {COMPARISON_ROWS.map((row, i) => (
                <motion.tr
                  key={row.feature}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.4, delay: (i % 13) * 0.03 }}
                  className="border-b border-border last:border-0 even:bg-alt/40"
                >
                  <th scope="row" className="sticky left-0 bg-inherit px-6 py-4 text-left font-medium text-heading">
                    {row.feature}
                  </th>
                  {row.support.map((supported, j) => (
                    <td
                      key={COMPARISON_COLUMNS[j]}
                      className={cn(
                        "px-5 py-4 text-center",
                        COMPARISON_COLUMNS[j] === "MyMentor" && "bg-primary-blue/5"
                      )}
                    >
                      {supported ? (
                        <Check
                          className="mx-auto h-5 w-5 text-success"
                          aria-label="Available"
                        />
                      ) : (
                        <Minus className="mx-auto h-5 w-5 text-slate-300" aria-label="Not available" />
                      )}
                    </td>
                  ))}
                </motion.tr>
              ))}
            </tbody>
          </table>
        </Reveal>

        <Reveal delay={0.15} direction="scale">
          <div className="mx-auto mt-14 max-w-2xl rounded-3xl bg-gradient-hero p-10 text-center shadow-soft-lg">
            <p className="text-2xl font-bold leading-snug text-white sm:text-3xl">
              MyMentor isn&apos;t another learning platform.
              <br />
              <span className="text-gradient-primary">It&apos;s your Career Operating System.</span>
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
