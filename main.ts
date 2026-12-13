// A bathroom-mirror note, stuck up before the kettle boiled.
// Coffee made, keys rescued from a shoe, and the last biscuit
// surrendered — which, in this house, counts as a grand gesture.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const NOTE =
  "Morning, love. Coffee's on, keys in your shoe again, last biscuit's " +
  "yours — heroic, I know. Try not to miss me too loudly. x";

const DESTINATION = "/output/entry.txt";

// The gate wants UTF-8 text of 1 to 140 characters, on one line.
const length = [...NOTE].length;
if (length < 1 || length > 140) {
  throw new Error(`note is ${length} characters; the limit is 140`);
}
if (/[\r\n]/.test(NOTE) || NOTE.trim() !== NOTE || NOTE.includes("  ")) {
  throw new Error("note must be a single unpadded line, single-spaced");
}
// It should still read like a note someone left, not a slogan:
// a greeting, one rescued-keys detail, and a sign-off kiss.
for (const fragment of ["Morning, love", "shoe again", "loudly. x"]) {
  if (!NOTE.includes(fragment)) {
    throw new Error(`note lost its "${fragment}" beat`);
  }
}

mkdirSync(dirname(DESTINATION), { recursive: true });
writeFileSync(DESTINATION, NOTE, "utf8");

if (readFileSync(DESTINATION, "utf8") !== NOTE) {
  throw new Error("what landed on disk is not the note");
}
console.log(`mirror note ready: ${length} characters`);
