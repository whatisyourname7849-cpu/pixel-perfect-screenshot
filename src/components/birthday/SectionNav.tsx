import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

const SECTIONS = [
  { id: "hero", label: "Main character" },
  { id: "diagnostics", label: "Diagnostics" },
  { id: "terminal", label: "Friendship terminal" },
  { id: "photos", label: "Photo archive" },
  { id: "gifs", label: "Moving memories" },
  { id: "videos", label: "Video archive" },
  { id: "files", label: "Corrupted files" },
  { id: "secret", label: "Secret message" },
  { id: "final", label: "System override" },
];

/** Small dots on the right edge showing where you are in the story. */
export function SectionNav() {
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    for (const s of SECTIONS) {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Sections"
      className="fixed top-1/2 right-4 z-40 hidden -translate-y-1/2 flex-col gap-3 md:flex"
    >
      {SECTIONS.map((s) => (
        <a
          key={s.id}
          href={`#${s.id}`}
          aria-label={s.label}
          aria-current={active === s.id ? "true" : undefined}
          className="group flex size-4 items-center justify-center focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-hidden"
        >
          <span
            className={cn(
              "block transition-all duration-500",
              active === s.id
                ? "glow h-4 w-0.5 bg-primary"
                : "size-1 rounded-full bg-muted-foreground/50 group-hover:bg-primary",
            )}
          />
        </a>
      ))}
    </nav>
  );
}
