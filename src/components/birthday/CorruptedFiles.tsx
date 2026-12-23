import { AnimatePresence, motion } from "framer-motion";
import { FileWarning } from "lucide-react";
import { useState } from "react";

import { corruptedFiles } from "@/content/birthday";
import { cn } from "@/lib/utils";

import { Reveal, SectionHeading, SmartImage, TiltCard } from "./primitives";

export function CorruptedFiles() {
  const [open, setOpen] = useState<string | null>(null);
  const [glitching, setGlitching] = useState<string | null>(null);

  const toggle = (id: string) => {
    setGlitching(id);
    setTimeout(() => setGlitching(null), 450);
    setOpen((cur) => (cur === id ? null : id));
  };

  return (
    <section id="files" className="relative mx-auto max-w-6xl px-5 py-24 md:py-36">
      <SectionHeading
        index="06"
        label="> CORRUPTED MEMORY FILES FOUND..."
        subtitle="Open at your own risk."
      />
      <div className="grid items-start gap-6 md:grid-cols-3">
        {corruptedFiles.map((file, i) => {
          const expanded = open === file.id;
          return (
            <Reveal key={file.id} delay={i * 0.22}>
              <div className="floaty" style={{ animationDelay: `${-i * 2}s` }}>
                <TiltCard max={5}>
                  <button
                    type="button"
                    onClick={() => toggle(file.id)}
                    aria-expanded={expanded}
                    className={cn(
                      "border-run glass block w-full cursor-pointer border p-6 text-left transition-shadow duration-300 hover:shadow-(--glow-lg) focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-hidden md:p-8",
                      expanded ? "border-primary shadow-(--glow-lg)" : "border-primary/20",
                      glitching === file.id && "distort",
                    )}
                  >
                    <div className="mb-6 flex items-center justify-between text-[11px] tracking-[0.3em]">
                      <span className="text-primary">FILE {file.id}</span>
                      <FileWarning className="flicker size-5 text-primary" aria-hidden />
                    </div>
                    <h3 className="font-display text-xl font-extrabold">{file.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                      {file.description}
                    </p>
                    <p className="mt-6 text-[11px] tracking-[0.3em] text-primary">
                      {expanded ? "[ CLOSE FILE ]" : "[ RECOVER FILE ]"}
                    </p>
                    <AnimatePresence initial={false}>
                      {expanded && (
                        <motion.div
                          className="overflow-hidden"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                        >
                          <div className="mt-6 border-t border-primary/30 pt-6">
                            {file.photo && (
                              <div className="mb-5 aspect-video overflow-hidden border border-primary/30">
                                <SmartImage
                                  src={file.photo}
                                  alt={file.title}
                                  className="h-full w-full object-cover"
                                />
                              </div>
                            )}
                            <p className="text-sm leading-relaxed text-foreground">{file.message}</p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </button>
                </TiltCard>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
