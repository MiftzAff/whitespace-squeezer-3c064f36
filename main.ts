const fs = require("fs");
const indir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outdir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = fs.readdirSync(indir)[0];
const data = fs.readFileSync(indir + "/" + name);
const out = Buffer.alloc(data.length);
let o = 0;
let pendingBlank = false;
let lineStart = true;
for (let i = 0; i < data.length; i++) {
  const b = data[i];
  if (b === 32 || b === 9) {
    pendingBlank = true;
  } else if (b === 10) {
    pendingBlank = false;
    lineStart = true;
    out[o++] = b;
  } else {
    if (pendingBlank && !lineStart) out[o++] = 32;
    pendingBlank = false;
    lineStart = false;
    out[o++] = b;
  }
}
fs.mkdirSync(outdir, { recursive: true });
fs.writeFileSync(outdir + "/" + name.replace(/\.in$/, ".out"), out.subarray(0, o));
