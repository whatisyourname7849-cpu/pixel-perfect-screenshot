import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

import { friendshipLines } from "@/content/birthday";
import { cn } from "@/lib/utils";

import { Reveal, SectionHeading, TerminalLines, useTerminal } from "./primitives";

export function FriendshipTerminal() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -25% 0px" });
  const [loaded, setLoaded] = useState(false);
  const { pos, done } = useTerminal(friendshipLines, loaded, 28);

  useEffect(() => {
    if (!inView) return;
    const id = setTimeout(() => setLoaded(true), 1800);
    return () => clearTimeout(id);
  }, [inView]);

  return (
    <section id="terminal" className="relative mx-auto max-w-4xl px-5 py-24 md:py-36">
      <SectionHeading index="02" label="> ANALYZING FRIENDSHIP HISTORY..." />
      <Reveal>
        <div
          ref={ref}
          className={cn(
            "glass relative overflow-hidden border transition-all duration-1000",
            done ? "border-primary shadow-(--glow-lg)" : "border-primary/25",
          )}
        >
          <div className="flex items-center gap-2 border-b border-border px-4 py-3">
            <span className="size-2.5 rounded-full bg-primary" aria-hidden />
            <span className="size-2.5 rounded-full bg-blood" aria-hidden />
            <span className="size-2.5 rounded-full bg-muted-foreground/40" aria-hidden />
            <span className="ml-3 truncate text-[11px] tracking-[0.3em] text-muted-foreground">
              friendship_analysis.log
            </span>
          </div>

          <div className="flicker min-h-[20rem] p-5 text-sm sm:p-8 sm:text-base md:text-lg">
            {!loaded ? (
              <div className="flex items-center gap-3 text-muted-foreground" role="status">
                <span>LOADING RECORDS</span>
                <span className="flex gap-1.5" aria-hidden>
                  {[0, 1, 2, 3, 4].map((i) => (
                    <motion.span
                      key={i}
                      className="h-3 w-2 bg-primary"
                      animate={{ opacity: [0.15, 1, 0.15] }}
                      transition={{ duration: 0.9, repeat: Infinity, delay: i * 0.12 }}
                    />
                  ))}
                </span>
              </div>
            ) : (
              <TerminalLines lines={friendshipLines} pos={pos} className="space-y-3" />
            )}
          </div>

          {done && (
            <>
              <motion.div
                aria-hidden
                className="pointer-events-none absolute inset-y-0 w-1/3 bg-linear-to-r from-transparent via-primary/35 to-transparent"
                initial={{ left: "-35%" }}
                animate={{ left: "110%" }}
                transition={{ duration: 1.1, ease: "easeInOut" }}
              />
              <motion.p
                className="border-t border-primary/40 bg-primary/10 px-5 py-3 text-xs font-bold tracking-[0.3em] text-primary sm:px-8"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
              >
                ✓ ANALYSIS COMPLETE — NO WEAKNESS FOUND
              </motion.p>
            </>
          )}
        </div>
      </Reveal>
    </section>
  );
}
