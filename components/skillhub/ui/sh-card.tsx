import { cn } from "@/lib/utils";

export function ShCard({
  className,
  strong = false,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { strong?: boolean }) {
  return (
    <div
      className={cn(
        "rounded-2xl p-6",
        strong ? "sh-glass-strong" : "sh-glass",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
