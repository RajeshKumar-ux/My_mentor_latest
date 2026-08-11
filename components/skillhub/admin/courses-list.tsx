"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Layers, Plus, Trash2, Users, X } from "lucide-react";
import { ShCard } from "@/components/skillhub/ui/sh-card";
import { ShButton } from "@/components/skillhub/ui/sh-button";
import { cn } from "@/lib/utils";

type AdminCourse = {
  id: string;
  name: string;
  description: string;
  thumbnailEmoji: string;
  language: string;
  difficulty: string;
  status: "draft" | "published";
  stageCount: number;
  levelCount: number;
  enrolledCount: number;
};

export function AdminCoursesList({ initialCourses }: { initialCourses: AdminCourse[] }) {
  const router = useRouter();
  const [courses, setCourses] = useState(initialCourses);
  const [modalOpen, setModalOpen] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState({
    name: "",
    description: "",
    thumbnailEmoji: "💻",
    language: "Python",
    difficulty: "Beginner",
    estimatedDuration: "10 hours",
  });

  async function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/skillhub/admin/courses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok) {
        setCourses((prev) => [
          ...prev,
          { ...data.course, stageCount: 3, levelCount: 0, enrolledCount: 0 },
        ]);
        setModalOpen(false);
        setForm({ name: "", description: "", thumbnailEmoji: "💻", language: "Python", difficulty: "Beginner", estimatedDuration: "10 hours" });
        router.refresh();
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this course and everything in it? This cannot be undone.")) return;
    const res = await fetch(`/api/skillhub/admin/courses/${id}`, { method: "DELETE" });
    if (res.ok) setCourses((prev) => prev.filter((c) => c.id !== id));
  }

  async function togglePublish(course: AdminCourse) {
    const nextStatus = course.status === "published" ? "draft" : "published";
    const res = await fetch(`/api/skillhub/admin/courses/${course.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status: nextStatus }),
    });
    if (res.ok) {
      setCourses((prev) => prev.map((c) => (c.id === course.id ? { ...c, status: nextStatus } : c)));
    }
  }

  return (
    <>
      <div className="mt-6 flex justify-end">
        <ShButton onClick={() => setModalOpen(true)}>
          <Plus className="h-4 w-4" />
          New Course
        </ShButton>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {courses.map((course) => (
          <ShCard key={course.id} className="flex flex-col">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sh-primary/15 text-2xl">
                  {course.thumbnailEmoji}
                </div>
                <div>
                  <h3 className="font-bold text-sh-heading">{course.name}</h3>
                  <p className="text-xs text-sh-muted">
                    {course.language} · {course.difficulty}
                  </p>
                </div>
              </div>
              <button
                onClick={() => togglePublish(course)}
                className={cn(
                  "rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide",
                  course.status === "published" ? "bg-sh-success/15 text-sh-success" : "bg-white/10 text-sh-muted"
                )}
              >
                {course.status}
              </button>
            </div>

            <p className="mt-3 line-clamp-2 flex-1 text-sm text-sh-body">{course.description}</p>

            <div className="mt-4 flex items-center gap-4 text-xs text-sh-muted">
              <span className="flex items-center gap-1">
                <Layers className="h-3.5 w-3.5" /> {course.levelCount} levels
              </span>
              <span className="flex items-center gap-1">
                <Users className="h-3.5 w-3.5" /> {course.enrolledCount} enrolled
              </span>
            </div>

            <div className="mt-5 flex items-center gap-2">
              <Link href={`/skillhub/admin/courses/${course.id}`} className="flex-1">
                <ShButton size="sm" variant="secondary" className="w-full justify-center">
                  Manage
                </ShButton>
              </Link>
              <ShButton size="sm" variant="danger" onClick={() => handleDelete(course.id)} aria-label="Delete course">
                <Trash2 className="h-4 w-4" />
              </ShButton>
            </div>
          </ShCard>
        ))}
      </div>

      <AnimatePresence>
        {modalOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setModalOpen(false)}
          >
            <motion.form
              onSubmit={handleCreate}
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="sh-glass-strong w-full max-w-md rounded-2xl p-6"
            >
              <div className="mb-5 flex items-center justify-between">
                <h2 className="text-lg font-bold text-sh-heading">New Course</h2>
                <button type="button" onClick={() => setModalOpen(false)} aria-label="Close" className="text-sh-muted">
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex flex-col gap-3">
                <div className="grid grid-cols-[64px_1fr] gap-3">
                  <input
                    value={form.thumbnailEmoji}
                    onChange={(e) => setForm((f) => ({ ...f, thumbnailEmoji: e.target.value }))}
                    className="rounded-lg border border-sh-border bg-white/5 px-3 py-2 text-center text-lg text-sh-heading outline-none"
                    aria-label="Course emoji"
                  />
                  <input
                    required
                    placeholder="Course name"
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    className="rounded-lg border border-sh-border bg-white/5 px-3 py-2 text-sm text-sh-heading outline-none placeholder:text-sh-muted"
                  />
                </div>
                <textarea
                  placeholder="Description"
                  value={form.description}
                  onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                  rows={3}
                  className="rounded-lg border border-sh-border bg-white/5 px-3 py-2 text-sm text-sh-heading outline-none placeholder:text-sh-muted"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    placeholder="Language"
                    value={form.language}
                    onChange={(e) => setForm((f) => ({ ...f, language: e.target.value }))}
                    className="rounded-lg border border-sh-border bg-white/5 px-3 py-2 text-sm text-sh-heading outline-none placeholder:text-sh-muted"
                  />
                  <select
                    value={form.difficulty}
                    onChange={(e) => setForm((f) => ({ ...f, difficulty: e.target.value }))}
                    className="rounded-lg border border-sh-border bg-white/5 px-3 py-2 text-sm text-sh-heading outline-none"
                  >
                    <option className="bg-sh-card">Beginner</option>
                    <option className="bg-sh-card">Intermediate</option>
                    <option className="bg-sh-card">Advanced</option>
                  </select>
                </div>
                <input
                  placeholder="Estimated duration (e.g. 10 hours)"
                  value={form.estimatedDuration}
                  onChange={(e) => setForm((f) => ({ ...f, estimatedDuration: e.target.value }))}
                  className="rounded-lg border border-sh-border bg-white/5 px-3 py-2 text-sm text-sh-heading outline-none placeholder:text-sh-muted"
                />
                <p className="text-xs text-sh-muted">
                  Beginner, Intermediate, and Expert stages are created automatically.
                </p>
                <ShButton type="submit" disabled={saving} className="mt-1 w-full justify-center">
                  {saving ? "Creating…" : "Create Course"}
                </ShButton>
              </div>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
