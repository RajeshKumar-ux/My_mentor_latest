"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { Logo } from "@/components/ui/logo";
import { Button } from "@/components/ui/button";
import { AuthModal } from "@/components/layout/auth-modal";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "SkillHub (LMS)", href: "#learning" },
  { label: "Career Path", href: "#career-journey" },
  { label: "Career Score", href: "#career-readiness" },
  { label: "Become Mentor", href: "#mentor-booking" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-300",
          scrolled
            ? "border-b border-border bg-white/80 backdrop-blur-xl shadow-soft-sm"
            : "border-b border-transparent bg-white/40 backdrop-blur-md"
        )}
      >
        <nav
          className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8"
          aria-label="Primary"
        >
          <Link href="#top" aria-label="MyMentor home">
            <Logo />
          </Link>

          <ul className="hidden items-center gap-9 lg:flex">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <Link
                  href={link.href}
                  className="text-[15px] font-medium text-body transition-colors hover:text-primary-blue"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="hidden items-center lg:flex">
            <Button size="md" onClick={() => setAuthOpen(true)}>
              Login
            </Button>
          </div>

          <button
            className="rounded-lg p-2 text-heading lg:hidden"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <Menu className="h-6 w-6" />
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-[90] bg-white lg:hidden"
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          >
            <div className="flex h-20 items-center justify-between px-6">
              <Logo />
              <button
                className="rounded-lg p-2 text-heading"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
            <ul className="flex flex-col gap-2 px-6 py-8">
              {NAV_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-xl px-4 py-4 text-lg font-medium text-heading hover:bg-alt"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="px-6">
              <Button
                size="lg"
                className="w-full justify-center"
                onClick={() => {
                  setMobileOpen(false);
                  setAuthOpen(true);
                }}
              >
                Login
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} />
    </>
  );
}
