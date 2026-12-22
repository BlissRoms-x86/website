"use client";

import { queryOptions, useQuery, useQueryClient } from "@tanstack/react-query";

import { requestReleaseFile } from "@/services/downloads/client";

function releaseFileOptions(path: string) {
  return queryOptions({
    queryKey: ["release-file", path] as const,
    queryFn: ({ signal }) => requestReleaseFile(path, signal),
    staleTime: 3_600_000,
    retry: false,
  });
}

export function useReleaseFile(path: string) {
  return useQuery(releaseFileOptions(path));
}

export function useFetchChecksum() {
  const client = useQueryClient();
  return async (path: string) => {
    const file = await client.fetchQuery(releaseFileOptions(path));
    if (file.kind !== "checksum") throw new Error("Expected a checksum");
    return file.text;
  };
}
