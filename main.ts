// Friday 5 PM Hotfix — the sharpest one-line commit message.
//
// Writes exactly one line to /output/entry.txt: the commit subject an
// engineer would send for a Friday 5 PM production hotfix.
//
// The line names what broke (the Friday 5pm deploy killed prod) and that
// it is fixed (undo it), in the fewest hard words. The hour is the joke:
// a Friday 5pm deploy is the blunder itself, so no pun is bolted on.
import { mkdirSync, writeFileSync } from "node:fs";

const COMMIT_MESSAGE = "hotfix: undo the Friday 5pm deploy that killed prod";

// Self-check against the gate before writing: the entry must be UTF-8
// text of 1 to 100 characters, a single line, and not only whitespace.
// Fail loudly instead of shipping an invalid entry.
if (
  COMMIT_MESSAGE.length < 1 ||
  COMMIT_MESSAGE.length > 100 ||
  COMMIT_MESSAGE.trim().length === 0 ||
  COMMIT_MESSAGE.includes("\n")
) {
  throw new Error("commit message violates the 1-100 char single-line gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", COMMIT_MESSAGE + "\n", "utf8");
