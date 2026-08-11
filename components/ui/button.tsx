"use client";

import * as React from "react";
import { motion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "text" | "dark";
type ButtonSize = "md" | "lg";

type ButtonProps = HTMLMotionProps<"button"> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  asChild?: boolean;
};

const base =
  "relative inline-flex items-center justify-center gap-2 font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-primary-blue disabled:opacity-50 disabled:pointer-events-none";

const variants: Record<ButtonVariant, string> = {
  primary:
    "rounded-full bg-gradient-primary text-white shadow-[0_18px_40px_rgba(37,99,235,0.28)] hover:shadow-[0_22px_50px_rgba(6,182,212,0.4)]",
  secondary:
    "rounded-full bg-white text-heading border border-border shadow-soft-sm hover:shadow-soft-md hover:border-primary-blue/40",
  dark:
    "rounded-full bg-white/10 text-white border border-white/20 backdrop-blur hover:bg-white/20",
  text: "text-primary-blue underline-offset-4 hover:underline",
};

const sizes: Record<ButtonSize, string> = {
  md: "px-6 py-3 text-base rounded-full",
  lg: "px-8 py-4 text-lg rounded-full",
};

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", children, ...props }, ref) => {
    return (
      <motion.button
        ref={ref}
        whileHover={variant !== "text" ? { scale: 1.03, y: -2 } : undefined}
        whileTap={variant !== "text" ? { scale: 0.97 } : undefined}
        transition={{ type: "spring", stiffness: 400, damping: 20 }}
        className={cn(base, variant !== "text" && sizes[size], variants[variant], className)}
        {...props}
      >
        {children}
      </motion.button>
    );
  }
);
Button.displayName = "Button";
