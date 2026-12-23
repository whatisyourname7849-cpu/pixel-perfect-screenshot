import { motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

import { ScreenGlitch } from "./primitives";

export function BootScreen({ onDone }: { onDone: () => void }) {
  const [exiting, setExiting] = useState(false);
  const [progress, setProgress] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const fallbackTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const launch = () => {
    if (exiting) return;
    setExiting(true);
    if (fallbackTimerRef.current) clearTimeout(fallbackTimerRef.current);
    videoRef.current?.pause();
    setTimeout(onDone, 1100);
  };

  useEffect(() => {
    fallbackTimerRef.current = setTimeout(launch, 20000);
    return () => {
      if (fallbackTimerRef.current) clearTimeout(fallbackTimerRef.current);
    };
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-background px-6"
      exit={{ opacity: 0, filter: "blur(18px)", scale: 1.06 }}
      transition={{ duration: 0.8 }}
    >
      <video
        ref={videoRef}
        src="/videos/opening.mp4?v=20261223"
        muted
        playsInline
        autoPlay
        preload="auto"
        className={cn(
          "h-full w-full object-contain transition-opacity duration-700",
          exiting ? "opacity-30" : "opacity-100",
        )}
        onEnded={launch}
        onError={launch}
        onTimeUpdate={(event) => {
          const video = event.currentTarget;
          const nextProgress = video.duration ? (video.currentTime / video.duration) * 100 : 0;
          setProgress(nextProgress);
        }}
      />

      <button
        type="button"
        onClick={launch}
        className="absolute right-5 bottom-5 z-20 cursor-pointer border border-primary/40 bg-background/70 px-3 py-2 text-[11px] tracking-[0.3em] text-primary backdrop-blur-sm transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-hidden"
      >
        SKIP &gt;&gt;
      </button>

      <div className="absolute inset-x-0 bottom-0 z-10 h-1 bg-background/50">
        <div
          className="glow h-full bg-primary transition-[width] duration-150"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Red light spreading across the screen on launch */}
      {exiting && (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute top-1/2 left-1/2 size-[40vmax] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary blur-3xl"
          initial={{ scale: 0, opacity: 0.9 }}
          animate={{ scale: 5, opacity: 0.55 }}
          transition={{ duration: 1.1, ease: "easeIn" }}
        />
      )}
      <ScreenGlitch fire={exiting ? 1 : 0} />
    </motion.div>
  );
}
