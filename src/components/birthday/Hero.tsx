import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useRef } from "react";

import { friend, hero } from "@/content/birthday";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const nameY = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-25%"]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const words = hero.headline.split(" ");
  let charIndex = 0;

  return (
    <section
      id="hero"
      ref={ref}
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-5 py-24 text-center"
    >
      <motion.div style={{ y: textY, opacity: fade }} className="relative z-10 w-full max-w-5xl">
        <motion.p
          className="flicker mb-8 inline-flex items-center gap-3 border border-primary/40 bg-primary/5 px-4 py-2 text-[11px] tracking-[0.35em] text-primary sm:text-xs"
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <span className="glow size-1.5 rounded-full bg-primary" aria-hidden />
          {hero.label}
        </motion.p>

        <h1
          className="glitch font-display text-2xl leading-tight font-extrabold text-balance sm:text-4xl md:text-5xl"
          data-text={hero.headline}
          aria-label={hero.headline}
        >
          {words.map((word, w) => (
            <span key={w} className="inline-block whitespace-nowrap" aria-hidden>
              {word.split("").map((ch) => {
                const i = charIndex++;
                return (
                  <motion.span
                    key={i}
                    className="inline-block"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.25, delay: 0.7 + i * 0.035 }}
                  >
                    {ch}
                  </motion.span>
                );
              })}
              {w < words.length - 1 && <span className="inline-block">&nbsp;</span>}
            </span>
          ))}
        </h1>
      </motion.div>

      <motion.div
        style={{ y: nameY, opacity: fade }}
        className="relative z-10 my-8 w-full sm:my-10"
      >
        <div aria-hidden className="beam absolute inset-x-0 top-1/2 h-2/3 -translate-y-1/2" />
        <p
          className="glitch relative font-display text-[19vw] leading-none font-black tracking-tight text-foreground text-glow lg:text-[15rem]"
          data-text={friend.name}
          aria-label={friend.name}
          style={{ perspective: 800 }}
        >
          {friend.name.split("").map((ch, i) => (
            <motion.span
              key={i}
              aria-hidden
              className="inline-block"
              initial={{ opacity: 0, y: 90, rotateX: -80, filter: "blur(16px)" }}
              animate={{ opacity: 1, y: 0, rotateX: 0, filter: "blur(0px)" }}
              transition={{ duration: 1, delay: 2.4 + i * 0.16, ease: [0.16, 1, 0.3, 1] }}
            >
              {ch}
            </motion.span>
          ))}
        </p>
      </motion.div>

      <motion.div
        style={{ opacity: fade }}
        className="relative z-10 space-y-5"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2, delay: 3.6 }}
      >
        <p className="text-sm text-muted-foreground sm:text-lg">{hero.tagline}</p>
        <p className="text-xs font-bold tracking-[0.3em] text-primary sm:text-sm">
          {hero.status}
          <span className="cursor-blink ml-2" aria-hidden />
        </p>
      </motion.div>

      <motion.a
        href="#diagnostics"
        aria-label="Scroll to system diagnostics"
        className="absolute bottom-8 z-10 flex flex-col items-center gap-1 text-[10px] tracking-[0.4em] text-muted-foreground transition-colors hover:text-primary focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 4.2, duration: 1 }}
      >
        SCROLL
        <motion.span
          animate={{ y: [0, 9, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown className="size-5 text-primary" aria-hidden />
        </motion.span>
      </motion.a>
    </section>
  );
}
