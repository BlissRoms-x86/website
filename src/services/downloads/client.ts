"use client";

import { fetchJson } from "@/lib/api/client";

import { releaseFileSchema } from "./release-file";

export function requestReleaseFile(path: string, signal?: AbortSignal) {
  const params = new URLSearchParams({ path });
  return fetchJson(`/api/releases/file?${params}`, releaseFileSchema, signal);
}
