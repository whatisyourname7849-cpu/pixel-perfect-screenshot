import { motion } from "framer-motion";
import { useEffect, useState } from "react";

import { bootLines } from "@/content/birthday";
import { cn } from "@/lib/utils";

import { MagneticButton, ScreenGlitch, TerminalLines, useTerminal } from "./primitives";

export function BootScreen({ onDone }: { onDone: () => void }) {
  const [started, setStarted] = useState(false);
  const [exiting, setExiting] = useState(false);
  const { pos, done, progress } = useTerminal(bootLines, started, 30);
  const detected = pos.line >= bootLines.length - 1;

  // A beat of pure black with only the cursor before the system wakes up.
  useEffect(() => {
    const id = setTimeout(() => setStarted(true), 1200);
    return () => clearTimeout(id);
  }, []);

  const launch = () => {
    if (exiting) return;
    setExiting(true);
    setTimeout(onDone, 1100);
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-background px-6"
      exit={{ opacity: 0, filter: "blur(18px)", scale: 1.06 }}
      transition={{ duration: 0.8 }}
    >
      <div
        key={detected ? "detected" : "idle"}
        className={cn("w-full max-w-2xl", (detected || exiting) && "distort")}
      >
        <p className="mb-6 text-[11px] tracking-[0.4em] text-muted-foreground">
          UNKNOWN_SYSTEM v0.0.1
        </p>
        <div className="min-h-[15rem] text-sm sm:text-base">
          {started ? (
            <TerminalLines
              lines={bootLines}
              pos={pos}
              highlight={(l) => l.includes("WARNING") || l.includes("FOUND")}
            />
          ) : (
            <span className="cursor-blink" role="img" aria-label="System waiting" />
          )}
        </div>

        <div
          className="mt-8 h-px w-full bg-border"
          role="progressbar"
          aria-label="System boot progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress * 100)}
        >
          <div
            className="glow h-full bg-primary transition-[width] duration-150"
            style={{ width: `${progress * 100}%` }}
          />
        </div>
        <p className="mt-2 text-right text-[11px] tracking-widest text-muted-foreground">
          {Math.round(progress * 100)}%
        </p>

        <div className="mt-10 flex min-h-20 justify-center">
          {done && (
            <motion.div
              initial={{ opacity: 0, scale: 0.8, filter: "blur(10px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              transition={{ duration: 0.7, delay: 0.3 }}
            >
              <MagneticButton onClick={launch}>[ INITIALIZE SYSTEM ]</MagneticButton>
            </motion.div>
          )}
        </div>
      </div>

      {!done && (
        <button
          type="button"
          onClick={launch}
          className="absolute right-5 bottom-5 cursor-pointer text-[11px] tracking-[0.3em] text-muted-foreground transition-colors hover:text-primary focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-hidden"
        >
          SKIP &gt;&gt;
        </button>
      )}

      {/* Brief red flash when the birthday is detected */}
      {detected && (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-primary"
          initial={{ opacity: 0.35 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 0.9 }}
        />
      )}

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
