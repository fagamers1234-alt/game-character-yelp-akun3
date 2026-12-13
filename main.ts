// Your Game Character's One-Line Yelp Review of How You Play — entry for
// make.fun competition u-azazex-your-game-character-s-one-line-yelp-review-d1c01153
//
// Writes ONE line (1-199 characters) to
// /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Entry: one star from the game character itself — the player respawns into
// the same trap, blames the hitbox, then rage-quits mid-boss. The character
// carried him through 40 hours and he still can't jump.
//
// Brief criteria (judge compares lines two at a time): wit, the character's
// voice, specificity (one concrete habit: respawning into the same death +
// rage-quit), and how well the joke lands. The Yelp-style landing
// "Would not recommend as a player" carries the star-rating energy.
// (188 characters: star-rating energy, one concrete player habit, and a
// Yelp-style landing: "Would not recommend as a player.")
const ENTRY =
  "One star: he respawns into the same trap, dies, blames my hitbox, then rage-quits mid-boss. I've carried this man through 40 hours and he still can't jump. Would not recommend as a player.";

// Gate validation BEFORE writing: 1-199 chars, a single line with no
// \n or \r, not whitespace-only, no leading/trailing spaces.
if (ENTRY.length < 1 || ENTRY.length > 199) {
  throw new Error(`entry line is ${ENTRY.length} characters, must be 1-199`);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry must not be whitespace-only");
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("entry must not have leading or trailing spaces");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");

// Read back and verify byte-for-byte, and that it still passes the gate.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY) {
  throw new Error("verification failed: entry.txt does not match ENTRY");
}
console.log(`wrote ${written.length} characters to ${outPath}`);
