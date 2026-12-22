import { DownloadSimpleIcon } from "@phosphor-icons/react/dist/ssr/DownloadSimple";

import { ActionLink } from "@/components/ui/action-link";

import { ReleaseDetails } from "@/features/downloads/components/release-details";

import { cn } from "@/lib/utils";

import type { Release } from "@/services/downloads/schemas";
import { fileUrl } from "@/services/downloads/sourceforge";

type Asset = Release["assets"][number];
const previewCount = 3;
const dateFormat = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" });

function ReleaseFiles({ assets }: Readonly<{ assets: readonly Asset[] }>) {
  return (
    <ul className="divide-y divide-line">
      {assets.map((asset) => {
        const filename = asset.path.slice(asset.path.lastIndexOf("/") + 1);
        const name =
          asset.edition && asset.target && asset.target !== "x86_64_tablet"
            ? asset.target + " · " + asset.edition
            : filename;
        const date = asset.buildDate ?? asset.modified;
        const hasDetails = Boolean(asset.changelog || asset.checksums.length);
        const download = (
          <ActionLink
            href={fileUrl(asset.path).href + "/download"}
            title={filename}
            className={cn(
              "group flex min-w-0 flex-1 items-center gap-3 px-4 py-3 focus-visible:-outline-offset-2 sm:gap-5",
              asset.checksums.length > 0 && "pr-2",
              !hasDetails && "hover:bg-soft/60",
            )}
          >
            <span className="min-w-0 flex-1">
              <span className="block text-[15px] leading-snug font-semibold text-ink group-hover:text-brand">
                {name}
              </span>
              <span className="mt-1 flex flex-wrap items-center gap-x-3 text-xs">
                {date && <time dateTime={date}>{dateFormat.format(new Date(date))}</time>}
                <span className="font-mono">{asset.architecture}</span>
                <span>{asset.format.toUpperCase()}</span>
              </span>
            </span>
            <span className="font-mono text-xs">{asset.size}</span>
            <span className="grid size-9 shrink-0 place-items-center rounded-full bg-soft text-brand group-hover:bg-brand group-hover:text-page">
              <DownloadSimpleIcon size={18} aria-hidden="true" />
              <span className="sr-only">Download</span>
            </span>
          </ActionLink>
        );
        return (
          <li key={asset.path}>
            {hasDetails ? (
              <ReleaseDetails
                changelog={asset.changelog}
                checksums={asset.checksums}
                filename={filename}
              >
                {download}
              </ReleaseDetails>
            ) : (
              download
            )}
          </li>
        );
      })}
    </ul>
  );
}

export function ReleaseEntry({ release, label }: Readonly<{ release: Release; label: string }>) {
  const { id, assets } = release;
  const more = assets.length - previewCount;
  return (
    <section
      id={id}
      aria-labelledby={id + "-title"}
      className="relative pt-9 pb-3 max-nav:scroll-mt-32 wide:before:absolute wide:before:top-12 wide:before:-left-9 wide:before:size-2.5 wide:before:-translate-x-1/2 wide:before:rounded-full wide:before:bg-brand wide:before:ring-4 wide:before:ring-page"
    >
      <h3 id={id + "-title"}>Bliss OS {label}</h3>
      <div className="overflow-hidden rounded-2xl border border-line bg-surface text-muted-foreground">
        <ReleaseFiles assets={assets.slice(0, previewCount)} />
        {more > 0 && (
          <details className="group/files border-t border-line">
            <summary className="flex min-h-11 items-center justify-between px-4 text-sm font-semibold tracking-normal text-brand after:text-lg after:content-['+'] group-open/files:after:content-['−'] hover:bg-soft/60">
              <span className="group-open/files:hidden">
                Show {more} more {more === 1 ? "file" : "files"}
              </span>
              <span className="hidden group-open/files:inline">Show fewer files</span>
            </summary>
            <ReleaseFiles assets={assets.slice(previewCount)} />
          </details>
        )}
      </div>
    </section>
  );
}
