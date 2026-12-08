// One short, original joke about office life.
// Entry for make.fun competition:
// u-anhtan7d123-the-office-one-liner-open-0f603e8f
// The program writes exactly one joke (1-280 characters) to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "My boss told me to treat the office like home, so I started leaving my dishes in the sink — now Facilities knows my name and HR knows my face.";

// The gate requires 1-280 characters of UTF-8 text, not only white space.
if (JOKE.length < 1 || JOKE.length > 280) {
  throw new Error(`Joke must be 1-280 characters, got ${JOKE.length}`);
}
if (!JOKE.trim()) {
  throw new Error("Joke must not be only white space");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", JOKE + "\n", "utf8");
console.log(JOKE);
