"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Loader2, Lock, Mail, Sparkles } from "lucide-react";
import { ShButton } from "@/components/skillhub/ui/sh-button";
import { Blobs } from "@/components/ui/blobs";

export default function SkillHubLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("student@digipin.academy");
  const [password, setPassword] = useState("student123");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/skillhub/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Login failed.");
        setLoading(false);
        return;
      }
      router.push(data.user.role === "admin" ? "/skillhub/admin" : "/skillhub/dashboard");
      router.refresh();
    } catch {
      setError("Something went wrong. Please try again.");
      setLoading(false);
    }
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 py-16">
      <Blobs dark />
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="sh-glass-strong relative w-full max-w-md rounded-3xl p-8 shadow-2xl"
      >
        <div className="mb-8 flex flex-col items-center text-center">
          <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl sh-gradient-primary shadow-[0_10px_30px_rgba(99,102,241,0.4)]">
            <Sparkles className="h-7 w-7 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-sh-heading">Digipin Academy</h1>
          <p className="mt-2 text-sm text-sh-muted">
            Sign in with your Digipin Academy account to continue your learning journey.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label htmlFor="email" className="mb-1.5 block text-xs font-semibold text-sh-muted">
              Email
            </label>
            <div className="flex items-center gap-3 rounded-xl border border-sh-border bg-white/5 px-4 py-3 focus-within:border-sh-primary">
              <Mail className="h-4 w-4 text-sh-muted" aria-hidden="true" />
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-transparent text-sm text-sh-heading outline-none placeholder:text-sh-muted"
                placeholder="you@digipin.academy"
              />
            </div>
          </div>

          <div>
            <label htmlFor="password" className="mb-1.5 block text-xs font-semibold text-sh-muted">
              Password
            </label>
            <div className="flex items-center gap-3 rounded-xl border border-sh-border bg-white/5 px-4 py-3 focus-within:border-sh-primary">
              <Lock className="h-4 w-4 text-sh-muted" aria-hidden="true" />
              <input
                id="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-transparent text-sm text-sh-heading outline-none placeholder:text-sh-muted"
                placeholder="••••••••"
              />
            </div>
          </div>

          {error && <p className="text-sm text-sh-error">{error}</p>}

          <ShButton type="submit" size="lg" className="mt-2 w-full justify-center" disabled={loading}>
            {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : "Sign In"}
          </ShButton>
        </form>

        <div className="mt-6 rounded-xl border border-sh-border bg-white/5 p-4 text-xs text-sh-muted">
          <p className="mb-1 font-semibold text-sh-body">Demo accounts</p>
          <p>Student — student@digipin.academy / student123</p>
          <p>Admin — admin@digipin.academy / admin123</p>
        </div>
      </motion.div>
    </div>
  );
}
