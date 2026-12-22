import type { z } from "zod";

import { releases } from "./catalog.server";
import type { releaseFileSchema } from "./release-file";
import { fileUrl, sourceForgeRoot } from "./sourceforge";

const files = new Map<string, string>();
for (const { assets } of releases) {
  for (const asset of assets) {
    if (asset.changelog) files.set(asset.changelog, asset.path);
    for (const checksum of asset.checksums) files.set(checksum, asset.path);
  }
}

const limit = 128 * 1024;
async function readText(path: string) {
  const relative = fileUrl(path).pathname.slice(sourceForgeRoot.pathname.length);
  let url = new URL("https://downloads.sourceforge.net/project/blissos-x86/" + relative);
  const signal = AbortSignal.timeout(6000);
  for (let hop = 0; hop <= 3; hop++) {
    const response = await fetch(url, { signal, redirect: "manual" });
    const location = response.headers.get("location");
    if (response.status >= 300 && response.status < 400 && location) {
      await response.body?.cancel();
      const next = new URL(location, url);
      if (
        next.protocol !== "https:" ||
        next.port ||
        next.username ||
        next.password ||
        !(
          next.hostname.endsWith(".dl.sourceforge.net") ||
          next.hostname === "downloads.sourceforge.net"
        ) ||
        decodeURIComponent(next.pathname) !== decodeURIComponent(url.pathname)
      )
        break;
      url = next;
      continue;
    }
    if (
      response.status !== 200 ||
      !response.body ||
      response.headers.get("content-type")?.includes("html") ||
      Number(response.headers.get("content-length")) > limit
    ) {
      await response.body?.cancel();
      break;
    }
    const reader = response.body.getReader();
    const decoder = new TextDecoder("utf-8", { fatal: true });
    let size = 0;
    let text = "";
    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        size += value.byteLength;
        if (size > limit) throw new Error("Release file exceeds preview limit");
        text += decoder.decode(value, { stream: true });
      }
    } finally {
      await reader.cancel();
    }
    text = (text + decoder.decode()).trim();
    if (!text || text.includes("\0") || /^<(?:!doctype|html|head|body)/i.test(text)) break;
    return text;
  }
  throw new Error("Unavailable release file");
}

const algorithms = new Map<number, string>([
  [32, "MD5"],
  [40, "SHA-1"],
  [64, "SHA-256"],
  [128, "SHA-512"],
] as const);

export function findReleaseFile(path: string) {
  const build = files.get(path);
  if (!build) return null;
  return () => readReleaseFile(path, build);
}

async function readReleaseFile(
  path: string,
  build: string,
): Promise<z.infer<typeof releaseFileSchema>> {
  const text = await readText(path);
  if (path.endsWith(".txt")) return { kind: "changelog", text };

  // Accept a bare digest or a single checksum record for this exact package.
  const match = /^([\da-f]+)(?:[ \t]+\*?(?:\.\/)?([^\r\n]+))?$/i.exec(text);
  const digest = match?.[1];
  const filename = match?.[2];
  const algorithm = digest && algorithms.get(digest.length);
  const extension = path.split(".").at(-1);
  if (
    !digest ||
    !algorithm ||
    (filename && filename !== build.split("/").at(-1)) ||
    (extension !== "sha" && algorithm.toLowerCase().replace("-", "") !== extension)
  ) {
    throw new Error("Unrecognized checksum");
  }
  return { kind: "checksum", algorithm, text: digest };
}
