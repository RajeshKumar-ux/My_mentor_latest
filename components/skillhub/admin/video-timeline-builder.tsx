"use client";

import { useState } from "react";
import { Plus, Save } from "lucide-react";
import { ShCard } from "@/components/skillhub/ui/sh-card";
import { ShButton } from "@/components/skillhub/ui/sh-button";
import { CheckpointForm, emptyCheckpointForm, toFormValue, type CheckpointFormValue } from "@/components/skillhub/admin/checkpoint-form";
import { cn } from "@/lib/utils";
import type { Checkpoint, Video } from "@/lib/skillhub/types";

function formatTime(seconds: number) {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export function VideoTimelineBuilder({
  levelId,
  initialVideo,
  initialCheckpoints,
}: {
  levelId: string;
  initialVideo: Video;
  initialCheckpoints: Checkpoint[];
}) {
  const [video, setVideo] = useState(initialVideo);
  const [checkpoints, setCheckpoints] = useState(initialCheckpoints);
  const [videoForm, setVideoForm] = useState({
    url: initialVideo.url,
    durationSeconds: initialVideo.durationSeconds,
    transcript: initialVideo.transcript,
    notes: initialVideo.notes,
  });
  const [savingVideo, setSavingVideo] = useState(false);
  const [editingCheckpointId, setEditingCheckpointId] = useState<string | null>(null);
  const [creatingAt, setCreatingAt] = useState<number | null>(null);
  const [saving, setSaving] = useState(false);

  async function handleSaveVideo(e: React.FormEvent) {
    e.preventDefault();
    setSavingVideo(true);
    try {
      const res = await fetch(`/api/skillhub/admin/levels/${levelId}/video`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(videoForm),
      });
      const data = await res.json();
      if (res.ok) setVideo(data.video);
    } finally {
      setSavingVideo(false);
    }
  }

  function handleTimelineClick(e: React.MouseEvent<HTMLDivElement>) {
    if (checkpoints.length >= 4) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const fraction = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const timestamp = Math.round(fraction * video.durationSeconds);
    setEditingCheckpointId(null);
    setCreatingAt(timestamp);
  }

  async function handleSaveNewCheckpoint(value: CheckpointFormValue) {
    setSaving(true);
    try {
      const res = await fetch(`/api/skillhub/admin/levels/${levelId}/checkpoints`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...value,
          expectedSkills: value.expectedSkills.split(",").map((s) => s.trim()).filter(Boolean),
          constraints: value.constraints.split("\n").map((s) => s.trim()).filter(Boolean),
          hints: value.hints.split("\n").map((s) => s.trim()).filter(Boolean),
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setCheckpoints((prev) => [...prev, data.checkpoint].sort((a, b) => a.timestampSeconds - b.timestampSeconds));
        setVideo((v) => ({ ...v, checkpointIds: [...v.checkpointIds, data.checkpoint.id] }));
        setCreatingAt(null);
      } else {
        alert(data.error ?? "Failed to create checkpoint.");
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleUpdateCheckpoint(id: string, value: CheckpointFormValue) {
    setSaving(true);
    try {
      const res = await fetch(`/api/skillhub/admin/checkpoints/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...value,
          expectedSkills: value.expectedSkills.split(",").map((s) => s.trim()).filter(Boolean),
          constraints: value.constraints.split("\n").map((s) => s.trim()).filter(Boolean),
          hints: value.hints.split("\n").map((s) => s.trim()).filter(Boolean),
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setCheckpoints((prev) => prev.map((c) => (c.id === id ? data.checkpoint : c)));
        setEditingCheckpointId(null);
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleDeleteCheckpoint(id: string) {
    if (!confirm("Delete this checkpoint challenge?")) return;
    setSaving(true);
    try {
      const res = await fetch(`/api/skillhub/admin/checkpoints/${id}`, { method: "DELETE" });
      if (res.ok) {
        setCheckpoints((prev) => prev.filter((c) => c.id !== id));
        setEditingCheckpointId(null);
      }
    } finally {
      setSaving(false);
    }
  }

  const editingCheckpoint = checkpoints.find((c) => c.id === editingCheckpointId) ?? null;

  return (
    <div className="flex flex-col gap-6">
      <ShCard>
        <h3 className="mb-4 text-base font-bold text-sh-heading">Video</h3>
        <form onSubmit={handleSaveVideo} className="flex flex-col gap-3">
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-sh-muted">Video URL</label>
            <input
              value={videoForm.url}
              onChange={(e) => setVideoForm((f) => ({ ...f, url: e.target.value }))}
              placeholder="https://... or simulated:lecture"
              className="w-full rounded-lg border border-sh-border bg-white/5 px-3 py-2 text-sm text-sh-heading outline-none"
            />
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-sh-muted">Duration (seconds)</label>
              <input
                type="number"
                value={videoForm.durationSeconds}
                onChange={(e) => setVideoForm((f) => ({ ...f, durationSeconds: Number(e.target.value) }))}
                className="w-full rounded-lg border border-sh-border bg-white/5 px-3 py-2 text-sm text-sh-heading outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-semibold text-sh-muted">Notes</label>
              <input
                value={videoForm.notes}
                onChange={(e) => setVideoForm((f) => ({ ...f, notes: e.target.value }))}
                className="w-full rounded-lg border border-sh-border bg-white/5 px-3 py-2 text-sm text-sh-heading outline-none"
              />
            </div>
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-semibold text-sh-muted">Transcript</label>
            <textarea
              value={videoForm.transcript}
              onChange={(e) => setVideoForm((f) => ({ ...f, transcript: e.target.value }))}
              rows={2}
              className="w-full rounded-lg border border-sh-border bg-white/5 px-3 py-2 text-sm text-sh-heading outline-none"
            />
          </div>
          <ShButton type="submit" size="sm" variant="secondary" className="w-fit" disabled={savingVideo}>
            <Save className="h-4 w-4" />
            {savingVideo ? "Saving…" : "Save Video"}
          </ShButton>
        </form>
      </ShCard>

      <ShCard>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-base font-bold text-sh-heading">Interactive Timeline</h3>
          <span className="text-xs text-sh-muted">{checkpoints.length}/4 checkpoints</span>
        </div>
        <p className="mb-4 text-xs text-sh-muted">
          Click anywhere on the timeline to create a checkpoint at that moment. Click an existing marker to edit it.
        </p>

        <div
          onClick={handleTimelineClick}
          className={cn(
            "relative h-16 w-full rounded-xl border border-sh-border bg-white/5",
            checkpoints.length < 4 && "cursor-pointer"
          )}
        >
          {Array.from({ length: 5 }, (_, i) => (
            <span
              key={i}
              className="absolute top-0 h-full w-px bg-white/5"
              style={{ left: `${(i / 4) * 100}%` }}
            />
          ))}
          {checkpoints.map((cp) => (
            <button
              key={cp.id}
              onClick={(e) => {
                e.stopPropagation();
                setCreatingAt(null);
                setEditingCheckpointId(cp.id);
              }}
              className="absolute top-1/2 flex -translate-y-1/2 -translate-x-1/2 flex-col items-center"
              style={{ left: `${(cp.timestampSeconds / video.durationSeconds) * 100}%` }}
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full sh-gradient-primary text-xs font-bold text-white shadow-lg">
                {cp.order}
              </span>
              <span className="mt-1 whitespace-nowrap text-[10px] text-sh-muted">{formatTime(cp.timestampSeconds)}</span>
            </button>
          ))}
        </div>
        <div className="mt-2 flex justify-between text-[11px] text-sh-muted">
          <span>0:00</span>
          <span>{formatTime(video.durationSeconds)}</span>
        </div>

        {checkpoints.length < 4 && (
          <button
            onClick={() => {
              setEditingCheckpointId(null);
              setCreatingAt(Math.round((checkpoints.length + 1) * (video.durationSeconds / 4)));
            }}
            className="mt-4 flex items-center gap-1.5 text-sm font-semibold text-sh-primary-2"
          >
            <Plus className="h-4 w-4" /> Add checkpoint #{checkpoints.length + 1}
          </button>
        )}

        <div className="mt-4 flex flex-col gap-2">
          {checkpoints.map((cp) => (
            <button
              key={cp.id}
              onClick={() => {
                setCreatingAt(null);
                setEditingCheckpointId(cp.id);
              }}
              className="flex items-center justify-between rounded-lg border border-sh-border px-3 py-2 text-left text-sm hover:bg-white/5"
            >
              <span className="text-sh-heading">
                #{cp.order} · {cp.title || "Untitled checkpoint"}
              </span>
              <span className="text-xs text-sh-muted">{formatTime(cp.timestampSeconds)}</span>
            </button>
          ))}
        </div>
      </ShCard>

      {creatingAt !== null && (
        <CheckpointForm
          initial={emptyCheckpointForm(creatingAt)}
          onSave={handleSaveNewCheckpoint}
          onCancel={() => setCreatingAt(null)}
          saving={saving}
        />
      )}

      {editingCheckpoint && (
        <CheckpointForm
          initial={toFormValue(editingCheckpoint)}
          onSave={(value) => handleUpdateCheckpoint(editingCheckpoint.id, value)}
          onDelete={() => handleDeleteCheckpoint(editingCheckpoint.id)}
          onCancel={() => setEditingCheckpointId(null)}
          saving={saving}
        />
      )}
    </div>
  );
}
