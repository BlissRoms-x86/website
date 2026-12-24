"use client";

import type { ComponentProps } from "react";

import { routes } from "@/config/routes";

import type { Release } from "@/services/downloads/schemas";

type Asset = Release["assets"][number];
export type ReleaseFilters = Readonly<{
  category: Release["category"];
  edition?: string;
  target?: string;
}>;

export function readReleaseFilters(params: Pick<URLSearchParams, "getAll">): ReleaseFilters {
  function singleValue(key: string) {
    const values = params.getAll(key);
    return values.length === 1 ? values[0] : undefined;
  }
  const category = singleValue("category");
  return {
    category: category === "ota" || category === "legacy" ? category : "iso",
    edition: singleValue("edition"),
    target: singleValue("target"),
  };
}

export function historyHref({ category, edition, target }: ReleaseFilters) {
  const params = new URLSearchParams();
  if (category !== "iso") params.set("category", category);
  if (edition) params.set("edition", edition);
  if (target) params.set("target", target);
  return routes.download + (params.size ? "?" + params.toString() : "") + "#releases";
}

// A real href preserves opening in a new tab and navigation without JavaScript.
// Ordinary clicks update the App Router's search params without a route request.
export function ReleaseFilterLink({
  href,
  ...props
}: Readonly<Omit<ComponentProps<"a">, "href" | "onClick"> & { href: string }>) {
  return (
    <a
      {...props}
      href={href}
      onClick={(event) => {
        if (
          event.defaultPrevented ||
          event.button !== 0 ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey
        )
          return;
        event.preventDefault();
        if (window.location.href !== event.currentTarget.href) {
          window.history.pushState(null, "", href);
        }
      }}
    />
  );
}

export function filterReleases(releases: readonly Release[], filters: ReleaseFilters) {
  const available = releases.filter((item) => item.category === filters.category);
  const files = available.flatMap((item) => item.assets);
  const options = (key: "edition" | "target") =>
    Array.from(new Set(files.flatMap((asset) => asset[key] ?? []))).sort();
  const editions = options("edition");
  const targets = options("target");
  const selected: ReleaseFilters = {
    category: filters.category,
    edition: editions.find((value) => value === filters.edition),
    target: targets.find((value) => value === filters.target),
  };
  const entries = available
    .map((entry) => ({
      ...entry,
      assets: entry.assets.filter(
        (asset) =>
          (!selected.edition || asset.edition === selected.edition) &&
          (!selected.target || asset.target === selected.target),
      ),
    }))
    .filter((entry) => entry.assets.length);
  return { entries, files, editions, targets, selected };
}

type FilterProps = Readonly<{
  selected: ReleaseFilters;
  files: readonly Asset[];
  editions: readonly string[];
  targets: readonly string[];
}>;

export function BuildFilters({ selected, files, editions, targets }: FilterProps) {
  if (!editions.length && !targets.length) return null;
  function choices(key: "edition" | "target", label: string, values: readonly string[]) {
    if (!values.length) return null;
    const other = key === "edition" ? "target" : "edition";
    return (
      <nav aria-label={label} className="flex items-baseline gap-2">
        <span className="w-14 shrink-0 text-xs font-medium">{label}</span>
        <div className="flex flex-wrap gap-1">
          {[undefined, ...values].map((value) => {
            const active = selected[key] === value;
            // Switching OTA editions can also change the only compatible device.
            const keepOther =
              !value ||
              files.some((file) => file[key] === value && file[other] === selected[other]);
            const href = historyHref({
              ...selected,
              [key]: value,
              [other]: keepOther ? selected[other] : undefined,
            });
            return (
              <ReleaseFilterLink
                key={value ?? "all"}
                href={href}
                aria-current={active ? "true" : undefined}
                className="rounded-full px-3 py-1.5 text-sm font-medium hover:text-ink aria-[current=true]:bg-soft aria-[current=true]:text-brand pointer-coarse:py-2"
              >
                {value === "x86_64_tablet" ? "Tablet" : (value ?? "All")}
              </ReleaseFilterLink>
            );
          })}
        </div>
      </nav>
    );
  }
  return (
    <div className="mt-4 grid gap-2">
      {choices("edition", "Edition", editions)}
      {choices("target", "Device", targets)}
    </div>
  );
}
