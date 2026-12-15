// The Fridge Texts at 3AM — one line, sent at the worst possible hour.
//
// The comedy brief asks for a fridge that sounds dry, slightly needy, and
// oddly observant about the kitchen after midnight. So this entry skips
// the generic "close the door" jokes and goes for a scene almost every
// reader has lived: socks on cold tile, the light spilling out, and a
// hand going straight into the shredded-cheese bag. The "u up?" opening
// borrows the classic 3am text, and the last clause turns the worry
// around — the food is fine, the human is the concern.
//
// Drafts considered before settling on the final line:
//   1. A spaghetti leftover asking the fridge to stop lying for its owner.
//   2. Cheese opened on Tuesday, now winning as a science project.
//   3. Opening the door twice, staring, closing it — milk fine, owner not.
//   4. Thursday takeout charging the eggs rent, ketchup about to unionize.
//   5. Shredded cheese from the bag, in socks, at 3am — the keeper.
// Draft 5 won because it stacks three checkable details (time, socks,
// cheese straight from the bag) and still lands a twist in one breath.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Final wording pass: "in your socks eating..." puts the socks in the
// scene a beat earlier, so the cheese lands as the punch detail instead
// of trailing the sentence. The two short closing sentences stay as
// separate deadpan texts — that flat rhythm is the fridge's voice.
const ENTRY =
  "u up? it's 3am, you're in your socks eating shredded cheese from the bag again. the milk's fine. it's you we're worried about.";

// The gate: UTF-8 text, 1 to 160 characters, not only white space.
// Count characters the way a reader would (code points), and refuse to
// write anything that would fail before the judge ever sees it.
function check(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > 160) {
    throw new Error(`entry must be 1-160 characters, got ${chars}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be one line");
  }
}

// The harness reads /output/entry.txt. When run locally outside the
// sandbox, /output may not be writable, so fall back to a local
// output/ folder next to this file — same bytes either way.
function outputPath(): string {
  try {
    mkdirSync("/output", { recursive: true });
    return "/output/entry.txt";
  } catch {
    const here = dirname(fileURLToPath(import.meta.url));
    const local = join(here, "output");
    mkdirSync(local, { recursive: true });
    return join(local, "entry.txt");
  }
}

check(ENTRY);
const target = outputPath();
writeFileSync(target, ENTRY, "utf8");

// Read the file back and hold it to the same gate, so a truncated or
// mangled write can never slip through as a valid-looking run. The
// judge sees exactly these bytes, so these bytes are what we verify.
const written = readFileSync(target, "utf8");
if (written !== ENTRY) {
  throw new Error("written entry does not match the intended line");
}
check(written);
console.log(
  `wrote ${[...written].length} chars (${Buffer.byteLength(written, "utf8")} bytes) to ${target}`,
);
console.log(written);
