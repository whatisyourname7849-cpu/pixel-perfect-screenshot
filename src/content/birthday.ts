/**
 * Everything personal lives here: name, captions, media paths, password and messages.
 * Media files go in public/images, public/gifs and public/videos.
 * A slot whose file is missing shows an "awaiting upload" panel instead.
 */

export const friend = {
  name: "SOVIT",
};

export const bootLines = [
  "> INITIALIZING UNKNOWN SYSTEM...",
  "> CONNECTING TO MEMORY DATABASE...",
  "> SCANNING FRIENDSHIP HISTORY...",
  "> SEARCHING FOR LEGENDARY HUMAN...",
  "> WARNING: EXTRAORDINARY PERSONALITY DETECTED.",
  "> BIRTHDAY PROTOCOL FOUND.",
];

export const hero = {
  label: "SYSTEM ERROR: BIRTHDAY.EXE",
  headline: "THE WORLD WAS NOT READY FOR YOUR EXISTENCE.",
  tagline: "Another year unlocked. Same madness. More memories.",
  status: "STATUS: LEGENDARY HUMAN DETECTED",
};

export const diagnostics = [
  {
    id: "01",
    title: "CHAOS LEVEL",
    status: "UNSTABLE",
    description: "Too much madness detected.",
    level: 97,
  },
  {
    id: "02",
    title: "LOYALTY LEVEL",
    status: "MAXIMUM",
    description: "Rare human. Impossible to replace.",
    level: 100,
  },
  {
    id: "03",
    title: "MAIN CHARACTER ENERGY",
    status: "100%",
    description: "The world is still trying to understand this character.",
    level: 100,
  },
];

export const friendshipLines = [
  "> FRIENDSHIP STATUS: UNBREAKABLE",
  "> TOTAL MEMORIES: TOO MANY TO COUNT",
  "> LAUGHING INCIDENTS: CLASSIFIED",
  "> CRAZY MOMENTS: UNRECOVERABLE",
  "> TRUST LEVEL: INFINITE",
  "> BROTHERHOOD STATUS: PERMANENT",
];

export type Photo = {
  src: string;
  label: string;
  tag: string;
  caption: string;
  /** CSS aspect ratio of the card, e.g. "4 / 5" */
  ratio: string;
};

/** Add more photos by adding entries to this list. */
export const photos: Photo[] = [
  {
    src: "/images/memory-01.jpg",
    label: "MEMORY_001",
    tag: "CLASSIFIED",
    caption: "The day everything got out of hand.",
    ratio: "4 / 5",
  },
  {
    src: "/images/memory-02.jpg",
    label: "MEMORY_002",
    tag: "ARCHIVE_RECOVERED",
    caption: "Nobody remembers who started it.",
    ratio: "4 / 3",
  },
  {
    src: "/images/memory-03.jpg",
    label: "MEMORY_003",
    tag: "FILE_CORRUPTED",
    caption: "Evidence that we were never normal.",
    ratio: "1 / 1",
  },
];

export type Gif = { src: string; title: string; caption: string };

export const gifs: Gif[] = [
  {
    src: "/gifs/moment-01.gif",
    title: "MOMENT_01",
    caption: "On loop forever. As it should be.",
  },
  {
    src: "/gifs/moment-02.gif",
    title: "MOMENT_02",
    caption: "Still funny. Every single time.",
  },
];

export type Video = { src: string; title: string; caption: string; poster?: string };

/** MP4 and WebM both work. */
export const videos: Video[] = [
  {
    src: "/videos/memory-01.mp4",
    title: "TAPE_01 — THE BEGINNING",
    caption: "Where the madness was first recorded.",
  },
  {
    src: "/videos/memory-02.mp4",
    title: "TAPE_02 — NO CONTEXT",
    caption: "Do not ask. Just watch.",
  },
  {
    src: "/videos/memory-03.mp4",
    title: "TAPE_03 — THE GOOD DAYS",
    caption: "Proof that the best days were unplanned.",
  },
];

export type CorruptedFile = {
  id: string;
  title: string;
  description: string;
  message: string;
  photo?: string;
};

export const corruptedFiles: CorruptedFile[] = [
  {
    id: "001",
    title: "THE CHAOS",
    description: "Some moments are too crazy to explain.",
    message:
      "Every bad idea I ever had, you made worse — and somehow that made them the best stories we own.",
  },
  {
    id: "002",
    title: "THE UNFORGETTABLE",
    description: "Some memories never get deleted.",
    message:
      "The late nights, the stupid jokes, the plans that never worked. I would not trade a single one of them.",
  },
  {
    id: "003",
    title: "THE BROTHERHOOD",
    description: "Not everyone becomes family. Some friendships just do.",
    message:
      "You showed up when it mattered and stayed when it was hard. That is not friendship anymore. That is family.",
  },
];

export const secret = {
  password: "brocode",
  message:
    "Brother — I don't say this enough, so the system is saying it for me. Life is louder, funnier and a lot less lonely because you are in it. Thank you for every laugh, every rescue and every time you had my back without being asked. Whatever comes next, I'm on your side. Always.",
};

/** Fun client-side check only — not real security. */
export function isPasswordCorrect(input: string): boolean {
  return input.trim().toLowerCase() === secret.password.toLowerCase();
}

export const finale = {
  warning: "SYSTEM WARNING: TODAY IS NOT AN ORDINARY DAY.",
  headline: "THE WORLD GOT LUCKY THE DAY YOU WERE BORN.",
  button: "[ EXECUTE BIRTHDAY PROTOCOL ]",
  message: "Happy Birthday, Brother. Stay crazy. Stay legendary. And never change.",
  status: "SYSTEM STATUS: FRIENDSHIP PERMANENTLY ACTIVE.",
};
