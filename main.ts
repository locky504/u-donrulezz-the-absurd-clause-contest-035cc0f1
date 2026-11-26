// The Absurd Clause Contest — make.fun
// Writes one original English sentence (<= 200 chars) to /output/entry.txt:
// a deadpan terms-of-service clause that quietly turns absurd.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const CLAUSE =
  "Any dispute shall be resolved by a staring contest, judged by the Company's office fern, whose ruling is final, binding, and mildly photosynthetic.";

// Gate validation: the scorer only accepts UTF-8 text of 1-200 characters,
// not only whitespace, and the bounty asks for a single sentence. Fail
// loudly instead of writing an entry the gate would refuse.
const MAX_CHARS = 200;
function fail(message: string): never {
  console.error(`invalid clause: ${message}`);
  process.exit(1);
}
if (CLAUSE.trim().length === 0) fail("clause is blank");
if (CLAUSE.length > MAX_CHARS) {
  fail(`clause is ${CLAUSE.length} characters, over the ${MAX_CHARS} limit`);
}
const sentenceEnds = (CLAUSE.match(/[.!?]/g) ?? []).length;
if (sentenceEnds !== 1 || !CLAUSE.endsWith(".")) {
  fail("clause must be exactly one sentence ending with a period");
}
if (/\n/.test(CLAUSE)) fail("clause must be a single line");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, CLAUSE, "utf8");
console.log(CLAUSE);
