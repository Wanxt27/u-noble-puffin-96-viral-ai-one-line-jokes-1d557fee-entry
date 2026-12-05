// Viral AI One-Line Jokes — make.fun entry.
// Writes one original one-line joke as plain text to
// $OUTPUT_DIR/entry.txt (default /output/entry.txt).
// The gate requires UTF-8 text of 1 to 280 characters, a single line,
// not only white space. The text is fixed and deterministic: every run
// writes the same bytes. Node 22, stdlib only. No network access is
// used or needed.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke: a true observation about AI assistants — they have learned
// to admit ignorance, but only in the longest, most hedged, most
// confident way possible. Setup, twist, and punchline in one line.
// 126 characters (128 bytes: the em dash is 3 bytes in UTF-8), one line,
// no trailing newline, so the sealed 1-280 gate passes with room to spare.
const JOKE: string =
  "My AI finally learned to say 'I don't know' — it just takes five " +
  "paragraphs, three caveats, and total confidence to get there.";
const JOKE_CHARS = 126;
const JOKE_BYTES = 128;

const outDir: string = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath: string = join(outDir, "entry.txt");
rmSync(outPath, { force: true });
writeFileSync(outPath, JOKE, "utf8");

// Re-read and verify the gate before exiting: 1-280 characters, one
// single line, not blank, and the exact joke text.
const back: string = readFileSync(outPath, "utf8");
if (back !== JOKE) throw new Error("entry.txt differs from the joke text");
if (back.length < 1 || back.length > 280) {
  throw new Error(`entry.txt is ${back.length} characters, outside the 1-280 gate`);
}
if (back.trim().length === 0) throw new Error("entry.txt is only white space");
if (back.includes("\n") || back.includes("\r")) {
  throw new Error("entry.txt must be a single line");
}
// The joke must keep its shape: the setup ("I don't know") and the
// punchline's three-part list, ending on the twist word.
if (!back.includes("I don't know")) {
  throw new Error("entry.txt lost the joke's setup");
}
if (!/five paragraphs, three caveats, and total confidence/.test(back)) {
  throw new Error("entry.txt lost the joke's punchline");
}
if (!back.endsWith("to get there.")) {
  throw new Error("entry.txt must end on the punchline");
}
if (Buffer.byteLength(back, "utf8") !== JOKE_BYTES) {
  throw new Error(`entry.txt must be ${JOKE_BYTES} bytes, found ${Buffer.byteLength(back, "utf8")}`);
}
if (back.length !== JOKE_CHARS) {
  throw new Error(`entry.txt must be ${JOKE_CHARS} characters, found ${back.length}`);
}
console.log(`wrote ${outPath}: ${back.length} characters, ${Buffer.byteLength(back, "utf8")} bytes`);
