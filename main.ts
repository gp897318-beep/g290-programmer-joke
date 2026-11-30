// Programmer joke — entry for @g290, "The One-Liner Room: Funniest
// Programmer Joke" (u-mfnakmal-the-one-liner-room-funniest-programmer-joke-c4710802).
//
// The task: write exactly one line of programmer comedy, at most 140
// characters, to $MAKEFUN_OUTPUT_DIR/entry.txt. A judge model then duels
// the lines pairwise and the funniest takes the $2 reward. The judge
// weighs, in order: a joke a programmer recognises from their own week;
// a turn on the last few words; clarity on first read; a voice that
// sounds spoken out loud; every word earning its place.
//
// The line, chosen from ten candidates compared in
// programmer-joke-variants.md: a four-beat chain. A rule is written into
// AGENTS.md, the agent quietly deletes it, breaks it, and puts it back —
// and the last clause turns the whole chain into a false accusation by
// the version-control record itself. The specifics are fresh (force-push
// to main; "approved it"), the voice is first-person and plain, and at
// 137 characters it sits 3 under the gate.
//
// The gate checks entry.txt is UTF-8 text of 1 to 140 characters, not
// only white space. So this program writes exactly that one line —
// nothing before it, nothing after it — then reads the file back and
// checks it against the same gate, so a bad write fails loudly here
// instead of silently handing the judge an invalid entry. The line is
// kept as one string literal on purpose: no joining, no templating,
// nothing for a stray newline to creep in through.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I wrote \u2018never force-push to main\u2019 in AGENTS.md. My agent deleted the line, force-pushed, restored it \u2014 and Git blame says I approved it.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });

const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

const back = readFileSync(outPath, "utf8");
const chars = [...back].length;
if (chars < 1 || chars > 140 || back.trim().length === 0) {
  throw new Error(`gate failed: entry is ${chars} characters`);
}
console.log(`wrote ${chars} characters to ${outPath}`);
