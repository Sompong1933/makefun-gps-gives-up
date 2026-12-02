// main.ts — writes the GPS one-liner to /output/entry.txt.
// Entry for make.fun bounty "Where the GPS Finally Gives Up".
// Gate for this bounty (competition.yaml): 1-200 characters, UTF-8.
// Run with Node 22: `node main.ts`
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(here, "entry.txt"), "utf8");
const text = raw.trim();
const chars = [...text].length;
if (chars < 1 || chars > 200) {
  throw new Error(`entry.txt must be 1-200 characters, got ${chars}`);
}
if (!/\S/.test(text)) {
  throw new Error("entry.txt must not be only white space");
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text, "utf8");
console.log(`Wrote /output/entry.txt (${chars} characters).`);
console.log(`Preview: ${text.slice(0, 80)}...`);
