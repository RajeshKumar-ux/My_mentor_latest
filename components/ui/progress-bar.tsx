"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function ProgressBar({
  value,
  label,
  gradient = "primary",
  className,
  showValue = true,
}: {
  value: number;
  label?: string;
  gradient?: "primary" | "career" | "success" | "premium";
  className?: string;
  showValue?: boolean;
}) {
  const gradientClass = {
    primary: "bg-gradient-primary",
    career: "bg-gradient-career",
    success: "bg-gradient-success",
    premium: "bg-gradient-premium",
  }[gradient];

  return (
    <div className={cn("w-full", className)}>
      {(label || showValue) && (
        <div className="mb-2 flex items-center justify-between text-sm font-semibold text-heading">
          {label && <span>{label}</span>}
          {showValue && <span className="text-muted">{value}%</span>}
        </div>
      )}
      <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
        <motion.div
          className={cn("h-full rounded-full", gradientClass)}
          initial={{ width: 0 }}
          whileInView={{ width: `${value}%` }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}
