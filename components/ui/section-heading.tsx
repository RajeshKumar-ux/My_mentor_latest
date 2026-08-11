import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/reveal";
import { PillBadge } from "@/components/ui/pill-badge";
import type { LucideIcon } from "lucide-react";

export function SectionHeading({
  eyebrow,
  eyebrowIcon,
  title,
  subtitle,
  align = "center",
  dark = false,
  className,
  titleClassName,
}: {
  eyebrow?: string;
  eyebrowIcon?: LucideIcon;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  align?: "center" | "left";
  dark?: boolean;
  className?: string;
  titleClassName?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className
      )}
    >
      {eyebrow && (
        <Reveal direction="down">
          <PillBadge icon={eyebrowIcon} variant={dark ? "dark" : "light"} className="mb-6">
            {eyebrow}
          </PillBadge>
        </Reveal>
      )}
      <Reveal delay={0.1}>
        <h2
          className={cn(
            "text-4xl sm:text-5xl lg:text-[56px] font-bold leading-[1.1] tracking-tight",
            dark ? "text-white" : "text-heading",
            titleClassName
          )}
        >
          {title}
        </h2>
      </Reveal>
      {subtitle && (
        <Reveal delay={0.2}>
          <p
            className={cn(
              "mt-6 text-lg sm:text-xl leading-relaxed",
              dark ? "text-slate-300" : "text-body"
            )}
          >
            {subtitle}
          </p>
        </Reveal>
      )}
    </div>
  );
}
