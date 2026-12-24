import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { Filters } from "@/components/ui/filters";
import { ResourceLinks } from "@/components/ui/resource-links";

import { taskLabels, tasks } from "@/features/contribute/data/tasks";

import { cn } from "@/lib/utils";

// Match the selected radio without hydrating the list.
const filterClasses = {
  code: "group-has-[[data-filter]:checked:not([value=all],[value=code])]/filter:hidden",
  apps: "group-has-[[data-filter]:checked:not([value=all],[value=apps])]/filter:hidden",
  docs: "group-has-[[data-filter]:checked:not([value=all],[value=docs])]/filter:hidden",
} satisfies Record<keyof typeof taskLabels, string>;

export function TaskList() {
  return (
    <Section className="group/filter" id="tasks">
      <div className="flex flex-wrap items-center justify-between gap-6">
        <SectionHeading emphasis="task.">Find a</SectionHeading>
        <Filters options={taskLabels} name="tasks" legend="Filter tasks" allLabel="All areas" />
      </div>
      <div className="mt-8 divide-y divide-line max-sm:mt-3">
        {tasks.map(({ track, title, text, links, id }) => (
          <div
            key={title}
            className={cn(
              "grid gap-3 py-7 max-sm:gap-1 max-sm:py-5 md:grid-cols-[35%_60%] md:items-baseline md:gap-[5%] max-sm:[&_.references]:mt-1 max-sm:[&_h3]:gap-2",
              filterClasses[track],
            )}
            data-track={track}
            id={id}
          >
            <h3 className="flex items-center gap-4">
              <span
                className="size-2 shrink-0 rounded-full bg-brand in-data-[track=apps]:bg-violet-500 in-data-[track=docs]:bg-teal-500"
                aria-hidden="true"
              />
              {title}
            </h3>
            <div>
              <p>{text}</p>
              <ResourceLinks items={links} />
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}
