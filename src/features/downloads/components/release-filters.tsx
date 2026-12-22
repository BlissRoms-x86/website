import { ActionLink } from "@/components/ui/action-link";

import { routes } from "@/config/routes";

import type { Release } from "@/services/downloads/schemas";

type Asset = Release["assets"][number];
export type ReleaseFilters = Readonly<{
  category: Release["category"];
  edition?: string;
  target?: string;
}>;

export function historyHref({ category, edition, target }: ReleaseFilters) {
  const params = new URLSearchParams();
  if (category !== "iso") params.set("category", category);
  if (edition) params.set("edition", edition);
  if (target) params.set("target", target);
  return routes.download + (params.size ? "?" + params.toString() : "") + "#releases";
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
              <ActionLink
                key={value ?? "all"}
                href={href}
                aria-current={active ? "true" : undefined}
                className="rounded-full px-3 py-1.5 text-sm font-medium hover:text-ink aria-[current=true]:bg-soft aria-[current=true]:text-brand pointer-coarse:py-2"
              >
                {value === "x86_64_tablet" ? "Tablet" : (value ?? "All")}
              </ActionLink>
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
