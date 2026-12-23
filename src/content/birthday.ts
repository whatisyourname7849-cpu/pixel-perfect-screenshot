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
  headline: "HAPPY BIRTHDAY",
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
    title: "TRUST LEVEL",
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
    src: "/images/memory-01.png",
    label: "MEMORY_001",
    tag: "CLASSIFIED",
    caption: "The day everything got out of hand.",
    ratio: "4 / 5",
  },
  {
    src: "/images/memory2.png?v=2",
    label: "MEMORY_002",
    tag: "ARCHIVE_RECOVERED",
    caption: "Nobody remembers who started it.",
    ratio: "4 / 3",
  },
  {
    src: "/images/memory-03.jpeg",
    label: "MEMORY_003",
    tag: "FILE_CORRUPTED",
    caption: "Evidence that we were never normal.",
    ratio: "1 / 1",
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
  button: "[ EXECUTE BIRTHDAY PROTOCOL ]",
  message: "Happy Birthday, Brother. Stay crazy. Stay legendary. And never change.",
  status: "SYSTEM STATUS: FRIENDSHIP PERMANENTLY ACTIVE.",
};
