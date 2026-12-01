// The Useless Invention Pitch Tank — entry program (Node 22, stdlib only).
// Writes one pitch line, 200 characters or fewer, to /output/entry.txt
// and validates the competition gate: 1-200 characters, not only whitespace.
import { mkdirSync, writeFileSync } from "node:fs";

const PITCH =
  "Investors, meet YesterdayMirror: a bathroom mirror that shows you as you looked yesterday, so a bad hair day only reaches you tomorrow — by which time it is already over.";

// Gate: the scorer counts characters as Unicode code points (not bytes),
// 1 to 200, and the text must not be only whitespace.
const chars = [...PITCH];
if (chars.length < 1 || chars.length > 200) {
  throw new Error(`pitch is ${chars.length} characters, outside the 1-200 gate`);
}
if (PITCH.trim().length === 0) {
  throw new Error("pitch must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH, "utf8");
console.log(`wrote ${chars.length}-character pitch to /output/entry.txt`);
