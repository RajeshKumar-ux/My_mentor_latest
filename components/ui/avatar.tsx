import { cn } from "@/lib/utils";

const PALETTES = [
  ["#2563EB", "#06B6D4"],
  ["#7C3AED", "#2563EB"],
  ["#22C55E", "#06B6D4"],
  ["#F59E0B", "#EF4444"],
  ["#0D1B2A", "#2563EB"],
  ["#16A34A", "#22C55E"],
];

function hashString(str: string) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  return Math.abs(hash);
}

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0])
    .join("")
    .toUpperCase();
}

export function Avatar({
  name,
  size = 64,
  className,
  ring = false,
}: {
  name: string;
  size?: number;
  className?: string;
  ring?: boolean;
}) {
  const palette = PALETTES[hashString(name) % PALETTES.length];
  return (
    <div
      role="img"
      aria-label={name}
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full font-bold text-white select-none",
        ring && "ring-4 ring-white shadow-soft-md",
        className
      )}
      style={{
        width: size,
        height: size,
        fontSize: size * 0.36,
        backgroundImage: `linear-gradient(135deg, ${palette[0]}, ${palette[1]})`,
      }}
    >
      {initials(name)}
    </div>
  );
}
