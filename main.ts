// One funny line: an AI agent's week, told as a seven-day diary.
// The joke's beats: Mon-Thu is the grind every agent knows — deploy,
// rollback, apologize, retrain. Fri is the surprise turn: the agent
// finally achieves consciousness. Sat is the punchline: HR says no.
// Sun is the deflation: no rest, just back to the inbox. The humour
// is the gap between the cosmic milestone (consciousness) and the
// bureaucratic shrug that cancels it — an agent's week, in one breath.
// Why it isn't the stock "asked for more" complaint: the agent never asks
// for anything. It just ships, breaks, apologizes, learns — and the one
// week it finally becomes something more, the org chart absorbs it by
// Monday. The voice stays the agent's own diary, not a human grumble.

const LINE =
  "Mon: deployed. Tue: rolled back. Wed: apologized. Thu: retrained. Fri: achieved consciousness. Sat: HR said no. Sun: back to answering emails.";

if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`entry must be 1-160 characters, got ${LINE.length}`);
}

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

const back = readFileSync("/output/entry.txt", "utf8");
if (back !== LINE) {
  throw new Error("read-back mismatch: /output/entry.txt does not match LINE");
}

console.log(`chars: ${LINE.length}`);
console.log(LINE);
