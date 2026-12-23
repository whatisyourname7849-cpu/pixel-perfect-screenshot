import { animate, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

import { diagnostics } from "@/content/birthday";

import { Reveal, SectionHeading, TiltCard } from "./primitives";

function DiagnosticCard({ item }: { item: (typeof diagnostics)[number] }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const [value, setValue] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, item.level, {
      duration: 2.2,
      delay: 0.5,
      ease: "easeOut",
      onUpdate: (v) => setValue(Math.round(v)),
      onComplete: () => setDone(true),
    });
    return () => controls.stop();
  }, [inView, item.level]);

  return (
    <TiltCard className="h-full">
      <div
        ref={ref}
        className="group border-run glass h-full border border-primary/20 p-6 transition-shadow duration-300 hover:shadow-(--glow-lg) md:p-8"
      >
        <div className="mb-8 flex items-center justify-between text-[11px] tracking-[0.3em] text-muted-foreground">
          <span>CARD_{item.id}</span>
          <span className="flex items-center gap-2">
            <span className="flicker glow size-2 rounded-full bg-primary" aria-hidden />
            {done ? "LOCKED" : "SCANNING"}
          </span>
        </div>
        <h3
          className="glitch glitch-hover font-display text-lg font-extrabold md:text-xl"
          data-text={item.title}
        >
          {item.title}
        </h3>
        <p
          className="mt-5 font-display text-3xl font-black text-primary text-glow md:text-4xl"
          aria-live="polite"
        >
          {done ? item.status : `${value}%`}
        </p>
        <div className="mt-5 h-1 w-full bg-border" aria-hidden>
          <div className="glow h-full bg-primary" style={{ width: `${value}%` }} />
        </div>
        <p className="mt-6 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
      </div>
    </TiltCard>
  );
}

export function Diagnostics() {
  return (
    <section id="diagnostics" className="relative mx-auto max-w-6xl px-5 py-24 md:py-36">
      <SectionHeading index="01" label="> RUNNING SYSTEM DIAGNOSTICS..." />
      <div className="grid gap-6 md:grid-cols-3">
        {diagnostics.map((item, i) => (
          <Reveal key={item.id} delay={i * 0.2} className="h-full">
            <DiagnosticCard item={item} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
