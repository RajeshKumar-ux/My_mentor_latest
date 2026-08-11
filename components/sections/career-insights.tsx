"use client";

import { motion } from "framer-motion";
import { Area, AreaChart, ResponsiveContainer } from "recharts";
import { LineChart as LineChartIcon } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { INSIGHTS } from "@/data/insights";

function MiniCircular({ value }: { value: number }) {
  const radius = 30;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;
  return (
    <svg width="76" height="76" className="-rotate-90">
      <circle cx="38" cy="38" r={radius} fill="none" stroke="#E2E8F0" strokeWidth="7" />
      <motion.circle
        cx="38"
        cy="38"
        r={radius}
        fill="none"
        stroke="#2563EB"
        strokeWidth="7"
        strokeLinecap="round"
        strokeDasharray={circumference}
        initial={{ strokeDashoffset: circumference }}
        whileInView={{ strokeDashoffset: offset }}
        viewport={{ once: true }}
        transition={{ duration: 1.4, ease: "easeOut" }}
      />
    </svg>
  );
}

export function CareerInsights() {
  return (
    <section className="relative overflow-hidden bg-navy py-28 lg:py-40">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          dark
          eyebrow="Career Insights"
          eyebrowIcon={LineChartIcon}
          title="Make Smarter Career Decisions With Data"
          subtitle="Every action you take inside MyMentor contributes to your career growth."
        />

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {INSIGHTS.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: (i % 5) * 0.08 }}
              whileHover={{ y: -6 }}
              className="glass-dark flex flex-col rounded-2xl p-5"
            >
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-300">
                {card.title}
              </p>

              {card.type === "line" && (
                <>
                  <p className="mt-2 text-2xl font-bold text-white">
                    <AnimatedCounter value={card.value} suffix={card.unit} />
                  </p>
                  <div className="mt-2 h-14">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={card.trend}>
                        <defs>
                          <linearGradient id={`fill-${i}`} x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#06B6D4" stopOpacity={0.5} />
                            <stop offset="100%" stopColor="#06B6D4" stopOpacity={0} />
                          </linearGradient>
                        </defs>
                        <Area
                          type="monotone"
                          dataKey="y"
                          stroke="#06B6D4"
                          strokeWidth={2}
                          fill={`url(#fill-${i})`}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </>
              )}

              {card.type === "circular" && (
                <div className="mt-3 flex items-center gap-4">
                  <MiniCircular value={card.value} />
                  <p className="text-2xl font-bold text-white">
                    <AnimatedCounter value={card.value} suffix={card.unit} />
                  </p>
                </div>
              )}

              {card.type === "bar" && (
                <>
                  <p className="mt-2 text-2xl font-bold text-white">
                    <AnimatedCounter value={card.value} suffix={card.unit} />
                  </p>
                  <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      className="h-full rounded-full bg-gradient-primary"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${card.value}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.2, ease: "easeOut" }}
                    />
                  </div>
                </>
              )}

              {card.type === "counter" && (
                <p className="mt-4 text-4xl font-bold text-white">
                  <AnimatedCounter value={card.value} suffix={card.unit} />
                </p>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
