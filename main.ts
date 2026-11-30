// One-Line Language Roast — a single PHP roast, delivered verbatim.
// The program does one thing: write ROAST to /output/entry.txt.
// No network, no input files, no secrets, nothing read from anywhere.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ROAST = "PHP thinks '0e12345' == '0', so it logged me in as admin.";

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
