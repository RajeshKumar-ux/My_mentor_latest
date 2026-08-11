"use client";

import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";
import { Maximize, Pause, Play, Sparkles, Volume2, VolumeX } from "lucide-react";
import { cn } from "@/lib/utils";

export type VideoPanelHandle = {
  play: () => void;
  pause: () => void;
  seekTo: (seconds: number) => void;
  getCurrentTime: () => number;
};

export type VideoCheckpointMarker = {
  id: string;
  timestampSeconds: number;
  status: "locked" | "current" | "completed";
};

function formatTime(seconds: number) {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

/**
 * `src` starting with "simulated:" drives a timer-based placeholder instead
 * of a real <video> element — used by seed data since this environment's
 * egress policy blocks every external video CDN, so there is no reliably
 * reachable lecture video to test real playback against. Any real,
 * browser-reachable MP4/HLS URL (as uploaded via the Admin Video Builder)
 * plays natively through the same component and gating logic.
 */
const SIMULATED_PREFIX = "simulated:";

export const VideoPanel = forwardRef<
  VideoPanelHandle,
  {
    src: string;
    durationSeconds: number;
    title: string;
    markers: VideoCheckpointMarker[];
    maxSeekableSeconds: number;
    onTimeUpdate: (t: number) => void;
    onLoadedMetadata: (duration: number) => void;
    onEnded: () => void;
    onPlayStateChange: (playing: boolean) => void;
  }
>(function VideoPanel(
  { src, durationSeconds, title, markers, maxSeekableSeconds, onTimeUpdate, onLoadedMetadata, onEnded, onPlayStateChange },
  ref
) {
  const isSimulated = src.startsWith(SIMULATED_PREFIX);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(isSimulated ? durationSeconds : 0);
  const [muted, setMuted] = useState(true);

  useImperativeHandle(ref, () => ({
    play: () => {
      if (isSimulated) setPlaying(true);
      else videoRef.current?.play();
    },
    pause: () => {
      if (isSimulated) setPlaying(false);
      else videoRef.current?.pause();
    },
    seekTo: (seconds: number) => {
      if (isSimulated) setCurrent(seconds);
      else if (videoRef.current) videoRef.current.currentTime = seconds;
    },
    getCurrentTime: () => (isSimulated ? current : (videoRef.current?.currentTime ?? 0)),
  }));

  useEffect(() => {
    onPlayStateChange(playing);
  }, [playing, onPlayStateChange]);

  useEffect(() => {
    if (!isSimulated) onLoadedMetadata(durationSeconds);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Simulated playback clock
  useEffect(() => {
    if (!isSimulated || !playing) return;
    const interval = setInterval(() => {
      setCurrent((prev) => {
        const next = prev + 0.25;
        if (next >= duration) {
          setPlaying(false);
          onEnded();
          return duration;
        }
        onTimeUpdate(next);
        return next;
      });
    }, 250);
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isSimulated, playing, duration]);

  function handleSeekBarClick(e: React.MouseEvent<HTMLDivElement>) {
    if (!duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const fraction = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const target = Math.min(fraction * duration, maxSeekableSeconds);
    if (isSimulated) {
      setCurrent(target);
      onTimeUpdate(target);
    } else if (videoRef.current) {
      videoRef.current.currentTime = target;
    }
  }

  const seekableFraction = duration ? Math.min(100, (maxSeekableSeconds / duration) * 100) : 100;
  const progressFraction = duration ? (current / duration) * 100 : 0;

  return (
    <div className="flex h-full flex-col bg-black">
      <div className="relative flex-1 bg-black">
        {isSimulated ? (
          <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#0a0e1a] via-[#161b34] to-[#0a0e1a]">
            <div className="absolute inset-0 opacity-30 [background-image:radial-gradient(circle_at_20%_20%,rgba(99,102,241,0.4),transparent_40%),radial-gradient(circle_at_80%_70%,rgba(34,211,238,0.35),transparent_40%)]" />
            <div className="relative flex flex-col items-center gap-3 text-center">
              <div
                className={cn(
                  "flex h-16 w-16 items-center justify-center rounded-2xl sh-gradient-primary shadow-[0_0_40px_rgba(99,102,241,0.5)] transition-transform",
                  playing && "animate-pulse"
                )}
              >
                <Sparkles className="h-8 w-8 text-white" />
              </div>
              <p className="max-w-xs px-6 text-sm font-semibold text-white/90">{title}</p>
              <p className="text-xs text-white/50">Lecture video placeholder — Digipin Academy</p>
            </div>
          </div>
        ) : (
          <video
            ref={videoRef}
            src={src}
            muted={muted}
            playsInline
            className="h-full w-full object-contain"
            onTimeUpdate={(e) => {
              const t = e.currentTarget.currentTime;
              setCurrent(t);
              onTimeUpdate(t);
            }}
            onLoadedMetadata={(e) => {
              setDuration(e.currentTarget.duration);
              onLoadedMetadata(e.currentTarget.duration);
            }}
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onEnded={() => {
              setPlaying(false);
              onEnded();
            }}
          />
        )}
        {!playing && (
          <button
            onClick={() => (isSimulated ? setPlaying(true) : videoRef.current?.play())}
            aria-label="Play video"
            className="absolute inset-0 flex items-center justify-center bg-black/30 transition hover:bg-black/40"
          >
            <span className="flex h-16 w-16 items-center justify-center rounded-full sh-gradient-primary shadow-lg">
              <Play className="ml-1 h-7 w-7 fill-white text-white" />
            </span>
          </button>
        )}
      </div>

      <div className="border-t border-white/10 bg-sh-card/80 px-4 py-3 backdrop-blur">
        <div
          role="slider"
          aria-label="Video progress"
          aria-valuemin={0}
          aria-valuemax={duration}
          aria-valuenow={current}
          tabIndex={0}
          onClick={handleSeekBarClick}
          className="relative mb-2.5 h-2.5 w-full cursor-pointer rounded-full bg-white/10"
        >
          <div
            className="absolute h-full rounded-full bg-white/15"
            style={{ width: `${seekableFraction}%` }}
          />
          <div
            className="absolute h-full rounded-full sh-gradient-primary"
            style={{ width: `${progressFraction}%` }}
          />
          {markers.map((m) => (
            <div
              key={m.id}
              className={cn(
                "absolute top-1/2 h-3 w-3 -translate-y-1/2 -translate-x-1/2 rounded-full border-2 border-sh-bg",
                m.status === "completed" && "bg-sh-success",
                m.status === "current" && "bg-sh-primary-2 animate-pulse",
                m.status === "locked" && "bg-sh-muted"
              )}
              style={{ left: `${duration ? (m.timestampSeconds / duration) * 100 : 0}%` }}
              title={formatTime(m.timestampSeconds)}
            />
          ))}
        </div>

        <div className="flex items-center justify-between text-xs text-sh-muted">
          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                if (isSimulated) {
                  setPlaying((p) => !p);
                } else if (playing) {
                  videoRef.current?.pause();
                } else {
                  videoRef.current?.play();
                }
              }}
              aria-label={playing ? "Pause" : "Play"}
              className="text-sh-heading"
            >
              {playing ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5" />}
            </button>
            {!isSimulated && (
              <button
                onClick={() => setMuted((m) => !m)}
                aria-label={muted ? "Unmute" : "Mute"}
                className="text-sh-heading"
              >
                {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              </button>
            )}
            <span>
              {formatTime(current)} / {formatTime(duration)}
            </span>
          </div>
          <Maximize className="h-4 w-4" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
});
