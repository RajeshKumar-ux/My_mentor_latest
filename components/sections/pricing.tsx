"use client";

import { motion } from "framer-motion";
import { Check, IndianRupee } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { PRICING_PLANS } from "@/data/pricing";
import { cn } from "@/lib/utils";

export function Pricing() {
  return (
    <section className="relative overflow-hidden bg-alt py-28 lg:py-40" id="pricing">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          title="Choose Your Career Journey"
          subtitle="Start your journey today and upgrade whenever you're ready."
        />

        <div className="mt-16 grid grid-cols-1 items-center gap-8 lg:grid-cols-3">
          {PRICING_PLANS.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className={cn(
                "relative flex flex-col rounded-3xl p-8",
                plan.highlight
                  ? "z-10 scale-105 bg-gradient-hero shadow-[0_35px_80px_rgba(37,99,235,0.35)] lg:scale-110"
                  : "border border-border bg-card shadow-soft-sm"
              )}
            >
              {plan.badge && (
                <span
                  className={cn(
                    "absolute -top-4 left-1/2 -translate-x-1/2 rounded-full px-4 py-1.5 text-xs font-bold text-white shadow-soft-sm",
                    plan.highlight ? "bg-gradient-premium" : "bg-gradient-primary"
                  )}
                >
                  {plan.badge}
                </span>
              )}

              <h3 className={cn("text-xl font-bold", plan.highlight ? "text-white" : "text-heading")}>
                {plan.name}
              </h3>
              <div className={cn("mt-3 flex items-baseline", plan.highlight ? "text-white" : "text-heading")}>
                <IndianRupee className="h-6 w-6" aria-hidden="true" />
                <span className="text-4xl font-bold">{plan.price}</span>
                <span
                  className={cn("ml-1 text-sm font-medium", plan.highlight ? "text-white/70" : "text-muted")}
                >
                  / month
                </span>
              </div>

              <ul className="mt-8 flex flex-1 flex-col gap-3">
                {plan.features.map((f) => (
                  <li
                    key={f}
                    className={cn(
                      "flex items-start gap-2.5 text-sm",
                      plan.highlight ? "text-white/90" : "text-body"
                    )}
                  >
                    <Check
                      className={cn(
                        "mt-0.5 h-4 w-4 shrink-0",
                        plan.highlight ? "text-career-cyan" : "text-growth-green"
                      )}
                    />
                    {f}
                  </li>
                ))}
              </ul>

              <Button
                size="lg"
                variant={plan.highlight ? "dark" : "primary"}
                className="mt-8 w-full justify-center"
              >
                {plan.cta}
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
