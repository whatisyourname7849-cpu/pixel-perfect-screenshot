import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { ImageOff, X } from "lucide-react";
import {
  useEffect,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";

import { cn } from "@/lib/utils";

/** Deterministic pseudo-random number in [0, 1): same on server and browser. */
export function rand(n: number): number {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
  return Math.round((x - Math.floor(x)) * 1000) / 1000;
}

/* ---------- typing ---------- */

const LINE_PAUSE = 9;

export function useTerminal(lines: string[], active: boolean, speed = 26) {
  const reduced = useReducedMotion();
  const [pos, setPos] = useState({ line: 0, char: 0 });

  useEffect(() => {
    if (!active) return;
    if (reduced) {
      setPos({ line: lines.length, char: 0 });
      return;
    }
    const id = setInterval(() => {
      setPos((p) => {
        const cur = lines[p.line];
        if (cur === undefined) return p;
        if (p.char < cur.length + LINE_PAUSE) return { line: p.line, char: p.char + 1 };
        return { line: p.line + 1, char: 0 };
      });
    }, speed);
    return () => clearInterval(id);
  }, [active, lines, reduced, speed]);

  const total = lines.reduce((n, l) => n + l.length + LINE_PAUSE, 0);
  const typed =
    lines.slice(0, pos.line).reduce((n, l) => n + l.length + LINE_PAUSE, 0) + pos.char;
  return {
    pos,
    done: pos.line >= lines.length,
    progress: total === 0 ? 1 : Math.min(1, typed / total),
  };
}

export function TerminalLines({
  lines,
  pos,
  highlight,
  className,
}: {
  lines: string[];
  pos: { line: number; char: number };
  highlight?: (line: string) => boolean;
  className?: string;
}) {
  const done = pos.line >= lines.length;
  return (
    <div className={cn("space-y-2", className)} aria-live="polite">
      {lines.map((line, i) => {
        if (i > pos.line) return null;
        const current = i === pos.line;
        const last = i === lines.length - 1;
        return (
          <p
            key={line}
            className={cn(
              "break-words",
              highlight?.(line) ? "text-primary text-glow" : "text-foreground/85",
            )}
          >
            {current ? line.slice(0, pos.char) : line}
            {(current || (done && last)) && <span className="cursor-blink ml-1" aria-hidden />}
          </p>
        );
      })}
    </div>
  );
}

export function Typewriter({
  text,
  active,
  speed = 32,
  className,
  cursor = true,
}: {
  text: string;
  active: boolean;
  speed?: number;
  className?: string;
  cursor?: boolean;
}) {
  const reduced = useReducedMotion();
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;
    if (reduced) {
      setCount(text.length);
      return;
    }
    setCount(0);
    const id = setInterval(() => setCount((c) => Math.min(text.length, c + 1)), speed);
    return () => clearInterval(id);
  }, [active, reduced, speed, text]);

  return (
    <span className={className} aria-label={text}>
      <span aria-hidden>{text.slice(0, count)}</span>
      {cursor && <span className="cursor-blink ml-1" aria-hidden />}
    </span>
  );
}

/* ---------- motion helpers ---------- */

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 48, filter: "blur(14px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function TiltCard({
  children,
  className,
  max = 7,
}: {
  children: ReactNode;
  className?: string;
  max?: number;
}) {
  const reduced = useReducedMotion();
  const rx = useSpring(0, { stiffness: 180, damping: 18 });
  const ry = useSpring(0, { stiffness: 180, damping: 18 });

  const onMove = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (reduced) return;
    const r = e.currentTarget.getBoundingClientRect();
    ry.set(((e.clientX - r.left) / r.width - 0.5) * max * 2);
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * max * 2);
  };
  const onLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.div
      className={className}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
    >
      {children}
    </motion.div>
  );
}

export function MagneticButton({
  children,
  onClick,
  type = "button",
  disabled = false,
  className,
}: {
  children: ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 16 });
  const sy = useSpring(y, { stiffness: 220, damping: 16 });
  const [glitching, setGlitching] = useState(false);

  return (
    <motion.button
      type={type}
      disabled={disabled}
      style={{ x: sx, y: sy }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.97 }}
      onMouseMove={(e) => {
        if (reduced) return;
        const r = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * 0.28);
        y.set((e.clientY - (r.top + r.height / 2)) * 0.28);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
      onClick={() => {
        setGlitching(true);
        setTimeout(() => setGlitching(false), 450);
        onClick?.();
      }}
      className={cn(
        "pulse-glow cursor-pointer border border-primary bg-primary/10 px-7 py-4 text-sm font-bold tracking-[0.25em] text-primary uppercase transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-hidden disabled:cursor-not-allowed disabled:opacity-50 sm:text-base",
        className,
      )}
    >
      <span className={cn("inline-block", glitching && "distort")}>{children}</span>
    </motion.button>
  );
}

export function SectionHeading({
  label,
  subtitle,
  index,
}: {
  label: string;
  subtitle?: string;
  index: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  return (
    <div ref={ref} className="mb-12 max-w-3xl md:mb-16">
      <p className="flicker mb-4 text-xs tracking-[0.4em] text-muted-foreground">
        SECTOR_{index} <span className="text-primary">//</span> ONLINE
      </p>
      <h2 className="min-h-[2.6em] text-xl leading-snug font-bold text-primary text-glow sm:min-h-[1.4em] sm:text-2xl md:text-3xl">
        <Typewriter text={label} active={inView} />
      </h2>
      {subtitle && (
        <motion.p
          className="mt-4 text-base text-muted-foreground md:text-lg"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ delay: 1.2, duration: 1 }}
        >
          “{subtitle}”
        </motion.p>
      )}
    </div>
  );
}

/* ---------- media ---------- */

export function MissingFile({ path, className }: { path: string; className?: string }) {
  return (
    <div
      className={cn(
        "hazard flex h-full w-full flex-col items-center justify-center gap-2 bg-card p-4 text-center",
        className,
      )}
    >
      <ImageOff className="size-7 text-primary" aria-hidden />
      <p className="flicker text-xs font-bold tracking-[0.3em] text-primary">AWAITING UPLOAD</p>
      <p className="text-[11px] break-all text-muted-foreground">{path}</p>
    </div>
  );
}

/** Shows the real file, or an "awaiting upload" panel while the file is missing. */
export function SmartImage({
  src,
  alt,
  className,
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const el = ref.current;
    setFailed(Boolean(el && el.complete && el.naturalWidth === 0));
  }, [src]);

  if (failed) return <MissingFile path={src} {...(className ? { className } : {})} />;
  return (
    <img
      ref={ref}
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

/* ---------- overlays ---------- */

export function Modal({
  open,
  onClose,
  label,
  children,
  onKey,
  fadeToBlack = false,
}: {
  open: boolean;
  onClose: () => void;
  label: string;
  children: ReactNode;
  onKey?: (key: string) => void;
  fadeToBlack?: boolean;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);
  const onKeyRef = useRef(onKey);
  onCloseRef.current = onClose;
  onKeyRef.current = onKey;

  useEffect(() => {
    if (!open) return;
    const prev = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    closeRef.current?.focus();
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCloseRef.current();
      else onKeyRef.current?.(e.key);
    };
    window.addEventListener("keydown", handler);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handler);
      document.body.style.overflow = overflow;
      prev?.focus();
    };
  }, [open]);

  if (typeof document === "undefined") return null;
  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={label}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-background/90 p-4 backdrop-blur-xl sm:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, delay: fadeToBlack ? 0.4 : 0 } }}
          onClick={onClose}
        >
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute top-4 right-4 z-20 flex size-11 cursor-pointer items-center justify-center border border-primary/50 bg-background/70 text-primary transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-hidden"
          >
            <X className="size-5" aria-hidden />
          </button>
          <div className="relative z-10 max-h-full w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            {children}
          </div>
          {fadeToBlack && (
            <motion.div
              aria-hidden
              className="pointer-events-none absolute inset-0 z-30 bg-background"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0 }}
              exit={{ opacity: 1, transition: { duration: 0.4 } }}
            />
          )}
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

/** Short full-screen glitch. Change `fire` to a new number to play it. */
export function ScreenGlitch({ fire }: { fire: number }) {
  if (fire === 0 || typeof document === "undefined") return null;
  return createPortal(
    <div
      key={fire}
      aria-hidden
      className="screen-glitch pointer-events-none fixed inset-0 z-[80]"
    />,
    document.body,
  );
}

/** Red particles flying outward from the centre of the parent. */
export function ParticleBurst({ fire, count = 40 }: { fire: number; count?: number }) {
  if (fire === 0) return null;
  return (
    <div
      key={fire}
      aria-hidden
      className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center"
    >
      {Array.from({ length: count }, (_, i) => {
        const angle = (i / count) * Math.PI * 2 + rand(i) * 0.6;
        const dist = 160 + rand(i + 99) * 460;
        return (
          <motion.span
            key={i}
            className={cn(
              "glow absolute rounded-full",
              i % 5 === 0 ? "size-1 bg-foreground" : "size-1.5 bg-primary",
            )}
            initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
            animate={{
              x: Math.cos(angle) * dist,
              y: Math.sin(angle) * dist,
              opacity: 0,
              scale: 0.2,
            }}
            transition={{ duration: 1.3 + rand(i + 7), ease: "easeOut" }}
          />
        );
      })}
    </div>
  );
}
