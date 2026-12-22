"use client";

import { type ReactNode, useId, useState } from "react";

import { CopyIcon } from "@phosphor-icons/react/dist/csr/Copy";
import { queryOptions, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";

import { ActionLink } from "@/components/ui/action-link";
import { IconButton } from "@/components/ui/icon-button";

import { Changelog } from "@/features/downloads/components/changelog";

import { fetchJson } from "@/lib/api/client";

import { releaseFileSchema } from "@/services/downloads/release-file";
import { fileUrl } from "@/services/downloads/sourceforge";

function fileQuery(path: string) {
  return queryOptions({
    queryKey: ["release-file", path],
    queryFn: ({ signal }) =>
      fetchJson("/api/releases/file?" + new URLSearchParams({ path }), releaseFileSchema, signal),
    staleTime: 3_600_000,
    retry: false,
  });
}

function Preview({ path }: Readonly<{ path: string }>) {
  const { data, isFetching, refetch } = useQuery(fileQuery(path));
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
  if (data.kind === "changelog") return <Changelog text={data.text} />;
  return (
    <div>
      <div className="mb-1 font-semibold">{data.algorithm}</div>
      <code className="block font-mono text-xs break-all select-all">{data.text}</code>
    </div>
  );
}

type DetailsProps = Readonly<{
  children: ReactNode;
  changelog: string | null;
  checksums: readonly string[];
  filename: string;
}>;

export function ReleaseDetails({ children, changelog, checksums, filename }: DetailsProps) {
  const [active, setActive] = useState<string | null>(null);
  const [copying, setCopying] = useState(false);
  const id = useId();
  const client = useQueryClient();
  const paths = changelog ? [changelog, ...checksums] : checksums;
  const checksum = checksums.find((path) => path === active) ?? checksums[0];

  async function copyChecksum(path: string) {
    setCopying(true);
    try {
      const value = client.fetchQuery(fileQuery(path)).then((file) => {
        if (file.kind !== "checksum") throw new Error("Expected a checksum");
        return file.text;
      });
      // Safari requires the clipboard call to start during the click.
      if (typeof ClipboardItem !== "undefined" && navigator.clipboard?.write) {
        await navigator.clipboard.write([
          new ClipboardItem({
            "text/plain": value.then((text) => new Blob([text], { type: "text/plain" })),
          }),
        ]);
      } else {
        const text = await value;
        await navigator.clipboard.writeText(text);
      }
      toast.success("Checksum copied");
    } catch {
      setActive(path);
      toast.error("Couldn’t copy the checksum. Select it manually or download the file.");
    } finally {
      setCopying(false);
    }
  }

  return (
    <>
      <div className="flex items-center transition-colors hover:bg-soft/60 has-focus-visible:bg-soft/60">
        {children}
        {checksum && (
          <IconButton
            aria-label={"Copy checksum for " + filename}
            title="Copy checksum"
            disabled={copying}
            aria-busy={copying}
            onClick={() => void copyChecksum(checksum)}
            className="mr-3 shrink-0 text-brand disabled:opacity-50"
          >
            <CopyIcon size={18} aria-hidden="true" />
          </IconButton>
        )}
      </div>
      <div className="px-4 pb-2 text-sm">
        <div className="flex flex-wrap gap-x-5">
          {paths.map((path, index) => (
            <button
              type="button"
              key={path}
              aria-expanded={active === path}
              aria-controls={id + index}
              className="flex min-h-8 items-center gap-1.5 text-xs font-semibold text-brand after:text-base after:content-['+'] hover:text-ink aria-expanded:after:content-['−']"
              onClick={() => setActive(active === path ? null : path)}
            >
              {path === changelog
                ? "Changelog"
                : checksums.length === 1
                  ? "Checksum"
                  : path.split(".").at(-1)?.toUpperCase()}
            </button>
          ))}
        </div>
        {paths.map((path, index) => (
          <div
            key={path}
            id={id + index}
            hidden={active !== path}
            className="my-2 rounded-xl bg-soft/50 p-3"
          >
            {active === path && <Preview path={path} />}
            <ActionLink
              className="mt-2 inline-flex py-1 text-xs font-semibold text-brand hover:underline"
              href={fileUrl(path).href + "/download"}
            >
              Download {path === changelog ? "changelog" : "checksum file"}
            </ActionLink>
          </div>
        ))}
      </div>
    </>
  );
}
