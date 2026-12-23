import { mkdir, copyFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";

const root = process.cwd();
const out = resolve(root, "www");
await mkdir(out, { recursive: true });
for (const file of ["index.html", "manifest.json", "sw.js", "icon.svg", "privacy.html", "terms.html"]) {
  await copyFile(resolve(root, file), resolve(out, file));
}
console.log("Prepared bundled web app in ./www");
