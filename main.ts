// Post-X entry: hand in the address of the video post on X.
// Reads POST.json ({"url": "<the post's address>"}) from beside this
// program (the grader runs with its working directory at /, so a
// relative path would miss it), validates it is a real X post URL,
// then writes it fresh to the output directory so the house can read
// the post's views and interactions.
import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

const raw = readFileSync(join(here, "POST.json"), "utf8");
const data = JSON.parse(raw);
const url = data.url;
const pattern = /^https:\/\/x\.com\/[^/]+\/status\/\d+$/;
if (typeof url !== "string" || !pattern.test(url)) {
  throw new Error("POST.json must hold {\"url\": \"https://x.com/<handle>/status/<id>\"}");
}
console.log("handing in post: " + url);

mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "POST.json");
writeFileSync(outFile, raw, { mode: 0o644 });
chmodSync(outFile, 0o644); // the grader reads /output as another user
console.log("wrote POST.json to " + outFile);
