import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

export function PillBadge({
  icon: Icon,
  children,
  className,
  variant = "gradient",
}: {
  icon?: LucideIcon;
  children: React.ReactNode;
  className?: string;
  variant?: "gradient" | "light" | "dark";
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold tracking-wide",
        variant === "gradient" &&
          "bg-gradient-primary text-white shadow-[0_8px_24px_rgba(37,99,235,0.35)]",
        variant === "light" && "bg-white text-heading border border-border",
        variant === "dark" && "glass-dark text-white",
        className
      )}
    >
      {Icon && <Icon className="h-4 w-4" aria-hidden="true" />}
      {children}
    </span>
  );
}
