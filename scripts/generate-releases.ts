import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import { format, resolveConfig } from "prettier";
import { z } from "zod";

import { type Release, assetSchema, catalogSchema } from "../src/services/downloads/schemas.ts";
import { type SourceFile, inventory } from "./sourceforge.ts";

const file = z.object({
  path: z.string().min(1),
  modified: z.iso.date().nullable(),
  size: z.string().nullable(),
});

const reportSchema = z.object({
  status: z.never().optional(),
  failures: z.array(z.never()).length(0),
  summary: z.object({
    failed: z.literal(0),
    files: z.int().positive(),
    builds: z.int().positive(),
    directories: z.int().positive(),
  }),
  directories: z.array(z.object({ directory: z.string(), entries: z.int().nonnegative() })),
  builds: z.array(
    file.extend({ changelog: z.string().nullable(), checksums: z.array(z.string()) }),
  ),
  unmatched: z.array(file),
});

// Rebuild metadata from the file tree. Never import arbitrary download URLs
// or trust associations supplied by an edited discovery report.
function readFiles(report: z.infer<typeof reportSchema>): SourceFile[] {
  const files: SourceFile[] = [...report.unmatched];
  for (const build of report.builds) {
    files.push(build);
    for (const path of build.checksums) files.push({ path, modified: null, size: null });
    if (build.changelog) files.push({ path: build.changelog, modified: null, size: null });
  }
  const directories = new Map(
    report.directories.map(({ directory, entries }) => [directory, entries]),
  );
  if (
    files.length !== report.summary.files ||
    report.builds.length !== report.summary.builds ||
    directories.size !== report.summary.directories ||
    directories.size !== report.directories.length ||
    !["", "Official/", "OTA/"].every((name) => directories.has(name))
  ) {
    throw new Error("Incomplete discovery report");
  }

  const paths = new Set(files.map((file) => file.path));
  if (paths.size !== files.length) throw new Error("Duplicate file paths");
  for (const path of [...paths, ...directories.keys()]) {
    if (path === "") continue;
    const parent = path.slice(0, path.replace(/\/$/, "").lastIndexOf("/") + 1);
    const count = directories.get(parent);
    if (!count) throw new Error("Unexpected entry: " + path);
    directories.set(parent, count - 1);
  }
  for (const [directory, count] of directories) {
    if (count) throw new Error("Missing entries in " + directory);
  }
  return files;
}

const editions = new Map([
  ["gapps", "GApps"],
  ["opengapps", "OpenGApps"],
  ["vanilla", "Vanilla"],
  ["foss", "FOSS"],
]);
const compare = new Intl.Collator("en", { numeric: true });
const report = reportSchema.parse(JSON.parse(await readFile("out/releases.json", "utf8")));
const { builds } = inventory(readFiles(report));
if (builds.length !== report.builds.length) throw new Error("Unexpected package count");

const groups = new Map<string, Release>();
for (const build of builds) {
  const {
    path,
    version,
    buildDate,
    modified,
    size,
    architecture,
    edition,
    target,
    changelog,
    checksums,
  } = build;
  const [root, folder, branch] = path.split("/");
  const category = root === "OTA" ? "ota" : folder === "Archive" ? "legacy" : "iso";
  const series = category === "legacy" ? branch : folder;
  const extension = path.split(".").at(-1)?.toLowerCase();
  if (
    !series ||
    !extension ||
    (category === "iso" && extension !== "iso") ||
    (category === "ota" && extension !== "zip")
  ) {
    throw new Error("Review unrecognized package: " + path);
  }
  const id = [category, series, version ?? "unversioned"]
    .join("-")
    .toLowerCase()
    .replace(/[^a-z0-9.]+/g, "-");
  const release: Release = groups.get(id) ?? { id, category, series, version, assets: [] };
  if (release.series !== series) throw new Error("Ambiguous release id: " + id);
  release.assets.push(
    assetSchema.parse({
      path,
      format: extension,
      buildDate,
      modified,
      size,
      architecture,
      edition: edition ? (editions.get(edition.toLowerCase()) ?? edition) : null,
      target,
      changelog,
      checksums,
    }),
  );
  groups.set(id, release);
}

const releases = [...groups.values()];
for (const release of releases) {
  release.assets.sort(
    (a, b) =>
      compare.compare(b.buildDate ?? b.modified ?? "", a.buildDate ?? a.modified ?? "") ||
      compare.compare(b.path, a.path),
  );
}
const order = { iso: 0, ota: 1, legacy: 2 };
releases.sort(
  (a, b) =>
    order[a.category] - order[b.category] ||
    compare.compare(b.version ?? "", a.version ?? "") ||
    compare.compare(a.id, b.id),
);
const catalog = catalogSchema.parse({
  releases,
});
const output = "src/data/releases.json";
const json = await format(JSON.stringify(catalog), {
  ...(await resolveConfig(output)),
  filepath: output,
});
await mkdir("src/data", { recursive: true });
await writeFile(output + ".tmp", json);
await rename(output + ".tmp", output);
process.stdout.write(`${output} — ${catalog.releases.length} groups, ${builds.length} packages\n`);
