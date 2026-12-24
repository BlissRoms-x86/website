import type { Icon } from "@phosphor-icons/react";

import { cn } from "@/lib/utils";

type Segment = Readonly<{
  value: string;
  label: string;
  icon?: Icon;
}>;

type SegmentedControlProps = Readonly<{
  name: string;
  legend: string;
  items: readonly Segment[];
  className?: string;
  active: number;
  onSelect: (index: number) => void;
}>;

export function SegmentedControl({
  name,
  legend,
  items,
  className,
  active,
  onSelect,
}: SegmentedControlProps) {
  return (
    <fieldset className={cn("@container max-w-full min-w-0", className)}>
      <legend className="sr-only">{legend}</legend>
      <div className="w-full max-w-md scrollbar-none overflow-x-auto overscroll-x-contain rounded-full bg-soft p-0.5 inset-ring inset-ring-brand/10 [&::-webkit-scrollbar]:hidden">
        <div className="relative grid min-w-68 auto-cols-fr grid-flow-col">
          <span
            aria-hidden="true"
            className="absolute inset-y-0 left-0 rounded-full bg-surface shadow-sm inset-ring inset-ring-brand/25 effects:transition-transform effects:duration-300 effects:ease-out"
            style={{ width: `${100 / items.length}%`, transform: `translateX(${active * 100}%)` }}
          />
          {items.map(({ value, label, icon: Icon }, index) => (
            <label key={value} className="relative cursor-pointer">
              <input
                type="radio"
                name={name}
                value={value}
                aria-label={label}
                className="peer sr-only"
                checked={active === index}
                onChange={() => onSelect(index)}
              />
              <span
                className={cn(
                  "flex min-h-9 items-center justify-center gap-1.5 rounded-full text-xs font-semibold whitespace-nowrap text-muted-foreground peer-checked:text-ink peer-focus-visible:outline-2 peer-focus-visible:-outline-offset-4 peer-focus-visible:outline-current peer-not-checked:hover:text-ink @md:text-[13px] pointer-coarse:min-h-11 effects:transition-colors effects:duration-200",
                  Icon &&
                    "@max-md:gap-1 @max-xs:gap-0.5 @max-xs:text-[11px] max-nav:pointer-coarse:min-h-10",
                )}
              >
                {Icon && (
                  <Icon aria-hidden="true" size={17} className="shrink-0 @max-md:size-3.5" />
                )}
                <span>{label}</span>
              </span>
            </label>
          ))}
        </div>
      </div>
    </fieldset>
  );
}
