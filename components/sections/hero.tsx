"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Sparkles, TrendingUp, Award, Users, Play, ArrowRight, Target, Compass } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PillBadge } from "@/components/ui/pill-badge";
import { GradientText } from "@/components/ui/gradient-text";
import { AnimatedCounter } from "@/components/ui/animated-counter";
import { Blobs, Particles } from "@/components/ui/blobs";
import { Reveal } from "@/components/ui/reveal";
import { Avatar } from "@/components/ui/avatar";

const STATS = [
  { value: 10000, suffix: "+", label: "Career Plans" },
  { value: 500, suffix: "+", label: "Mentors" },
  { value: 100, suffix: "+", label: "Career Paths" },
  { value: 50, suffix: "+", label: "Skill Programs" },
  { value: 95, suffix: "%", label: "Career Readiness Success" },
];

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 60, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 60, damping: 20 });
  const rotateX = useTransform(springY, [-0.5, 0.5], [6, -6]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-6, 6]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <section
      id="top"
      onMouseMove={handleMouseMove}
      ref={containerRef}
      className="relative overflow-hidden pt-40 pb-24 lg:pt-48 lg:pb-32"
    >
      <Blobs />
      <Particles count={14} />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-2 lg:px-8">
        {/* Left content */}
        <div>
          <Reveal direction="down">
            <PillBadge icon={Sparkles} className="mb-8">
              Career Operating System
            </PillBadge>
          </Reveal>

          <Reveal delay={0.1}>
            <h1 className="text-5xl font-bold leading-[1.08] tracking-tight text-heading sm:text-6xl lg:text-[72px]">
              Most students don&apos;t fail because they lack talent.{" "}
              <GradientText variant="primary" className="block">
                They fail because nobody shows them the right path.
              </GradientText>
            </h1>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-body sm:text-xl">
              MyMentor is your lifelong career companion that helps students discover the right
              career, build industry-ready skills, complete real-world projects, connect with
              experienced mentors, measure career readiness, and confidently achieve their goals
              through personalized guidance and career intelligence.
            </p>
          </Reveal>

          <Reveal delay={0.3}>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Button size="lg">
                Start My Journey
                <ArrowRight className="h-5 w-5" />
              </Button>
              <Button size="lg" variant="secondary">
                <Play className="h-5 w-5 fill-current" />
                Watch Demo
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.4}>
            <div className="mt-16 grid grid-cols-2 gap-6 sm:grid-cols-3">
              {STATS.map((stat) => (
                <div key={stat.label}>
                  <div className="text-3xl font-bold text-heading">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="mt-1 text-sm font-medium text-muted">{stat.label}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>

        {/* Right illustration */}
        <motion.div
          style={{ rotateX, rotateY, transformStyle: "preserve-3d", perspective: 1000 }}
          className="relative mx-auto h-[560px] w-full max-w-lg lg:h-[640px]"
        >
          {/* Central dashboard card */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="glass absolute left-1/2 top-1/2 w-72 -translate-x-1/2 -translate-y-1/2 rounded-3xl p-6 shadow-soft-lg"
          >
            <div className="flex items-center gap-3">
              <Avatar name="Karthik Selvam" size={48} ring />
              <div>
                <p className="text-sm font-semibold text-heading">Karthik S.</p>
                <p className="text-xs text-muted">Aspiring Data Scientist</p>
              </div>
            </div>
            <div className="mt-5 flex items-center justify-between rounded-2xl bg-gradient-primary p-4">
              <div>
                <p className="text-xs font-medium text-white/80">Career Readiness</p>
                <p className="text-2xl font-bold text-white">72%</p>
              </div>
              <TrendingUp className="h-8 w-8 text-white/90" />
            </div>
            <div className="mt-4 space-y-2">
              {[
                { label: "Roadmap", value: 88 },
                { label: "Skills", value: 65 },
              ].map((row) => (
                <div key={row.label}>
                  <div className="mb-1 flex justify-between text-xs font-medium text-muted">
                    <span>{row.label}</span>
                    <span>{row.value}%</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-gradient-career"
                      style={{ width: `${row.value}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Floating CRI circle */}
          <motion.div
            className="glass absolute -top-2 right-0 flex h-32 w-32 flex-col items-center justify-center rounded-full shadow-soft-md animate-float"
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <svg width="112" height="112" className="absolute -rotate-90">
              <circle cx="56" cy="56" r="48" fill="none" stroke="#E2E8F0" strokeWidth="8" />
              <circle
                cx="56"
                cy="56"
                r="48"
                fill="none"
                stroke="#06B6D4"
                strokeWidth="8"
                strokeLinecap="round"
                strokeDasharray={301.6}
                strokeDashoffset={301.6 * 0.28}
              />
            </svg>
            <span className="text-xs font-semibold text-muted">CRI</span>
            <span className="text-xl font-bold text-heading">72</span>
          </motion.div>

          {/* Career graph card */}
          <motion.div
            className="glass absolute bottom-4 left-0 w-48 rounded-2xl p-4 shadow-soft-md animate-float-slow"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <div className="mb-2 flex items-center gap-2">
              <Target className="h-4 w-4 text-primary-blue" />
              <p className="text-xs font-semibold text-heading">Career Graph</p>
            </div>
            <svg viewBox="0 0 160 60" className="w-full">
              <polyline
                points="0,50 25,42 50,44 75,28 100,30 125,12 160,8"
                fill="none"
                stroke="#22C55E"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </motion.div>

          {/* Mentor card */}
          <motion.div
            className="glass absolute -right-4 bottom-16 flex w-52 items-center gap-3 rounded-2xl p-4 shadow-soft-md animate-float"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            style={{ animationDelay: "1.5s" }}
          >
            <Avatar name="Ananya Rao" size={40} />
            <div>
              <p className="text-xs font-semibold text-heading">Ananya Rao</p>
              <p className="text-[11px] text-muted">Mentor · Google</p>
            </div>
          </motion.div>

          {/* Roadmap badge */}
          <motion.div
            className="glass absolute left-2 top-16 flex items-center gap-2 rounded-full px-4 py-2 shadow-soft-sm animate-float-slow"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <Compass className="h-4 w-4 text-accent-purple" />
            <span className="text-xs font-semibold text-heading">Roadmap Unlocked</span>
          </motion.div>

          {/* Achievement badge */}
          <motion.div
            className="absolute right-6 top-1/3 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-success shadow-soft-md animate-float"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            style={{ animationDelay: "0.8s" }}
          >
            <Award className="h-8 w-8 text-white" />
          </motion.div>

          {/* Mentors count pill */}
          <motion.div
            className="glass absolute bottom-0 right-16 flex items-center gap-2 rounded-full px-3 py-2 shadow-soft-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1 }}
          >
            <Users className="h-4 w-4 text-primary-blue" />
            <span className="text-xs font-semibold text-heading">500+ Mentors</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
