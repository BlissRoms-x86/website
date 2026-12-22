import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { ResourceLinks } from "@/components/ui/resource-links";

import { ProjectExplorer } from "@/features/projects/components/project-explorer";
import { core } from "@/features/projects/data/projects";

import { externalRoutes, routes } from "@/config/routes";

export function CoreProjects() {
  return (
    <Section id="core">
      <div className="flex flex-wrap items-center justify-between gap-5 max-sm:gap-2 [&_.references]:mt-0!">
        <SectionHeading
          className="text-[clamp(36px,5vw,74px)] max-sm:text-[clamp(32px,9vw,46px)]"
          emphasis="hood."
        >
          Under the
        </SectionHeading>
        <ResourceLinks
          items={[
            { label: "Contributor guide", href: routes.contribute },
            { label: "Gerrit", href: externalRoutes.gerrit },
            { label: "Docs", href: externalRoutes.docs },
          ]}
        />
      </div>
      <ProjectExplorer items={core} />
    </Section>
  );
}
