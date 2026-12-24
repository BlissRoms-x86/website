import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { Filters } from "@/components/ui/filters";

import { labels, milestones } from "@/features/status/data/milestones";

import { release } from "@/config/release";

import { cn } from "@/lib/utils";

// Match the selected radio without hydrating the list.
const filterClasses = {
  done: "group-has-[[data-filter]:checked:not([value=all],[value=done])]/filter:hidden",
  working: "group-has-[[data-filter]:checked:not([value=all],[value=working])]/filter:hidden",
  open: "group-has-[[data-filter]:checked:not([value=all],[value=open])]/filter:hidden",
} satisfies Record<keyof typeof labels, string>;

export function ReleaseMilestones() {
  return (
    <Section className="group/filter" id="milestones" layout="split">
      <div className="min-w-0 wide:sticky wide:top-11">
        <SectionHeading
          emphasis="milestones."
          description={`${release.schedule} Updated ${release.updated}.`}
        >
          Release
        </SectionHeading>
        <Filters
          options={labels}
          name="status"
          legend="Filter status"
          resultsId="milestone-results"
        />
      </div>
      <ol
        id="milestone-results"
        className="relative scroll-mt-11 pl-3 before:absolute before:top-3.5 before:bottom-0 before:left-3 before:w-px before:bg-line max-nav:scroll-mt-22 max-sm:pl-2 max-sm:before:left-2 max-sm:[&_li:not(:last-child)]:pb-6"
      >
        {milestones.map(({ state, title, body }) => (
          <li
            className={cn(
              "relative pb-9 pl-9 before:absolute before:top-2 before:-left-1.5 before:size-3.25 before:rounded-full before:bg-current before:ring-5 before:ring-page last:pb-0 data-[state=done]:text-brand data-[state=open]:text-muted-foreground data-[state=open]:before:border-2 data-[state=open]:before:bg-page data-[state=working]:text-success max-sm:pl-6",
              filterClasses[state],
            )}
            key={title}
            data-state={state}
          >
            <span className="text-xs font-semibold tracking-widest uppercase">{labels[state]}</span>
            <h3 className="mt-1">{title}</h3>
            <p className="text-muted-foreground">{body}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
