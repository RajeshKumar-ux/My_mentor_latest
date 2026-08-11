"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Award, BarChart3, BookOpen, GraduationCap, LayoutDashboard, Trophy, Users } from "lucide-react";
import { cn } from "@/lib/utils";

const STUDENT_ITEMS = [
  { label: "Dashboard", href: "/skillhub/dashboard", icon: LayoutDashboard },
  { label: "My Courses", href: "/skillhub/courses", icon: GraduationCap },
  { label: "Achievements", href: "/skillhub/achievements", icon: Trophy },
  { label: "Certificates", href: "/skillhub/certificates", icon: Award },
];

const ADMIN_ITEMS = [
  { label: "Overview", href: "/skillhub/admin", icon: LayoutDashboard },
  { label: "Courses", href: "/skillhub/admin/courses", icon: BookOpen },
  { label: "Students", href: "/skillhub/admin/students", icon: Users },
  { label: "Reports", href: "/skillhub/admin/reports", icon: BarChart3 },
];

export function ShSidebar({ variant }: { variant: "student" | "admin" }) {
  const pathname = usePathname();
  const items = variant === "admin" ? ADMIN_ITEMS : STUDENT_ITEMS;

  return (
    <nav
      aria-label="Digipin Academy navigation"
      className="hidden w-60 shrink-0 flex-col gap-1 border-r border-sh-border p-4 lg:flex"
    >
      {items.map((item) => {
        const active =
          item.href === "/skillhub/admin"
            ? pathname === item.href
            : pathname === item.href || pathname.startsWith(item.href + "/");
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors",
              active
                ? "sh-gradient-primary text-white shadow-[0_8px_24px_rgba(99,102,241,0.35)]"
                : "text-sh-body hover:bg-white/5 hover:text-sh-heading"
            )}
          >
            <item.icon className="h-4.5 w-4.5" aria-hidden="true" />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
