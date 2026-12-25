import { copyFileSync, existsSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";

const candidates = [
  ...new Set([
    join(dirname(process.argv[1] || "."), "entry.jpg"),
    join(process.cwd(), "entry.jpg"),
  ]),
];
const src = candidates.find((p) => existsSync(p));
if (!src) throw new Error("entry.jpg not found next to main.ts or in cwd");
const bytes = statSync(src).size;
if (bytes > 1024 * 1024) throw new Error(`entry.jpg is ${bytes} bytes, over the 1 MiB gate`);
// Self-check before hand-in: the judged image must be a real JPEG.
const head = readFileSync(src).subarray(0, 3);
if (!(head[0] === 0xff && head[1] === 0xd8 && head[2] === 0xff)) {
  throw new Error("entry.jpg is not a JPEG (missing FFD8FF header)");
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
copyFileSync(src, join(outDir, "entry.png"));
console.log(`wrote ${join(outDir, "entry.png")} (${bytes} bytes)`);
