import { readFile, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";

const versionCode = Number(process.env.GITHUB_RUN_NUMBER || "1");
if (!Number.isSafeInteger(versionCode) || versionCode < 1) throw new Error("Invalid Android versionCode");
const candidates = ["android/app/build.gradle", "android/app/build.gradle.kts"];
const file = candidates.find(existsSync);
if (!file) throw new Error("Generated Android app Gradle file not found");
const source = await readFile(file, "utf8");
const pattern = /versionCode\s*(?:=\s*)?\d+/;
if (!pattern.test(source)) throw new Error("Could not locate generated Android versionCode");
const replacement = file.endsWith(".kts") ? \`versionCode = \${versionCode}\` : \`versionCode \${versionCode}\`;
await writeFile(file, source.replace(pattern, replacement));
console.log(\`Android versionCode set to \${versionCode}\`);
