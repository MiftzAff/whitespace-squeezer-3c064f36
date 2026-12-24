import { readFileSync } from "node:fs";
const b = readFileSync(process.argv[2]);
let w = 0, pending = false, lineStart = true;
for (let i = 0; i < b.length; i++) {
  const c = b[i];
  if (c === 32 || c === 9) { if (!lineStart) pending = true; }
  else if (c === 10) { pending = false; lineStart = true; b[w++] = 10; }
  else { if (pending) { b[w++] = 32; pending = false; } lineStart = false; b[w++] = c; }
}
process.stdout.write(b.subarray(0, w));
