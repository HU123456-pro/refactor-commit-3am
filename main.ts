// craft-note: revised — cheerful certainty, one specific alarming
// footprint (constellation names, a haunted monolith), and the old
// names left watching from the comments; no apology, no explanation.
import { mkdirSync, writeFileSync } from "node:fs";

const entry: string =
  "refactor: renamed every variable after a constellation, folded three services into one haunted monolith, and left the old names in the comments, watching.";

const dir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(dir + "/entry.txt", entry, "utf8");
console.log(entry);
