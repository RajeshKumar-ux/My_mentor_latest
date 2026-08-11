"use client";

import * as React from "react";
import { motion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "danger";
type Size = "sm" | "md" | "lg";

type ShButtonProps = HTMLMotionProps<"button"> & {
  variant?: Variant;
  size?: Size;
};

const variants: Record<Variant, string> = {
  primary: "sh-gradient-primary text-white shadow-[0_10px_30px_rgba(99,102,241,0.35)] hover:shadow-[0_14px_36px_rgba(34,211,238,0.4)]",
  secondary: "bg-white/5 text-sh-heading border border-sh-border hover:bg-white/10",
  ghost: "text-sh-body hover:text-sh-heading hover:bg-white/5",
  danger: "bg-sh-error/15 text-sh-error border border-sh-error/30 hover:bg-sh-error/25",
};

const sizes: Record<Size, string> = {
  sm: "px-3.5 py-2 text-sm rounded-lg",
  md: "px-5 py-2.5 text-sm rounded-xl",
  lg: "px-7 py-3.5 text-base rounded-xl",
};

export const ShButton = React.forwardRef<HTMLButtonElement, ShButtonProps>(
  ({ className, variant = "primary", size = "md", children, ...props }, ref) => (
    <motion.button
      ref={ref}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      transition={{ type: "spring", stiffness: 400, damping: 22 }}
      className={cn(
        "inline-flex items-center justify-center gap-2 font-semibold transition-colors disabled:opacity-40 disabled:pointer-events-none",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {children}
    </motion.button>
  )
);
ShButton.displayName = "ShButton";
