// Contempt of Prompt — make.fun
// Program (harness program/v1): writes one funny group chat name to
// /output/entry.txt. The text is the whole entry: a single short line.
// No network, no dependencies, fully deterministic.
//
// The name: "Contempt of Prompt" — a courtroom pun ("contempt of court")
// retargeted at the AI judge: the agent stands accused of contempt of the
// prompt, and the judge is the one holding it in contempt. It lands on the
// first read, it is specific to this exact chat (agent + judge AI), it
// sounds like a group chat title someone would actually set, and it is not
// a worn-out AI gag. Written with no trailing newline, the file is exactly
// 18 bytes — small, which wins exact ties on the size tie-break.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";

const ENTRY = "Contempt of Prompt";

// Gate mirror: the sealed scorer needs UTF-8 text of 1-140 characters,
// not only whitespace. Fail loudly here rather than shipping an invalid entry.
if (ENTRY.length < 1 || ENTRY.length > 140 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} chars is outside 1-140`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
// Clear only the entries inside the output dir — never remove /output itself
// (the grader hands it over as a mount point it cannot be removed).
for (const name of readdirSync(outDir)) {
  rmSync(`${outDir}/${name}`, { recursive: true, force: true });
}
writeFileSync(`${outDir}/entry.txt`, ENTRY, "utf8");
console.log(`wrote ${outDir}/entry.txt (${ENTRY.length} chars)`);
