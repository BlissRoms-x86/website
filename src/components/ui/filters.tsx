"use client";

import { motionAllowed } from "@/hooks/useMotion";

type FiltersProps = Readonly<{
  name: string;
  legend: string;
  allLabel?: string;
  resultsId?: string;
  options: Readonly<Record<string, string>>;
}>;

export function Filters({ name, legend, allLabel = "All", options, resultsId }: FiltersProps) {
  function revealResults() {
    if (!resultsId) return;
    const results = document.getElementById(resultsId);
    if (!results) return;

    const top = results.getBoundingClientRect().top;
    const margin = parseFloat(getComputedStyle(results).scrollMarginTop) || 0;
    if (top >= margin - 1 && top <= window.innerHeight - 120) return;

    results.scrollIntoView({ block: "start", behavior: motionAllowed() ? "smooth" : "instant" });
  }

  return (
    <fieldset className="flex min-w-0 flex-wrap gap-x-5 gap-y-1 max-sm:gap-x-3">
      <legend className="sr-only">{legend}</legend>
      {Object.entries({ all: allLabel, ...options }).map(([value, label]) => (
        <label key={value} className="cursor-pointer">
          <input
            type="radio"
            className="peer sr-only"
            data-filter=""
            name={name}
            value={value}
            onChange={resultsId ? revealResults : undefined}
            defaultChecked={value === "all"}
          />
          <span className="inline-block border-b-2 border-transparent py-2 text-sm font-semibold peer-checked:border-brand peer-checked:text-brand peer-focus-visible:outline-2 pointer-coarse:py-3">
            {label}
          </span>
        </label>
      ))}
    </fieldset>
  );
}
