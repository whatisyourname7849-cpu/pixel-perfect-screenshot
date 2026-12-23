import { motion, useScroll, useTransform } from "framer-motion";

import { rand } from "./primitives";

const PARTICLES = Array.from({ length: 34 }, (_, i) => ({
  left: `${rand(i) * 100}%`,
  top: `${20 + rand(i + 50) * 90}%`,
  size: 1 + Math.round(rand(i + 100) * 2),
  duration: `${14 + rand(i + 150) * 18}s`,
  delay: `${-rand(i + 200) * 30}s`,
  dx: `${Math.round((rand(i + 250) - 0.5) * 120)}px`,
  white: i % 4 === 0,
}));

/** Fixed layers behind and above the whole site: grid, glows, particles, scanlines, noise. */
export function BackgroundEffects() {
  const { scrollYProgress } = useScroll();
  const gridY = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);
  const glowAY = useTransform(scrollYProgress, [0, 1], ["0%", "45%"]);
  const glowBY = useTransform(scrollYProgress, [0, 1], ["0%", "-60%"]);

  return (
    <>
      <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <motion.div className="grid-lines absolute -inset-y-[15%] inset-x-0" style={{ y: gridY }} />
        <motion.div className="absolute -top-[20vh] -left-[15vw] size-[70vw]" style={{ y: glowAY }}>
          <div className="red-pulse size-full" />
        </motion.div>
        <motion.div
          className="absolute -right-[20vw] top-[60vh] size-[60vw]"
          style={{ y: glowBY }}
        >
          <div className="red-pulse size-full [animation-delay:-4s]" />
        </motion.div>
        {PARTICLES.map((p, i) => (
          <span
            key={i}
            className={p.white ? "particle bg-foreground" : "particle bg-primary glow"}
            style={{
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
              animationDuration: p.duration,
              animationDelay: p.delay,
              ["--dx" as string]: p.dx,
              ["--o" as string]: p.white ? 0.35 : 0.7,
            }}
          />
        ))}
        <div className="screen-flash absolute inset-0" />
      </div>
      <div aria-hidden className="pointer-events-none fixed inset-0 z-[60] overflow-hidden">
        <div className="scanlines absolute inset-0" />
        <div className="scan-sweep absolute inset-x-0 top-0" />
        <div className="noise absolute -inset-[100px]" />
      </div>
    </>
  );
}
