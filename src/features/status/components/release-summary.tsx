import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowRight";

import { ActionLink } from "@/components/ui/action-link";
import { DonutChart } from "@/components/ui/donut-chart";

import { labels, milestones } from "@/features/status/data/milestones";

type MilestoneState = keyof typeof labels;
const colors: Readonly<Record<MilestoneState, `#${string}`>> = {
  done: "#0080ff",
  working: "#26c8a9",
  open: "#a7b3d2",
};
const groups = (Object.keys(labels) as MilestoneState[]).map((state) => ({
  label: labels[state],
  color: colors[state],
  count: milestones.filter((item) => item.state === state).length,
}));

export function ReleaseSummary() {
  return (
    <ActionLink
      href="#milestones"
      className="block w-[83%] rotate-5 rounded-[4cqw] bg-surface p-[5.5cqw] shadow-[0_.7cqw_#a2acd266,0_5cqw_9cqw_-3cqw_#14267355] effects:transition-transform effects:duration-450 effects:hover:rotate-0"
    >
      <strong className="mb-[4cqw] flex items-center justify-between text-[4cqw] tracking-tighter">
        Release checklist
        <ArrowRightIcon />
      </strong>
      <DonutChart groups={groups} totalLabel="Milestones" />
    </ActionLink>
  );
}
