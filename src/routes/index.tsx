import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence, motion, MotionConfig } from "framer-motion";
import { useState } from "react";

import { BackgroundEffects } from "@/components/birthday/BackgroundEffects";
import { BootScreen } from "@/components/birthday/BootScreen";
import { CorruptedFiles } from "@/components/birthday/CorruptedFiles";
import { Diagnostics } from "@/components/birthday/Diagnostics";
import { FinalReveal } from "@/components/birthday/FinalReveal";
import { FriendshipTerminal } from "@/components/birthday/FriendshipTerminal";
import { GifMemories } from "@/components/birthday/GifMemories";
import { Hero } from "@/components/birthday/Hero";
import { MemoryGallery } from "@/components/birthday/MemoryGallery";
import { SecretMessage } from "@/components/birthday/SecretMessage";
import { SectionNav } from "@/components/birthday/SectionNav";
import { VideoArchive } from "@/components/birthday/VideoArchive";

const title = "SYSTEM ERROR — BIRTHDAY.EXE";
const description =
  "A classified birthday transmission: a secret system has detected a legendary human.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [booted, setBooted] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <BackgroundEffects />
      <AnimatePresence>
        {!booted && <BootScreen key="boot" onDone={() => setBooted(true)} />}
      </AnimatePresence>
      {booted && (
        <>
          <SectionNav />
          <motion.main
            className="relative z-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.4 }}
          >
            <Hero />
            <Diagnostics />
            <FriendshipTerminal />
            <MemoryGallery />
            <GifMemories />
            <VideoArchive />
            <CorruptedFiles />
            <SecretMessage />
            <FinalReveal />
          </motion.main>
        </>
      )}
    </MotionConfig>
  );
}
