import { cn } from "@/lib/utils";

type GradientTextProps = {
  children: React.ReactNode;
  variant?: "primary" | "career" | "premium" | "success";
  className?: string;
  as?: React.ElementType;
};

const variantClass: Record<NonNullable<GradientTextProps["variant"]>, string> = {
  primary: "text-gradient-primary",
  career: "text-gradient-career",
  premium: "text-gradient-premium",
  success: "text-gradient-success",
};

export function GradientText({
  children,
  variant = "primary",
  className,
  as: Tag = "span",
}: GradientTextProps) {
  return (
    <Tag className={cn(variantClass[variant], className)}>{children}</Tag>
  );
}
