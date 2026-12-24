import { nodes } from "@/features/home/data/projects";

import { cn } from "@/lib/utils";

type DiagramProps = Readonly<{ active: number; onSelect: (index: number) => void }>;
export function NetworkDiagram({ active, onSelect }: DiagramProps) {
  return (
    <div
      className="diagram @container relative isolate mx-auto grid aspect-[1.55] w-full grid-cols-[21.33%_1fr_21.33%] grid-rows-3 place-items-center max-nav:max-w-lg max-sm:aspect-[1.38] max-sm:w-[94%] max-sm:grid-cols-[24%_1fr_24%]"
      role="group"
      aria-label="Bliss OS components"
    >
      <svg
        className="pointer-events-none absolute inset-0 size-full fill-none stroke-line stroke-[1.6]"
        aria-hidden="true"
        viewBox="0 0 600 360"
        preserveAspectRatio="none"
      >
        {nodes.map(({ label }, i) => {
          const x = i < 3 ? 64 : 536,
            y = 60 + 120 * (i % 3),
            mid = i < 3 ? 190 : 410;
          const path = `M${x} ${y} C${mid} ${y} ${mid} 180 300 180`;
          return (
            <g key={label} className={i === active ? "stroke-brand" : undefined}>
              <path d={path} />
              <path
                className={cn(
                  "[stroke-dasharray:12_88] [stroke-linecap:round] effects:animate-[transit_4.3s_linear_infinite]",
                  i === active
                    ? "stroke-brand stroke-[3.5] drop-shadow-[0_0_5px_#84f9ff] effects:[animation-duration:2.3s]"
                    : "stroke-(--glow) stroke-[2.5] drop-shadow-[0_0_4px_#827aff]",
                )}
                pathLength="100"
                d={path}
                style={{ animationDelay: -i * 0.58 + "s" }}
              />
            </g>
          );
        })}
      </svg>
      <div
        className="hub relative col-start-2 row-start-2 grid aspect-square w-[20cqw] place-items-center rounded-[30%] bg-linear-to-br from-[#819eff] via-[#4558fc] to-[#563ced] shadow-[inset_0_2px_3px_#ffffff90,0_6px_#2924a9,0_0_50px_#7380ff99] before:absolute before:inset-[-28%] before:-z-10 before:rounded-full before:border before:border-[#c6ceff42] after:absolute after:inset-[-61%] after:-z-10 after:rounded-full after:border after:border-[#c6ceff42] after:opacity-50 effects:before:animate-[breathe_4s_ease-in-out_infinite] effects:after:animate-[breathe_4s_-2s_ease-in-out_infinite]"
        role="img"
        aria-label="Bliss OS lotus"
      >
        <span className="brand-mark h-full w-3/4 bg-white" />
      </div>
      {nodes.map(({ icon: Icon, label }, i) => (
        <button
          className="relative grid place-items-center gap-1.5 bg-page px-2 py-1 text-[clamp(11px,2.4cqw,15px)] font-semibold text-muted-foreground hover:text-brand aria-pressed:text-brand max-sm:min-h-14 max-sm:px-1 max-sm:text-xs [&_svg]:text-[max(21px,5.7cqw)] max-sm:[&_svg]:size-6"
          type="button"
          key={label}
          aria-pressed={i === active}
          onClick={() => onSelect(i)}
          style={{ gridColumn: i < 3 ? 1 : 3, gridRow: (i % 3) + 1 }}
        >
          <Icon weight="duotone" aria-hidden="true" />
          {label}
        </button>
      ))}
    </div>
  );
}
