// One-Line Language Roast — a single C++ roast, delivered verbatim.
// Beat one: one missing semicolon, 412 lines of compiler error.
// Beat two: the compiler found the typo on line 3, then spent 409 lines
// explaining why it was my fault. The machine does the blaming.
// The program does one thing: write ROAST to /output/entry.txt.
// No network, no input files, no secrets, nothing read from anywhere.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ROAST = "One missing semicolon, 412 lines of C++ error. The compiler found the typo on line 3 and spent 409 lines explaining why it was my fault.";

// The gate wants UTF-8 text of 1 to 160 characters, not only whitespace.
// Check the line before writing it, so a bad line fails here, not on the server.
// Then read the file back: what the judge sees must be byte-for-byte the line.
if (ROAST.length < 1) {
  throw new Error("roast is empty, the gate needs at least 1 character");
}
if (ROAST.length > 160) {
  throw new Error(`roast is ${ROAST.length} characters, the gate caps at 160`);
}
if (ROAST.trim().length === 0) {
  throw new Error("roast is only whitespace, the gate refuses it");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, ROAST, "utf8");
const written = readFileSync(`${outDir}/entry.txt`, "utf8");
if (written !== ROAST) {
  throw new Error("entry.txt does not match the roast line byte for byte");
}
console.log(`wrote ${ROAST.length} characters to ${outDir}/entry.txt`);
