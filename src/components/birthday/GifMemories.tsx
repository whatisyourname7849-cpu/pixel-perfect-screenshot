import { motion } from "framer-motion";
import { useState } from "react";

import { gifs } from "@/content/birthday";
import { cn } from "@/lib/utils";

import { Modal, Reveal, SectionHeading, SmartImage } from "./primitives";

export function GifMemories() {
  const [open, setOpen] = useState<number | null>(null);
  const [glitching, setGlitching] = useState<number | null>(null);
  const current = open === null ? undefined : gifs[open];

  const openGif = (i: number) => {
    setGlitching(i);
    setTimeout(() => {
      setGlitching(null);
      setOpen(i);
    }, 380);
  };

  return (
    <section id="gifs" className="relative mx-auto max-w-6xl px-5 py-24 md:py-36">
      <SectionHeading
        index="04"
        label="> MOTION DETECTED: MEMORIES REPLAYING..."
        subtitle="Some moments deserve to move forever."
      />
      <div className="grid gap-8 sm:grid-cols-2">
        {gifs.map((gif, i) => (
          <Reveal key={gif.src} delay={i * 0.2}>
            <div className="floaty" style={{ animationDelay: `${-i * 2.4}s` }}>
              <button
                type="button"
                onClick={() => openGif(i)}
                aria-label={`Open ${gif.title}: ${gif.caption}`}
                className={cn(
                  "group block w-full cursor-pointer border border-primary/40 bg-card text-left transition-shadow duration-300 hover:shadow-(--glow-lg) focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-hidden",
                  glitching === i && "distort",
                )}
              >
                <div className="relative aspect-video overflow-hidden">
                  <SmartImage
                    src={gif.src}
                    alt={gif.caption}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 bg-linear-to-t from-background/80 to-transparent"
                  />
                  <span className="flicker absolute top-3 left-3 flex items-center gap-2 bg-background/70 px-2 py-1 text-[10px] tracking-[0.3em] text-primary">
                    <span className="size-1.5 rounded-full bg-primary" aria-hidden />
                    REPLAYING
                  </span>
                </div>
                <div className="border-t border-primary/30 p-4">
                  <h3 className="text-sm font-bold tracking-[0.25em] text-primary">{gif.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{gif.caption}</p>
                </div>
              </button>
            </div>
          </Reveal>
        ))}
      </div>

      <Modal open={current !== undefined} onClose={() => setOpen(null)} label="Moment viewer">
        {current !== undefined && (
          <motion.div
            className="mx-auto max-w-3xl"
            initial={{ scale: 0.6, opacity: 0, filter: "blur(16px)" }}
            animate={{ scale: 1, opacity: 1, filter: "blur(0px)" }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="glow-lg aspect-video overflow-hidden border border-primary/50">
              <SmartImage
                src={current.src}
                alt={current.caption}
                className="h-full w-full object-contain"
              />
            </div>
            <p className="mt-4 text-center text-[11px] tracking-[0.3em] text-primary">
              {current.title}
            </p>
            <p className="mt-1 text-center text-sm text-foreground">{current.caption}</p>
          </motion.div>
        )}
      </Modal>
    </section>
  );
}
