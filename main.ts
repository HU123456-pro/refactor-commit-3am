// The 3 A.M. Refactor Commit Message, in One Line — make.fun entry.
// Writes this entry's text to /output/entry.txt.
// Craft note:
// Cheerful, certain, slightly alarming: a huge deletion, honest names, and a
// test suite passing for reasons the author declines to inspect.

import { mkdirSync, writeFileSync } from "node:fs";

const TEXT = "refactor: renamed every variable to what it actually does, deleted 4,000 lines nobody missed, and the tests pass for reasons I choose not to examine";

// The sealed gate accepts only UTF-8 text of 1 to 160 characters, not only
// white space — fail loudly here rather than write an entry it would refuse.
if (TEXT.length < 1 || TEXT.length > 160) {
  throw new Error(`entry is ${TEXT.length} characters, outside 1-160`);
}

if (TEXT.includes("\n") || TEXT.trim().length === 0) {
  throw new Error("entry must be exactly one non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TEXT, "utf8");
