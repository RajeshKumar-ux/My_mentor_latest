"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function ShProgress({
  value,
  className,
  height = 8,
  color = "primary",
}: {
  value: number;
  className?: string;
  height?: number;
  color?: "primary" | "gold" | "success";
}) {
  const fill =
    color === "gold" ? "bg-sh-gold" : color === "success" ? "bg-sh-success" : "sh-gradient-primary";
  return (
    <div className={cn("w-full overflow-hidden rounded-full bg-white/8", className)} style={{ height }}>
      <motion.div
        className={cn("h-full rounded-full", fill)}
        initial={{ width: 0 }}
        animate={{ width: `${Math.min(100, Math.max(0, value))}%` }}
        transition={{ duration: 1, ease: "easeOut" }}
      />
    </div>
  );
}
