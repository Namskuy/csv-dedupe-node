// Fastest CSV Dedupe Sprint in Node — tier-check v3 (2026-12-19).
// This wrapper writes the judged program to entry.txt. The program
// itself is header-first: one indexOf pass, one Set probe per data
// row, string accumulation instead of a kept-array plus join. The
// header is emitted before the loop and never enters the seen set,
// so a data row equal to the header is still kept as data. V3 keeps
// the v2 algorithm byte-for-byte in behaviour and only compacts the
// judged text from 828 to 661 chars: default fs import, one const
// declaration, short locals, and a for loop carrying the advance.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `// One indexOf pass, one Set probe/row, one write; whole lines.
// latin1 byte-1:1: UTF-8 verbatim, distinct bytes never merge.
import fs from 'node:fs';
const f=fs.readdirSync('/input').find(n=>n.endsWith('.in')),
t=fs.readFileSync(\`/input/\${f}\`,'latin1'),seen=new Set();
let out='',i,e=t.indexOf('\\n');
if(t){
if(e<0)e=t.length;
out=t.slice(0,e)+'\\n'; // header once, never in seen
for(i=e+1;i<t.length;i=e+1){ // no phantom trailing row
e=t.indexOf('\\n',i);if(e<0)e=t.length;
const row=t.slice(i,e),b=seen.size;
seen.add(row); // size grows only on first sight
if(seen.size>b)out+=row+'\\n';
}
}
fs.writeFileSync(\`/output/\${f.slice(0,-3)}.out\`,out,'latin1');
`;

if (entry.length < 1 || entry.length > 1000) {
  throw new Error(`entry is ${entry.length} chars, outside the 1-1000 gate`);
}
if (!entry.includes("readdirSync('/input')") || !entry.includes("`/output/")) {
  throw new Error("entry must read /input/<id>.in and write /output/<id>.out");
}
if (!entry.includes("'latin1'") || !entry.includes("endsWith('.in')")) {
  throw new Error("entry must stay byte-exact latin1 over the .in file");
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote entry.txt: ${entry.length} chars`);
