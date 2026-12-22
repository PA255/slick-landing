// Generates the illustrated people used in the landing-page scenes into public/avatars/.
// Art: "Notionists" by Zoish (CC0 1.0) via DiceBear — dev dependency only, nothing ships to the browser.
// Run: node scripts/generate-avatars.mjs
import { createAvatar } from "@dicebear/core";
import * as notionists from "@dicebear/notionists";
import { mkdirSync, writeFileSync } from "node:fs";

const OUT = new URL("../public/avatars/", import.meta.url);

// [seed → file name, background]
const AVATARS = [
  // Before Slick: the queue
  ["Sneha", "fbcfe8"],
  ["Aarav", "c7d2fe"],
  ["Vikram", "bae6fd"],
  ["Meera", "fed7aa"],
  ["Isha", "bbf7d0"],
  ["Nisha", "fde68a"],
  // After Slick: checked in
  ["Ananya", "c7d2fe"],
  ["Kabir", "fde68a"],
  ["Arjun", "bbf7d0"],
  ["Neel", "bae6fd"],
];

mkdirSync(OUT, { recursive: true });
for (const [seed, bg] of AVATARS) {
  const svg = createAvatar(notionists, { seed, backgroundColor: [bg], backgroundType: ["solid"] }).toString();
  writeFileSync(new URL(`${seed.toLowerCase()}.svg`, OUT), svg);
}
console.log(`wrote ${AVATARS.length} avatars to public/avatars/`);
