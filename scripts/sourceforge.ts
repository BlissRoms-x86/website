const root = new URL("https://sourceforge.net/projects/blissos-x86/files/");

export type SourceFile = {
  path: string;
  modified: string | null;
  size: string | null;
};

export function fileUrl(path: string) {
  return new URL(path.split("/").map(encodeURIComponent).join("/"), root);
}

function plainText(html: string) {
  return html
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;|\s+/g, " ")
    .trim();
}

// Only follow direct children of the requested directory. Ignore the parent,
// platform defaults, statistics and mirror links elsewhere on the page.
export function parseDirectory(directory: string, html: string) {
  const table = html.match(/<table\b[^>]*\bid=["']files_list["'][^>]*>([\s\S]*?)<\/table>/i)?.[1];
  const count = table && plainText(table).match(/Totals:\s*([\d,]+)\s+Items?\b/i)?.[1];
  if (!table || !count) throw new Error("Missing file listing or item count");

  const base = fileUrl(directory);
  const folders: string[] = [];
  const files: SourceFile[] = [];
  const seen = new Set<string>();

  for (const [, attributes, cells] of table.matchAll(/<tr\b([^>]*)>([\s\S]*?)<\/tr>/gi)) {
    if (!attributes || !cells) continue;
    const classes = attributes.match(/\bclass=["']([^"']+)["']/i)?.[1]?.split(/\s+/);
    const folder = classes?.includes("folder");
    if (!folder && !classes?.includes("file")) continue;

    const href = cells.match(/<a\b[^>]*\bhref=["']([^"']+)["']/i)?.[1];
    if (!href) throw new Error("Missing file link");
    // SourceForge renders parent navigation as a folder outside the item total.
    if (folder && (href === ".." || href === "../")) continue;

    const link = new URL(href, base);
    // Match fileUrl's encoding without turning escaped slashes into path separators.
    const pathname = link.pathname
      .split("/")
      .map((segment) => encodeURIComponent(decodeURIComponent(segment)))
      .join("/");
    const name = decodeURIComponent(
      pathname.slice(base.pathname.length).replace(folder ? /\/$/ : /\/download$/, ""),
    );
    if (
      link.origin !== root.origin ||
      !pathname.startsWith(base.pathname) ||
      !name ||
      /[/\\\0]/.test(name) ||
      seen.has(name)
    ) {
      throw new Error("Unexpected or duplicate entry: " + href);
    }
    seen.add(name);
    const path = directory + name;
    if (folder) {
      folders.push(path + "/");
      continue;
    }
    const metadata = plainText(cells.replace(/<th\b[^>]*>[\s\S]*?<\/th>/i, ""));
    files.push({
      path,
      modified: metadata.match(/\b\d{4}-\d{2}-\d{2}\b/)?.[0] ?? null,
      size: metadata.match(/\b[\d.,]+\s*(?:bytes?|[kmgt]b)\b/i)?.[0] ?? null,
    });
  }

  if (seen.size !== Number(count.replaceAll(",", ""))) {
    throw new Error(`Expected ${count} entries, found ${seen.size}`);
  }
  return { folders, files };
}

export function inventory(files: SourceFile[]) {
  const remaining = new Set(files.map(({ path }) => path));
  const packages = files.filter(({ path }) => /\.(iso|zip|img|rpm)$/i.test(path));
  // A stem-only sidecar cannot distinguish two formats in the same folder.
  const formats = Map.groupBy(packages, ({ path }) => path.slice(0, path.lastIndexOf(".")));
  const builds = packages.map((file) => {
    const { path } = file;
    remaining.delete(path);
    const split = path.lastIndexOf("/") + 1;
    const directory = path.slice(0, split);
    const stem = path.slice(split, path.lastIndexOf("."));
    const date = stem.match(/(?:^|[-_])((?:19|20)\d{6})(?:\d{2})?(?=\D|$)/)?.[1];
    const unique = formats.get(directory + stem)?.length === 1;
    const companions = [
      ...(unique ? [directory + "Changelog-" + stem + ".txt"] : []),
      ...["sha256", "sha", "md5", "sha512"].flatMap((ext) => [
        path + "." + ext,
        ...(unique ? [directory + stem + "." + ext] : []),
      ]),
    ].filter((candidate) => remaining.has(candidate));
    for (const companion of companions) remaining.delete(companion);
    return {
      ...file,
      download: fileUrl(path).href + "/download",
      version: stem.match(/-v(\d+(?:\.\d+)+)/i)?.[1] ?? null,
      buildDate: date ? [date.slice(0, 4), date.slice(4, 6), date.slice(6)].join("-") : null,
      architecture: (stem.match(/x86_64/i) ?? stem.match(/x86/i))?.[0] ?? null,
      edition: directory.match(/\/(OpenGApps|Gapps|FOSS|Vanilla)\//i)?.[1] ?? null,
      target: directory.match(/\/(Generic|Surface|Go|x86_64_tablet)\//i)?.[1] ?? null,
      changelog: companions.find((name) => name.endsWith(".txt")) ?? null,
      checksums: companions.filter((name) => !name.endsWith(".txt")),
    };
  });
  return { builds, unmatched: files.filter((file) => remaining.has(file.path)) };
}
