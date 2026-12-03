// The Alarm Clock's Funniest Excuse — make.fun entry
// Writes one line: the excuse an alarm clock gives for letting its owner
// sleep in. The line is a fixed, hand-written one-liner; the program's job
// is to emit it byte-for-byte, deterministically, into /output/entry.txt.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I rang. You hit me. I rang again. You hit me harder. I took the hint.";

// The competition gate: /output/entry.txt must be UTF-8 text of 1 to 100
// characters, not only whitespace, and a single line. Fail loudly here
// instead of shipping an entry the sealed scorer would reject.
function validate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 100) {
    throw new Error(`entry is ${chars} characters, gate needs 1-100`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

function main(): void {
  validate(LINE);
  const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  // Never remove the output directory itself: the grader mounts it as a
  // volume, and removing a mount point throws EBUSY. Clear only its children.
  mkdirSync(out, { recursive: true });
  for (const child of readdirSync(out)) {
    rmSync(join(out, child), { recursive: true, force: true });
  }
  writeFileSync(join(out, "entry.txt"), LINE, "utf8");
}

main();
