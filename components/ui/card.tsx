"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

type CardProps = HTMLMotionProps<"div"> & {
  glass?: boolean;
  hoverLift?: boolean;
  gradientBorder?: boolean;
};

export function Card({
  className,
  glass = false,
  hoverLift = true,
  gradientBorder = false,
  children,
  ...props
}: CardProps) {
  return (
    <motion.div
      whileHover={hoverLift ? { y: -8 } : undefined}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      className={cn(
        "relative rounded-3xl p-6 sm:p-8 shadow-soft-sm transition-shadow duration-300 hover:shadow-soft-lg",
        glass ? "glass" : "bg-card border border-border",
        gradientBorder &&
          "before:absolute before:inset-0 before:-z-10 before:rounded-3xl before:bg-gradient-premium before:p-[1.5px] before:content-['']",
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
}
