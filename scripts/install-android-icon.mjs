import { mkdir, readFile, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";

const root = "android/app/src/main/res";
const manifest = "android/app/src/main/AndroidManifest.xml";
if (!existsSync(manifest)) throw new Error("Generated Android manifest not found");

const adaptiveDir = root + "/mipmap-anydpi-v26";
const drawableDir = root + "/drawable";
const valuesDir = root + "/values";
await mkdir(adaptiveDir, { recursive: true });
await mkdir(drawableDir, { recursive: true });
await mkdir(valuesDir, { recursive: true });

const foreground = `<?xml version="1.0" encoding="utf-8"?>
<vector xmlns:android="http://schemas.android.com/apk/res/android"
    android:width="108dp" android:height="108dp" android:viewportWidth="108" android:viewportHeight="108">
    <path android:fillColor="#D92745" android:pathData="M54,36 C43,27 25,34 25,53 C25,72 39,88 51,88 C55,88 57,86 61,86 C65,86 68,88 72,88 C84,88 96,70 94,52 C92,34 72,28 59,37 C57,38 55,38 54,36 Z"/>
    <path android:fillColor="#4F9B57" android:pathData="M53,35 C52,22 61,14 76,15 C73,28 65,35 53,35 Z"/>
    <path android:fillColor="#F5C85B" android:pathData="M27,29 L33,16 L45,23 L54,9 L63,23 L75,16 L81,29 Z"/>
    <path android:fillColor="#FFF0B7" android:pathData="M27,29 L81,29 L78,35 L30,35 Z"/>
    <path android:fillColor="#F5C85B" android:pathData="M50,44 C53,41 57,41 60,44 C57,48 53,48 50,44 Z"/>
</vector>`;

await writeFile(drawableDir + "/ic_launcher_foreground.xml", foreground);
await writeFile(adaptiveDir + "/ic_launcher.xml", `<?xml version="1.0" encoding="utf-8"?>
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
    <background android:drawable="@color/ic_launcher_background"/>
    <foreground android:drawable="@drawable/ic_launcher_foreground"/>
</adaptive-icon>`);
await writeFile(root + "/values/ic_launcher_background.xml", `<?xml version="1.0" encoding="utf-8"?>
<resources><color name="ic_launcher_background">#28134D</color></resources>`);

const source = await readFile(manifest, "utf8");
if (!source.includes("@mipmap/ic_launcher")) throw new Error("Expected launcher icon reference not found in Android manifest");
console.log("Royal Orchard adaptive launcher icon installed (purple/gold crown and ruby apple).");
