import { motion } from "framer-motion";
import { Pause, Play, RotateCcw, Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { videos, type Video } from "@/content/birthday";
import { cn } from "@/lib/utils";

import { MissingFile, Modal, Reveal, SectionHeading } from "./primitives";

const control =
  "flex size-10 shrink-0 cursor-pointer items-center justify-center border border-primary/50 text-primary transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-hidden";

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds)) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

function Player({ video }: { video: Video }) {
  const ref = useRef<HTMLVideoElement>(null);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [failed, setFailed] = useState(false);
  const [controlsShown, setControlsShown] = useState(true);

  // The visitor pressed play to get here, so start right away.
  useEffect(() => {
    ref.current?.play().catch(() => undefined);
    return () => {
      if (hideTimer.current) clearTimeout(hideTimer.current);
    };
  }, []);

  const wake = () => {
    setControlsShown(true);
    if (hideTimer.current) clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => setControlsShown(false), 2600);
  };

  const toggle = () => {
    const el = ref.current;
    if (!el) return;
    if (el.paused) void el.play().catch(() => undefined);
    else el.pause();
  };

  const replay = () => {
    const el = ref.current;
    if (!el) return;
    el.currentTime = 0;
    void el.play().catch(() => undefined);
  };

  return (
    <motion.div
      className="mx-auto w-full max-w-4xl"
      initial={{ scale: 0.7, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <div
        className="pulse-glow relative aspect-video overflow-hidden border border-primary/60 bg-background"
        onMouseMove={wake}
        onTouchStart={wake}
      >
        {failed ? (
          <MissingFile path={video.src} />
        ) : (
          <>
            <video
              ref={ref}
              src={video.src}
              {...(video.poster ? { poster: video.poster } : {})}
              playsInline
              preload="metadata"
              muted={muted}
              className="h-full w-full object-contain"
              onClick={toggle}
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
              onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
              onError={() => setFailed(true)}
            />
            <div
              className={cn(
                "absolute inset-x-0 bottom-0 flex items-center gap-3 bg-linear-to-t from-background to-transparent p-3 pt-10 transition-opacity duration-500 focus-within:opacity-100 sm:p-4 sm:pt-12",
                controlsShown || !playing ? "opacity-100" : "opacity-0",
              )}
            >
              <button type="button" onClick={toggle} aria-label={playing ? "Pause" : "Play"} className={control}>
                {playing ? <Pause className="size-4" aria-hidden /> : <Play className="size-4" aria-hidden />}
              </button>
              <button type="button" onClick={replay} aria-label="Replay" className={control}>
                <RotateCcw className="size-4" aria-hidden />
              </button>
              <input
                type="range"
                aria-label="Video progress"
                min={0}
                max={duration || 0}
                step={0.1}
                value={time}
                onChange={(e) => {
                  const el = ref.current;
                  if (el) el.currentTime = Number(e.target.value);
                }}
                className="h-1 min-w-0 flex-1 cursor-pointer accent-primary"
              />
              <span className="shrink-0 text-[11px] tabular-nums text-muted-foreground">
                {formatTime(time)} / {formatTime(duration)}
              </span>
              <button
                type="button"
                onClick={() => setMuted((m) => !m)}
                aria-label={muted ? "Unmute" : "Mute"}
                className={control}
              >
                {muted ? <VolumeX className="size-4" aria-hidden /> : <Volume2 className="size-4" aria-hidden />}
              </button>
            </div>
          </>
        )}
      </div>
      <p className="mt-4 text-center text-xs font-bold tracking-[0.3em] text-primary">
        {video.title}
      </p>
      <p className="mt-1 text-center text-sm text-foreground">{video.caption}</p>
    </motion.div>
  );
}

export function VideoArchive() {
  const [open, setOpen] = useState<number | null>(null);
  const current = open === null ? undefined : videos[open];

  return (
    <section id="videos" className="relative mx-auto max-w-6xl px-5 py-24 md:py-36">
      <SectionHeading
        index="05"
        label="> VIDEO ARCHIVE: ACCESSING LOST MOMENTS..."
        subtitle="Not everything worth remembering can be captured in a photograph."
      />
      <div className="grid gap-8 md:grid-cols-3">
        {videos.map((video, i) => (
          <Reveal key={video.src} delay={i * 0.18}>
            <button
              type="button"
              onClick={() => setOpen(i)}
              aria-label={`Play ${video.title}`}
              className="group border-run block w-full cursor-pointer border border-primary/25 bg-card text-left transition-shadow duration-300 hover:shadow-(--glow-lg) focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-hidden"
            >
              <div className="relative aspect-video overflow-hidden bg-background">
                {video.poster ? (
                  <img
                    src={video.poster}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                ) : (
                  <div className="grid-lines h-full w-full transition-transform duration-700 group-hover:scale-125" />
                )}
                {/* letterbox bars for the documentary feel */}
                <div aria-hidden className="absolute inset-x-0 top-0 h-[9%] bg-background" />
                <div aria-hidden className="absolute inset-x-0 bottom-0 h-[9%] bg-background" />
                <span className="absolute top-1/2 left-1/2 flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-primary bg-primary/15 text-primary pulse-glow transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <Play className="size-6 translate-x-0.5" aria-hidden />
                </span>
                <span className="absolute top-[14%] left-3 text-[10px] tracking-[0.3em] text-muted-foreground">
                  REC_{String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="border-t border-primary/30 p-4">
                <h3 className="text-xs font-bold tracking-[0.2em] text-primary">{video.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{video.caption}</p>
              </div>
            </button>
          </Reveal>
        ))}
      </div>

      <Modal
        open={current !== undefined}
        onClose={() => setOpen(null)}
        label="Video player"
        fadeToBlack
      >
        {current !== undefined && <Player key={current.src} video={current} />}
      </Modal>
    </section>
  );
}
