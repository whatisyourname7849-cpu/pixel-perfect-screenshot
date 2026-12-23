import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, useState } from "react";

import { photos } from "@/content/birthday";

import { Modal, SectionHeading, SmartImage, TiltCard } from "./primitives";

const navButton =
  "flex size-11 cursor-pointer items-center justify-center border border-primary/50 bg-background/70 text-primary transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-hidden";

export function MemoryGallery() {
  const [open, setOpen] = useState<number | null>(null);
  const touchX = useRef<number | null>(null);
  const current = open === null ? undefined : photos[open];

  const step = (dir: number) =>
    setOpen((i) => (i === null ? i : (i + dir + photos.length) % photos.length));

  return (
    <section id="photos" className="relative mx-auto max-w-6xl px-5 py-24 md:py-36">
      <SectionHeading
        index="03"
        label="> ACCESSING CLASSIFIED MEMORY DATABASE..."
        subtitle="Some memories are too valuable to be deleted."
      />

      <div className="columns-1 gap-6 sm:columns-2 lg:columns-3">
        {photos.map((photo, i) => (
          <motion.div
            key={photo.src}
            className="mb-6 break-inside-avoid"
            initial={{ opacity: 0, y: 50, filter: "blur(22px)", scale: 1.04 }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)", scale: 1 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ duration: 1.1, delay: (i % 3) * 0.18, ease: [0.16, 1, 0.3, 1] }}
          >
            <TiltCard>
              <button
                type="button"
                onClick={() => setOpen(i)}
                aria-label={`Open ${photo.label}: ${photo.caption}`}
                className="group border-run block w-full cursor-pointer border border-primary/25 bg-card p-2 text-left transition-shadow duration-300 hover:shadow-(--glow-lg) focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-hidden"
              >
                <div className="mb-2 flex items-center justify-between gap-2 px-1 text-[10px] tracking-[0.25em]">
                  <span className="text-muted-foreground">{photo.label}</span>
                  <span className="glitch text-primary" data-text={photo.tag}>
                    {photo.tag}
                  </span>
                </div>
                <motion.div
                  layoutId={`photo-${i}`}
                  className="photo-scan relative overflow-hidden"
                  style={{ aspectRatio: photo.ratio, ["--scan-delay" as string]: `${i * 1.3}s` }}
                >
                  <SmartImage
                    src={photo.src}
                    alt={photo.caption}
                    className="h-full w-full object-cover brightness-75 transition duration-700 group-hover:scale-110 group-hover:brightness-110"
                  />
                  <div
                    aria-hidden
                    className="pointer-events-none absolute inset-0 bg-linear-to-t from-background via-background/10 to-transparent"
                  />
                  <p className="absolute inset-x-0 bottom-0 translate-y-2 p-4 text-sm text-foreground opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 max-md:translate-y-0 max-md:opacity-100">
                    {photo.caption}
                  </p>
                </motion.div>
              </button>
            </TiltCard>
          </motion.div>
        ))}
      </div>

      <Modal
        open={current !== undefined}
        onClose={() => setOpen(null)}
        label="Memory viewer"
        onKey={(key) => {
          if (key === "ArrowRight") step(1);
          if (key === "ArrowLeft") step(-1);
        }}
      >
        {current !== undefined && open !== null && (
          <div
            className="flex flex-col items-center gap-4"
            onTouchStart={(e) => {
              touchX.current = e.touches[0]?.clientX ?? null;
            }}
            onTouchEnd={(e) => {
              const end = e.changedTouches[0]?.clientX;
              if (touchX.current === null || end === undefined) return;
              const dx = end - touchX.current;
              if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
              touchX.current = null;
            }}
          >
            <motion.div
              key={open}
              layoutId={`photo-${open}`}
              className="glow-lg relative w-full max-w-3xl overflow-hidden border border-primary/50"
              style={{ aspectRatio: current.ratio, maxHeight: "68vh" }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <SmartImage
                src={current.src}
                alt={current.caption}
                className="h-full w-full object-contain"
              />
            </motion.div>
            <div className="flex w-full max-w-3xl items-center justify-between gap-4">
              <button type="button" onClick={() => step(-1)} aria-label="Previous memory" className={navButton}>
                <ChevronLeft className="size-5" aria-hidden />
              </button>
              <div className="min-w-0 text-center">
                <p className="text-[11px] tracking-[0.3em] text-primary">
                  {current.label} // {current.tag}
                </p>
                <p className="mt-1 text-sm text-foreground sm:text-base">{current.caption}</p>
              </div>
              <button type="button" onClick={() => step(1)} aria-label="Next memory" className={navButton}>
                <ChevronRight className="size-5" aria-hidden />
              </button>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
