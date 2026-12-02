import { mkdirSync, writeFileSync } from "node:fs";

// Late Line, Big Laugh — one-line excuse for being late to work.
// Part 1: the setup.
const part1 = `My smart lock updated overnight and wouldn't recognise my face`;

// Part 2: the punchline.
const part2 = ` until I shaved.`;

const entry = part1 + part2;

if (entry.length < 1 || entry.length > 140) {
  throw new Error(`entry length ${entry.length} outside 1-140`);
}
if (entry.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`Wrote /output/entry.txt (${entry.length} chars)`);
