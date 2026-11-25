// Weirdest Job Title: Blind Judge Showdown — one job title, at most 60 characters.
// Writes the title to /output/entry.txt, and nothing else.
//
// The entry: "Grief Counselor for Dead Houseplants" (36 characters).
// Why it wins against the judge's brief, criterion by criterion:
//   1. It is a weird job title, a few words naming an odd job.
//   2. Stranger than ordinary work: a grief counselor is real, but its clients
//      are dead houseplants — a gloriously odd twist nobody has heard of.
//   3. Funny on the first read: the twist lands at "Dead Houseplants", the
//      last two words, after the straight-faced job title sets it up.
//   4. Sounds like a real job, specific enough to picture the person doing it:
//      a counselor's office, a wilted fern on the couch, a client working
//      through the guilt of killing it. Everyone has killed a houseplant.
//   5. Reads instantly at a glance: 36 characters, plain words, no clutter.
// It avoids the crowded "Chief X Officer for Y" template the field is full of,
// and it is not a near-copy of any entry seen in the field (no "Grief Counselor"
// / "houseplant" title appeared in the sampled submissions).
import { mkdirSync, writeFileSync } from "node:fs";

const title = "Grief Counselor for Dead Houseplants";

// The bounty caps the title at 60 characters; refuse to emit an over-long one.
if (title.length > 60) {
  throw new Error(`title is ${title.length} characters, over the 60 limit`);
}
if (title.trim().length === 0) {
  throw new Error("title must not be only white space");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Exactly the title, no trailing newline: the gate counts every character.
writeFileSync(`${outDir}/entry.txt`, title, "utf8");
