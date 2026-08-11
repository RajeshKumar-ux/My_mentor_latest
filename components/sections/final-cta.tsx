"use client";

import { motion } from "framer-motion";
import { ArrowRight, Play, Award, TrendingUp, Target } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { Particles } from "@/components/ui/blobs";

export function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-gradient-premium py-28 lg:py-36">
      <Particles count={20} />
      <div
        className="pointer-events-none absolute -left-20 top-10 h-72 w-72 rounded-full bg-white/10 blur-3xl animate-blob"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-20 bottom-10 h-96 w-96 rounded-full bg-white/10 blur-3xl animate-blob"
        aria-hidden="true"
        style={{ animationDelay: "4s" }}
      />

      <motion.div
        className="glass-dark absolute left-[8%] top-[18%] hidden items-center gap-2 rounded-2xl px-4 py-3 shadow-soft-md lg:flex animate-float"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <Award className="h-5 w-5 text-white" aria-hidden="true" />
        <span className="text-sm font-semibold text-white">Level 11 · Mentor</span>
      </motion.div>

      <motion.div
        className="glass-dark absolute right-[10%] top-[22%] hidden items-center gap-2 rounded-2xl px-4 py-3 shadow-soft-md lg:flex animate-float-slow"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.4 }}
      >
        <TrendingUp className="h-5 w-5 text-white" aria-hidden="true" />
        <span className="text-sm font-semibold text-white">Career Score 812</span>
      </motion.div>

      <motion.div
        className="glass-dark absolute bottom-[16%] left-[14%] hidden items-center gap-2 rounded-2xl px-4 py-3 shadow-soft-md lg:flex animate-float"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.6 }}
        style={{ animationDelay: "1.2s" }}
      >
        <Target className="h-5 w-5 text-white" aria-hidden="true" />
        <span className="text-sm font-semibold text-white">CRI 72%</span>
      </motion.div>

      <div className="relative mx-auto max-w-3xl px-6 text-center lg:px-8">
        <Reveal>
          <h2 className="text-4xl font-bold leading-[1.1] text-white sm:text-5xl lg:text-[56px]">
            Your Future Doesn&apos;t Start After Graduation.
            <br />
            It Starts Today.
          </h2>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="mx-auto mt-6 max-w-xl text-lg text-white/85">
            Join thousands of learners building meaningful careers with MyMentor.
          </p>
        </Reveal>
        <Reveal delay={0.3}>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Button size="lg" variant="dark" className="border-white/40 bg-white text-heading hover:bg-white/90">
              Start My Journey
              <ArrowRight className="h-5 w-5" />
            </Button>
            <Button size="lg" variant="dark">
              <Play className="h-5 w-5 fill-current" />
              Watch Demo
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
