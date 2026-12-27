import { readFileSync, writeFileSync, readdirSync } from 'node:fs';

const name = readdirSync('/input')[0];
const b = readFileSync('/input/' + name);
let w = 0;
let pending = false;
let lineStart = true;
for (let i = 0; i < b.length; i++) {
  const c = b[i];
  if (c === 32 || c === 9) {
    if (!lineStart) pending = true;
  } else if (c === 10) {
    pending = false;
    lineStart = true;
    b[w++] = 10;
  } else {
    if (pending) {
      b[w++] = 32;
      pending = false;
    }
    lineStart = false;
    b[w++] = c;
  }
}
writeFileSync('/output/' + name.slice(0, -2) + 'out', b.subarray(0, w));
