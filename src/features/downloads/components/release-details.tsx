"use client";

import { useState } from "react";

import { useQuery } from "@tanstack/react-query";
import { toast } from "sonner";

import { ActionLink } from "@/components/ui/action-link";

import { fetchJson } from "@/lib/api/client";

import { releaseFileSchema } from "@/services/downloads/release-file";
import { fileUrl } from "@/services/downloads/sourceforge";

async function copyChecksum(value: string) {
  try {
    await navigator.clipboard.writeText(value);
    toast.success("Checksum copied");
  } catch {
    toast.error("Select the checksum and copy it manually.");
  }
}

function Preview({ path }: Readonly<{ path: string }>) {
  const { data, isFetching, refetch } = useQuery({
    queryKey: ["release-file", path],
    queryFn: ({ signal }) =>
      fetchJson("/api/releases/file?" + new URLSearchParams({ path }), releaseFileSchema, signal),
    staleTime: 3600000,
    retry: false,
  });
  if (!data)
    return (
      <div role="status">
        {isFetching ? (
          "Loading…"
        ) : (
          <>
            Preview unavailable.{" "}
            <button
              type="button"
              className="font-semibold text-brand"
              onClick={() => void refetch()}
            >
              Retry
            </button>
          </>
        )}
      </div>
    );
  if (data.kind === "changelog")
    return (
      <pre
        tabIndex={0}
        className="max-h-64 overflow-auto overscroll-contain font-sans text-sm leading-relaxed whitespace-pre-wrap"
      >
        {data.text}
      </pre>
    );
  return (
    <div>
      <div className="mb-1 flex items-center justify-between font-semibold">
        {data.algorithm}
        <button
          type="button"
          className="py-1 text-brand hover:text-ink"
          onClick={() => void copyChecksum(data.text)}
        >
          Copy checksum
        </button>
      </div>
      <code className="block font-mono text-xs break-all select-all">{data.text}</code>
    </div>
  );
}

export function ReleaseDetails({ paths }: Readonly<{ paths: string[] }>) {
  const [open, setOpen] = useState(false);
  return (
    <details
      onToggle={(event) => setOpen(event.currentTarget.open)}
      className="group/details px-4 pb-2 text-sm"
    >
      <summary className="flex min-h-8 w-fit items-center gap-2 text-xs font-semibold tracking-normal text-brand after:text-base after:content-['+'] group-open/details:after:content-['−'] hover:text-ink">
        {paths.map((path) => (path.endsWith(".txt") ? "Changelog" : "Checksum")).join(" · ")}
      </summary>
      {paths.map((path) => (
        <div key={path} className="my-2 rounded-xl bg-soft/50 p-3">
          {open && <Preview path={path} />}
          <ActionLink
            className="mt-2 inline-flex py-1 text-xs font-semibold text-brand hover:underline"
            href={fileUrl(path).href + "/download"}
          >
            Download {path.endsWith(".txt") ? "changelog" : "checksum file"}
          </ActionLink>
        </div>
      ))}
    </details>
  );
}
