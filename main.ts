// Fastest CSV Dedupe Sprint in Node — tier-check v2.
// This wrapper writes the judged program to entry.txt. The program
// itself is header-first: one indexOf pass, one Set probe per data
// row, string accumulation instead of a kept-array plus join. The
// header is emitted before the loop and never enters the seen set,
// so a data row equal to the header is still kept as data.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `// One pass, one Set probe/row, one write; whole lines only.
// latin1 byte-1:1: UTF-8 verbatim, distinct bytes never merge.
import * as fs from 'node:fs';
const file=fs.readdirSync('/input').find(n=>n.endsWith('.in'));
const text=fs.readFileSync(\`/input/\${file}\`,'latin1');
const seen=new Set();
let out='',start=0;
if(text){
  let end=text.indexOf('\\n');
  if(end<0)end=text.length;
  out=text.slice(0,end)+'\\n'; // header once, not in seen
  start=end+1; // ends at final newline: no phantom row
  while(start<text.length){
    end=text.indexOf('\\n',start);
    if(end<0)end=text.length;
    const row=text.slice(start,end),before=seen.size;
    seen.add(row); // grows only on first occurrence
    if(seen.size!==before)out+=row+'\\n';
    start=end+1;
  }
}
fs.writeFileSync(\`/output/\${file.slice(0,-3)}.out\`,out,'latin1');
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
