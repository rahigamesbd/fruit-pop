import { readFile, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";

const versionCode = Number(process.env.GITHUB_RUN_NUMBER || "1");
if (!Number.isSafeInteger(versionCode) || versionCode < 1) throw new Error("Invalid Android versionCode");
const candidates = ["android/app/build.gradle", "android/app/build.gradle.kts"];
const file = candidates.find(existsSync);
if (!file) throw new Error("Generated Android app Gradle file not found");
const source = await readFile(file, "utf8");
const lines = source.split(/\r?\n/);
const lineIndex = lines.findIndex(line => /^\s*versionCode\b/.test(line));
if (lineIndex < 0) throw new Error("Could not locate generated Android versionCode");
const indent = lines[lineIndex].match(/^\s*/)?.[0] ?? "";
lines[lineIndex] = indent + (file.endsWith(".kts") ? "versionCode = " : "versionCode ") + versionCode;
await writeFile(file, lines.join("\n"));
console.log("Android versionCode set to " + versionCode);
