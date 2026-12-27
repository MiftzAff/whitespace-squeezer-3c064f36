import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const name = readdirSync("/input")[0];
const input = readFileSync("/input/" + name);
const output = Buffer.allocUnsafe(input.length);
let written = 0;
let pendingSpace = false;
let lineStart = true;
for (let i = 0; i < input.length; i++) {
  const byte = input[i];
  if (byte === 32 || byte === 9) {
    if (!lineStart) pendingSpace = true;
  } else if (byte === 10) {
    pendingSpace = false;
    lineStart = true;
    output[written++] = byte;
  } else {
    if (pendingSpace) output[written++] = 32;
    pendingSpace = false;
    lineStart = false;
    output[written++] = byte;
  }
}
writeFileSync("/output/" + name.replace(".in", ".out"), output.subarray(0, written));
