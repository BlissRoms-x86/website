import { Section } from "@/components/layout/section";
import { SectionDescription } from "@/components/layout/section-description";
import { SectionHeading } from "@/components/layout/section-heading";
import { ActionLink } from "@/components/ui/action-link";
import { ResourceLinks } from "@/components/ui/resource-links";

import { release } from "@/config/release";
import { externalRoutes, routes } from "@/config/routes";

export function NextSteps() {
  return (
    <Section
      className="text-center [&_.references]:justify-center [&_h2]:mx-auto [&_p]:mx-auto"
      id="status"
    >
      <SectionHeading emphasis="next?">What’s</SectionHeading>
      <div className="space-y-5">
        <SectionDescription as="p">
          {release.availability} while we update the{" "}
          <ActionLink href={externalRoutes.docs}>guides</ActionLink>, secure build servers and test
          hardware. <ActionLink href={routes.download}>Earlier releases</ActionLink> are unsupported
          and won’t upgrade to the new system.
        </SectionDescription>
        <ResourceLinks
          items={[
            { label: "Release progress", href: routes.status },
            { label: "Test a PC", href: routes.docsTesting },
            { label: "Lend a server", href: routes.support },
          ]}
        />
      </div>
    </Section>
  );
}
