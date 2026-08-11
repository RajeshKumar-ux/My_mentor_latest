import { cn } from "@/lib/utils";

export function Blobs({ className, dark = false }: { className?: string; dark?: boolean }) {
  return (
    <div
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
      aria-hidden="true"
    >
      <div
        className={cn(
          "absolute -left-32 top-0 h-96 w-96 rounded-full blur-3xl animate-blob",
          dark ? "bg-primary-blue/20" : "bg-primary-blue/15"
        )}
      />
      <div
        className={cn(
          "absolute -right-32 top-1/3 h-[28rem] w-[28rem] rounded-full blur-3xl animate-blob",
          dark ? "bg-career-cyan/15" : "bg-career-cyan/15"
        )}
        style={{ animationDelay: "3s" }}
      />
      <div
        className={cn(
          "absolute bottom-0 left-1/3 h-80 w-80 rounded-full blur-3xl animate-blob",
          dark ? "bg-growth-green/10" : "bg-growth-green/10"
        )}
        style={{ animationDelay: "6s" }}
      />
    </div>
  );
}

export function Particles({ count = 18, className }: { count?: number; className?: string }) {
  const particles = Array.from({ length: count }, (_, i) => ({
    id: i,
    left: (i * 137.5) % 100,
    top: (i * 71.3) % 100,
    size: 2 + (i % 4),
    delay: (i % 6) * 0.8,
    duration: 5 + (i % 5),
  }));

  return (
    <div className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)} aria-hidden="true">
      {particles.map((p) => (
        <span
          key={p.id}
          className="absolute rounded-full bg-white/60 animate-float"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: p.size,
            height: p.size,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
          }}
        />
      ))}
    </div>
  );
}
