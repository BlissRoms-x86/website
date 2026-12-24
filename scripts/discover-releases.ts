import { mkdir, rename, writeFile } from "node:fs/promises";
import { setTimeout as delay } from "node:timers/promises";

import { fileUrl } from "../src/services/downloads/sourceforge.ts";
import { type SourceFile, inventory, parseDirectory } from "./sourceforge.ts";

const pending = new Set([""]);
const files: SourceFile[] = [];
const failures: { directory: string; reason: string }[] = [];
const directories: { directory: string; entries: number }[] = [];

for (const directory of pending) {
  if (directory) await delay(1000);
  let stop = false;
  try {
    const response = await fetch(fileUrl(directory), {
      headers: { Accept: "text/html", "User-Agent": "BlissOS-Website/1.0 (release inventory)" },
      redirect: "error",
      signal: AbortSignal.timeout(20000),
    });
    stop = [403, 429, 503].includes(response.status);
    if (!response.ok || !response.headers.get("content-type")?.includes("text/html")) {
      throw new Error("Unexpected SourceForge response: " + response.status);
    }
    const listing = parseDirectory(directory, await response.text());
    if (!directory && !["OTA/", "Official/"].every((path) => listing.folders.includes(path))) {
      throw new Error("Missing expected release directories");
    }
    directories.push({ directory, entries: listing.files.length + listing.folders.length });
    for (const folder of listing.folders) pending.add(folder);
    files.push(...listing.files);
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error);
    failures.push({ directory, reason });
    process.stderr.write(`${directory || "/"}: ${reason}\n`);
    if (stop) break;
  }
}

const { builds, unmatched } = inventory(files.sort((a, b) => a.path.localeCompare(b.path)));
const complete = failures.length === 0 && builds.length > 0;
const output = complete ? "out/releases.json" : "out/releases.partial.json";
const summary = {
  directories: directories.length,
  failed: failures.length,
  files: files.length,
  builds: builds.length,
  withoutChecksum: builds.filter((build) => !build.checksums.length).length,
  withoutChangelog: builds.filter((build) => !build.changelog).length,
  unmatched: unmatched.length,
};
await mkdir("out", { recursive: true });
await writeFile(
  output + ".tmp",
  JSON.stringify({ summary, directories, failures, builds, unmatched }, null, 2) + "\n",
);
await rename(output + ".tmp", output);
process.stdout.write(`${output} ${JSON.stringify(summary)}\n`);
if (!complete) process.exitCode = 1;
