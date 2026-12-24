"use client";

import { useSearchParams } from "next/navigation";

import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/csr/ArrowUpRight";

import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { SectionNav } from "@/components/layout/section-nav";
import { ActionLink } from "@/components/ui/action-link";

import { ReleaseEntry } from "@/features/downloads/components/release-entry";
import {
  BuildFilters,
  ReleaseFilterLink,
  filterReleases,
  historyHref,
  readReleaseFilters,
} from "@/features/downloads/components/release-filters";

import { externalRoutes } from "@/config/routes";

import type { Release } from "@/services/downloads/schemas";
import { sourceForgeRoot } from "@/services/downloads/sourceforge";

type Category = Release["category"];
const categories = [
  {
    value: "iso",
    label: "ISO images",
    note: "These installation images are archived and no longer receive updates.",
  },
  {
    value: "ota",
    label: "OTA updates",
    note: "These ZIP packages are for specific builds and devices. They aren’t installation images.",
  },
  {
    value: "legacy",
    label: "Legacy",
    note: "These older releases include experimental builds and nightlies. They’re unsupported.",
  },
] as const satisfies readonly { value: Category; label: string; note: string }[];

function versionLabel({ series, version }: Release) {
  const suffix = version ?? "(unversioned)";
  switch (series) {
    case "BlissOSZenith":
      return "Zenith " + suffix;
    case "desktopalpha":
      return "Desktop Alpha " + suffix;
    case "nightly":
      return "Nightly " + suffix;
    case "udoo":
      return "UDOO " + suffix;
    case "bleeding_edge":
      return "Experimental " + suffix;
    case "Nougat stable - Unsupported":
      return "Nougat " + suffix;
    default:
      return suffix;
  }
}

export function ReleaseHistory({ releases }: Readonly<{ releases: readonly Release[] }>) {
  const params = useSearchParams();
  const filters = readReleaseFilters(params);
  const { category } = filters;
  const { entries, ...options } = filterReleases(releases, filters);
  const links = entries.map((release) => ({ id: release.id, label: versionLabel(release) }));
  const count = entries.reduce((total, entry) => total + entry.assets.length, 0);
  return (
    <Section id="releases" aria-labelledby="history-heading">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <SectionHeading id="history-heading" emphasis="history.">
          Release
        </SectionHeading>
        <ActionLink
          variant="text"
          className="text-brand"
          href={
            category === "ota"
              ? sourceForgeRoot.href + "OTA/"
              : category === "legacy"
                ? externalRoutes.archive + "Archive/"
                : externalRoutes.archive
          }
        >
          View on SourceForge <ArrowUpRightIcon aria-hidden="true" size={17} />
        </ActionLink>
      </div>
      <div className="mt-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-line">
        <nav aria-label="Release categories" className="flex gap-5 max-sm:gap-3">
          {categories.map(({ value, label }) => (
            <ReleaseFilterLink
              key={value}
              href={historyHref({ category: value })}
              aria-current={value === category ? "page" : undefined}
              className="border-b-2 border-transparent py-3 text-sm font-semibold hover:text-ink aria-[current=page]:border-brand aria-[current=page]:text-brand"
            >
              {label}
            </ReleaseFilterLink>
          ))}
        </nav>
        <span className="py-2 font-mono text-xs">
          {count} {count === 1 ? "file" : "files"}
        </span>
      </div>
      <p className="mt-4 text-sm">{categories.find((item) => item.value === category)?.note}</p>
      <BuildFilters {...options} />
      {entries.length ? (
        <div className="mt-6 grid grid-cols-1 wide:grid-cols-[24%_minmax(0,1fr)] wide:gap-[5%]">
          <SectionNav key={historyHref(options.selected)} label="Release versions" items={links} />
          <div className="relative min-w-0 wide:pl-9 wide:before:absolute wide:before:top-13 wide:before:bottom-0 wide:before:left-0 wide:before:w-px wide:before:bg-line">
            {entries.map((release) => (
              <ReleaseEntry key={release.id} release={release} label={versionLabel(release)} />
            ))}
          </div>
        </div>
      ) : (
        <p className="mt-8">
          No builds match this selection.{" "}
          <ReleaseFilterLink href={historyHref({ category })}>Clear filters</ReleaseFilterLink>
        </p>
      )}
    </Section>
  );
}
