import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

import { finale } from "@/content/birthday";
import { cn } from "@/lib/utils";

import { MagneticButton, ParticleBurst, ScreenGlitch, Typewriter } from "./primitives";

export function FinalReveal() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -30% 0px" });
  const [executed, setExecuted] = useState(false);
  const [fire, setFire] = useState(0);
  const words = finale.headline.split(" ");

  const execute = () => {
    setFire((f) => f + 1);
    setTimeout(() => setExecuted(true), 650);
  };

  return (
    <section
      id="final"
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-5 py-32"
    >
      <motion.div
        aria-hidden
        className="red-pulse pointer-events-none absolute top-1/2 left-1/2 size-[120vmin] -translate-x-1/2 -translate-y-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: inView ? 1 : 0 }}
        transition={{ duration: 3 }}
      />
      <ScreenGlitch fire={fire} />

      <div
        ref={ref}
        key={fire}
        className={cn("relative z-10 w-full max-w-5xl text-center", fire > 0 && "shake")}
      >
        <ParticleBurst fire={fire} count={60} />

        <motion.p
          className="flicker mb-10 text-xs font-bold tracking-[0.3em] text-primary sm:text-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: inView ? 1 : 0 }}
          transition={{ duration: 1 }}
        >
          {finale.warning}
        </motion.p>

        <h2
          className="glitch font-display text-3xl leading-tight font-black text-balance text-glow sm:text-5xl md:text-6xl"
          data-text={finale.headline}
          aria-label={finale.headline}
        >
          {words.map((word, i) => (
            <motion.span
              key={i}
              aria-hidden
              className="mr-[0.3em] inline-block"
              initial={{ opacity: 0, y: 40, filter: "blur(14px)" }}
              animate={
                inView || fire > 0
                  ? { opacity: 1, y: 0, filter: "blur(0px)" }
                  : { opacity: 0, y: 40, filter: "blur(14px)" }
              }
              transition={{ duration: 0.8, delay: fire > 0 ? 0 : 1 + i * 0.22 }}
            >
              {word}
            </motion.span>
          ))}
        </h2>

        <div className="mt-14 flex min-h-56 flex-col items-center justify-start">
          {!executed ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView || fire > 0 ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.8, delay: fire > 0 ? 0 : 1 + words.length * 0.22 + 0.4 }}
            >
              <MagneticButton onClick={execute} disabled={fire > 0}>
                {finale.button}
              </MagneticButton>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 1.15, filter: "blur(16px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              transition={{ duration: 1 }}
              className="max-w-3xl"
            >
              <p className="font-display text-xl leading-relaxed font-extrabold text-primary text-glow sm:text-3xl">
                <Typewriter text={finale.message} active speed={55} cursor={false} />
              </p>
              <motion.p
                className="mt-12 text-xs tracking-[0.3em] text-muted-foreground sm:text-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: finale.message.length * 0.055 + 0.6, duration: 1 }}
              >
                {finale.status}
                <span className="cursor-blink ml-2" aria-hidden />
              </motion.p>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
