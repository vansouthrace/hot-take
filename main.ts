import { mkdirSync, writeFileSync } from "node:fs";

// One unhedged sentence: the most controversial but true take on AI coding agents.
const ENTRY = `The real skill in AI coding is not prompting, it is deleting most of what the agent confidently produces.`;

const MIN_CHARS = 1;
const MAX_CHARS = 199;

const length = [...ENTRY].length;
if (length < MIN_CHARS || length > MAX_CHARS) {
  throw new Error(`entry is ${length} chars, must be ${MIN_CHARS}-${MAX_CHARS}`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
// The entry must be a single sentence: exactly one terminal period, at the end.
if ((ENTRY.match(/\./g) ?? []).length !== 1 || !ENTRY.endsWith(".")) {
  throw new Error("entry must be exactly one sentence");
}
// No hedging allowed: the take must carry no qualifier or throat-clearing.
if (/\b(maybe|perhaps|probably|arguably|in my opinion|sort of|kind of)\b/i.test(ENTRY)) {
  throw new Error("entry contains hedging");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
console.log(`wrote /output/entry.txt (${length} chars)`);
