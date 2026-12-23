import { motion } from "framer-motion";
import { Lock, LockOpen } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";

import { isPasswordCorrect, secret } from "@/content/birthday";
import { cn } from "@/lib/utils";

import {
  MagneticButton,
  ParticleBurst,
  rand,
  Reveal,
  ScreenGlitch,
  SectionHeading,
  Typewriter,
} from "./primitives";

const GLYPHS = "#%&@$*+=<>/\\01XZ";
const CIPHER = Array.from({ length: 220 }, (_, i) =>
  i % 9 === 8 ? " " : GLYPHS.charAt(Math.floor(rand(i + 400) * GLYPHS.length)),
).join("");

type Phase = "locked" | "decrypting" | "denied" | "granted";

export function SecretMessage() {
  const [value, setValue] = useState("");
  const [phase, setPhase] = useState<Phase>("locked");
  const [progress, setProgress] = useState(0);
  const [burst, setBurst] = useState(0);

  useEffect(() => {
    if (phase !== "decrypting") return;
    setProgress(0);
    const id = setInterval(() => {
      setProgress((p) => Math.min(100, p + 4));
    }, 60);
    return () => clearInterval(id);
  }, [phase]);

  useEffect(() => {
    if (phase !== "decrypting" || progress < 100) return;
    if (isPasswordCorrect(value)) {
      setPhase("granted");
      setBurst((b) => b + 1);
    } else {
      setPhase("denied");
    }
  }, [phase, progress, value]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (phase === "decrypting" || phase === "granted") return;
    setPhase("decrypting");
  };

  const granted = phase === "granted";

  return (
    <section id="secret" className="relative mx-auto max-w-3xl px-5 py-24 md:py-36">
      <SectionHeading index="07" label="> ENCRYPTED MESSAGE DETECTED" />
      <Reveal>
        <div
          className={cn(
            "glass relative overflow-hidden border p-6 transition-all duration-700 md:p-10",
            granted ? "border-primary shadow-(--glow-lg)" : "border-primary/25",
            phase === "denied" && "shake",
          )}
        >
          <ParticleBurst fire={burst} />
          <ScreenGlitch fire={burst} />

          <div className="mb-6 flex items-center gap-3 text-xs tracking-[0.3em] text-primary">
            {granted ? (
              <LockOpen className="size-5" aria-hidden />
            ) : (
              <Lock className="flicker size-5" aria-hidden />
            )}
            {granted ? "MESSAGE DECRYPTED" : "ACCESS RESTRICTED"}
          </div>

          {granted ? (
            <motion.p
              className="text-base leading-loose text-foreground md:text-lg"
              initial={{ opacity: 0, filter: "blur(10px)" }}
              animate={{ opacity: 1, filter: "blur(0px)" }}
              transition={{ duration: 0.8 }}
            >
              <Typewriter text={secret.message} active speed={28} />
            </motion.p>
          ) : (
            <>
              <p
                aria-hidden
                className={cn(
                  "mb-8 text-sm leading-loose break-all text-muted-foreground/60 select-none",
                  phase === "decrypting" && "distort text-primary/70",
                )}
              >
                {CIPHER}
              </p>

              <form onSubmit={submit} className="flex flex-col gap-4 sm:flex-row sm:items-stretch">
                <label className="flex min-w-0 flex-1 items-center gap-3 border border-primary/40 bg-background/60 px-4 py-3 focus-within:border-primary focus-within:shadow-(--glow-sm)">
                  <span className="shrink-0 text-primary" aria-hidden>
                    &gt;
                  </span>
                  <span className="sr-only">Password</span>
                  <input
                    type="password"
                    value={value}
                    onChange={(e) => {
                      setValue(e.target.value);
                      if (phase === "denied") setPhase("locked");
                    }}
                    placeholder="ENTER PASSWORD"
                    autoComplete="off"
                    disabled={phase === "decrypting"}
                    className="min-w-0 flex-1 bg-transparent tracking-[0.3em] text-foreground caret-primary placeholder:text-muted-foreground/50 focus:outline-hidden"
                  />
                  {value === "" && <span className="cursor-blink shrink-0" aria-hidden />}
                </label>
                <MagneticButton type="submit" disabled={phase === "decrypting"}>
                  UNLOCK
                </MagneticButton>
              </form>

              <div className="mt-6 min-h-12 text-sm" aria-live="assertive">
                {phase === "decrypting" && (
                  <div>
                    <p className="mb-2 tracking-[0.2em] text-muted-foreground">
                      DECRYPTING... {progress}%
                    </p>
                    <div className="h-1 w-full bg-border">
                      <div className="glow h-full bg-primary" style={{ width: `${progress}%` }} />
                    </div>
                  </div>
                )}
                {phase === "denied" && (
                  <p className="font-bold tracking-[0.15em] text-primary text-glow" role="alert">
                    &gt; ERROR: ACCESS DENIED. WRONG PASSWORD. ONLY A REAL BROTHER KNOWS THE CODE.
                  </p>
                )}
              </div>
            </>
          )}
        </div>
      </Reveal>
    </section>
  );
}
