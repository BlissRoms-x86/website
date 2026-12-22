type Segment = Readonly<{ label: string; count: number; color: string }>;
type DonutChartProps = Readonly<{ groups: readonly Segment[]; totalLabel: string }>;

function chartGradient(groups: readonly Segment[], total: number) {
  let start = 0;
  const stops = groups
    .filter((group) => group.count > 0)
    .map(({ color, count }) => {
      const end = start + (100 * count) / total;
      const gap = Math.min(0.5, (end - start) / 2);
      const slice = `${color} ${start}% ${end - gap}%,var(--panel) ${end - gap}% ${end}%`;
      start = end;
      return slice;
    });
  return stops.length
    ? `radial-gradient(closest-side,var(--panel) 73%,transparent 74%),conic-gradient(${stops.join(",")})`
    : "var(--panel)";
}

// Size the ring and legend relative to the enclosing query container.
export function DonutChart({ groups, totalLabel }: DonutChartProps) {
  const total = groups.reduce((sum, group) => sum + group.count, 0);
  return (
    <div className="flex items-center justify-between">
      <b
        className="flex size-[32cqw] flex-col items-center justify-center rounded-full text-[2.35cqw] font-medium text-muted-foreground effects:animate-[donut-draw_1.25s_ease-out_backwards] effects:[mask:radial-gradient(closest-side,black_72%,transparent_73%),conic-gradient(black_var(--sweep),transparent_0)]"
        style={{ background: chartGradient(groups, total) }}
      >
        <span className="text-[8cqw] leading-none font-[650] text-ink">{total}</span>
        {totalLabel}
      </b>
      <ul className="w-[34cqw] space-y-[1.55cqw] text-[3cqw]">
        {groups.map(({ label, count, color }) => (
          <li className="flex items-center" key={label}>
            <span
              className="mr-[1.6cqw] size-[2cqw] rounded-full"
              style={{ backgroundColor: color }}
            />
            {label} <strong className="ml-auto">{count}</strong>
          </li>
        ))}
      </ul>
    </div>
  );
}
