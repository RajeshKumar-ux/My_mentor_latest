"use client";

import { motion } from "framer-motion";
import {
  FileText,
  Sparkles,
  FolderGit2,
  Briefcase,
  Trophy,
  Target,
  BadgeCheck,
  Users,
} from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";

const DASHBOARD_CARDS = [
  { icon: FileText, label: "Resume", value: "Updated" },
  { icon: Sparkles, label: "Skills", value: "18 Verified" },
  { icon: FolderGit2, label: "Projects", value: "6 Completed" },
  { icon: Briefcase, label: "Internships", value: "2 Active" },
  { icon: Trophy, label: "Achievements", value: "12 Earned" },
  { icon: Target, label: "Career Readiness", value: "72%" },
  { icon: BadgeCheck, label: "Certificates", value: "9 Issued" },
  { icon: Users, label: "Mentorship", value: "5 Sessions" },
];

const TIMELINE = ["2026", "2027", "2028", "Placement", "Promotion", "Leadership"];
const GRAPH_POINTS = "0,140 40,120 80,128 120,90 160,96 200,60 240,66 280,32 320,20";

export function CareerGraph() {
  return (
    <section className="relative overflow-hidden bg-bg py-28 lg:py-40" id="career-graph">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          title="Your Career Is More Than A Resume."
          subtitle="Traditional resumes only show where you've been. Your Career Graph shows where you're going."
        />

        <div className="mt-20 grid grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal direction="left">
            <div className="grid grid-cols-2 gap-4">
              {DASHBOARD_CARDS.map((card) => (
                <div
                  key={card.label}
                  className="rounded-2xl border border-border bg-card p-5 shadow-soft-sm transition-shadow hover:shadow-soft-md"
                >
                  <card.icon className="h-6 w-6 text-primary-blue" aria-hidden="true" />
                  <p className="mt-3 text-sm font-medium text-muted">{card.label}</p>
                  <p className="mt-0.5 text-base font-bold text-heading">{card.value}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal direction="right">
            <div className="rounded-3xl border border-border bg-card p-8 shadow-soft-md">
              <h3 className="text-lg font-bold text-heading">Career Growth Graph</h3>
              <div className="relative mt-6">
                <svg viewBox="0 0 320 160" className="w-full">
                  <defs>
                    <linearGradient id="graph-fill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#22C55E" stopOpacity="0.35" />
                      <stop offset="100%" stopColor="#22C55E" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient id="graph-line" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#2563EB" />
                      <stop offset="100%" stopColor="#22C55E" />
                    </linearGradient>
                  </defs>
                  <motion.polygon
                    points={`${GRAPH_POINTS} 320,160 0,160`}
                    fill="url(#graph-fill)"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.3 }}
                  />
                  <motion.polyline
                    points={GRAPH_POINTS}
                    fill="none"
                    stroke="url(#graph-line)"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.4, ease: "easeOut" }}
                  />
                </svg>
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                {TIMELINE.map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-alt px-3 py-1.5 text-xs font-semibold text-body"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <Button size="lg" className="mt-8 w-full justify-center">
                View Full Career Score
              </Button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
