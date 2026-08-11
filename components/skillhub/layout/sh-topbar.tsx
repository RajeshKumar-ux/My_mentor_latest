"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { Flame, LogOut, Sparkles, Star } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";

export function ShTopbar({
  name,
  xp,
  streak,
  homeHref = "/skillhub/dashboard",
  showStats = true,
  badge,
}: {
  name: string;
  xp: number;
  streak: number;
  homeHref?: string;
  showStats?: boolean;
  badge?: string;
}) {
  const router = useRouter();

  async function handleLogout() {
    await fetch("/api/skillhub/auth/logout", { method: "POST" });
    router.push("/skillhub/login");
    router.refresh();
  }

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-sh-border bg-sh-bg/80 px-6 backdrop-blur-xl">
      <Link href={homeHref} className="flex items-center gap-2 font-bold text-sh-heading">
        <Sparkles className="h-5 w-5 text-sh-primary-2" aria-hidden="true" />
        Digipin Academy
        {badge && (
          <span className="ml-1 rounded-full bg-sh-primary/15 px-2 py-0.5 text-[11px] font-semibold text-sh-primary-2">
            {badge}
          </span>
        )}
      </Link>

      <div className="flex items-center gap-5">
        {showStats && (
          <>
            <div className="hidden items-center gap-1.5 rounded-full border border-sh-border bg-white/5 px-3 py-1.5 text-sm font-semibold text-sh-heading sm:flex">
              <Star className="h-4 w-4 text-sh-primary-2" aria-hidden="true" />
              {xp.toLocaleString("en-IN")} XP
            </div>
            <div className="hidden items-center gap-1.5 rounded-full border border-sh-border bg-white/5 px-3 py-1.5 text-sm font-semibold text-sh-heading sm:flex">
              <Flame className="h-4 w-4 text-sh-warning" aria-hidden="true" />
              {streak} day streak
            </div>
          </>
        )}
        <Avatar name={name} size={36} />
        <button
          onClick={handleLogout}
          aria-label="Log out"
          className="rounded-lg p-2 text-sh-muted transition hover:bg-white/5 hover:text-sh-heading"
        >
          <LogOut className="h-5 w-5" />
        </button>
      </div>
    </header>
  );
}
