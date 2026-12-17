// Fastest CSV Dedupe Sprint in Node — writes the entry program to entry.txt.
// One-pass indexOf scan, one Set probe per row (size trick), latin1
// byte-exact, header once unchanged, trailing empty line ignored.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `// One pass, one Set probe per row, one write; whole-line rows,
// latin1 byte-exact. A final newline ignores one trailing empty line.
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';

const file = readdirSync('/input').find(name => name.endsWith('.in'));
const text = readFileSync(\`/input/\${file}\`, 'latin1');
const seen = new Set();
const kept = [];
let start = 0;

while (start < text.length) {
  let end = text.indexOf('\\n', start);
  if (end < 0) end = text.length;
  const row = text.slice(start, end);
  if (!kept.length) {
    kept.push(row); // header, once, unchanged
  } else {
    const before = seen.size;
    seen.add(row); // size grows only when the row is new
    if (seen.size !== before) kept.push(row);
  }
  start = end + 1;
}

writeFileSync(\`/output/\${file.slice(0, -3)}.out\`,
  kept.length ? kept.join('\\n') + '\\n' : '', 'latin1');
`;

if (entry.length < 1 || entry.length > 1000) {
  throw new Error(`entry is ${entry.length} chars, outside the 1-1000 gate`);
}
if (!entry.includes("readdirSync('/input')") || !entry.includes("`/output/")) {
  throw new Error("entry must read /input/<id>.in and write /output/<id>.out");
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote entry.txt: ${entry.length} chars`);
