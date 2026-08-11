"use client";

import { motion } from "framer-motion";
import { Star, BadgeCheck, Clock, Languages, IndianRupee } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { GradientText } from "@/components/ui/gradient-text";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { MENTORS } from "@/data/mentors";

export function MentorBooking() {
  return (
    <section className="relative overflow-hidden bg-bg py-28 lg:py-40" id="mentor-booking">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeading
          title={
            <>
              Learn From Industry Experts.
              <br />
              <GradientText variant="primary">Get Personal Guidance.</GradientText>
            </>
          }
          subtitle="Book one-on-one sessions with experienced professionals who can guide your career journey."
        />

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {MENTORS.map((m, i) => (
            <motion.div
              key={m.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
              whileHover={{ y: -8 }}
              className="group flex flex-col rounded-3xl border border-border bg-card p-7 shadow-soft-sm transition-shadow hover:shadow-[0_25px_60px_rgba(37,99,235,0.18)]"
            >
              <div className="flex items-start gap-4">
                <div className="relative">
                  <Avatar name={m.name} size={64} ring />
                  {m.online && (
                    <span
                      className="absolute bottom-0.5 right-0.5 h-3.5 w-3.5 rounded-full border-2 border-white bg-success"
                      aria-label="Online now"
                    />
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-1.5">
                    <h3 className="font-bold text-heading">{m.name}</h3>
                    <BadgeCheck className="h-4 w-4 text-primary-blue" aria-label="Verified mentor" />
                  </div>
                  <p className="text-sm text-body">{m.role}</p>
                  <p className="text-sm font-medium text-primary-blue">{m.company}</p>
                </div>
              </div>

              <div className="mt-4 flex items-center gap-1 text-sm font-semibold text-heading">
                <Star className="h-4 w-4 fill-warning text-warning" />
                {m.rating}
                <span className="ml-2 font-normal text-muted">· {m.experience} experience</span>
              </div>

              <div className="mt-3 flex items-center gap-1.5 text-sm text-muted">
                <Languages className="h-4 w-4" aria-hidden="true" />
                {m.languages.join(", ")}
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {m.skills.map((s) => (
                  <span key={s} className="rounded-full bg-alt px-2.5 py-1 text-[11px] font-medium text-body">
                    {s}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-border pt-4 text-sm text-muted">
                <span>{m.availability}</span>
                <span className="flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  {m.duration}
                </span>
              </div>

              <div className="mt-5 flex items-center justify-between">
                <span className="flex items-center text-xl font-bold text-heading">
                  <IndianRupee className="h-4 w-4" aria-hidden="true" />
                  {m.price}
                  <span className="ml-1 text-sm font-medium text-muted">/ session</span>
                </span>
              </div>

              <Button className="mt-5 w-full justify-center">Book Session</Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
