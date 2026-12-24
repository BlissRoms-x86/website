import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { ActionLink } from "@/components/ui/action-link";
import { ResourceLinks } from "@/components/ui/resource-links";

import { externalRoutes, routes } from "@/config/routes";

export function Community() {
  return (
    <Section id="get-involved" layout="split">
      <div>
        <SectionHeading
          emphasis="community."
          description={
            <>
              For years, our developers and contributors have adapted Android to PCs, sharing what
              they learn through open-source projects and real-world testing.{" "}
              <ActionLink href={routes.behindBlissOS}>
                Learn why human-led development matters and support our work.
              </ActionLink>
            </>
          }
        >
          Join the
        </SectionHeading>
        <ResourceLinks
          items={[
            { label: "Contribute", href: routes.contribute },
            { label: "Matrix", href: externalRoutes.matrix },
            { label: "Dev Telegram", href: externalRoutes.telegram },
          ]}
        />
      </div>
      <div id="bass" className="space-y-5">
        <h3>Building a device?</h3>
        <p>
          <ActionLink href={externalRoutes.navotpala}>Navotpala Tech</ActionLink> develops{" "}
          <ActionLink href={externalRoutes.bass}>Bass OS</ActionLink> for hardware vendors. Explore{" "}
          <ActionLink href={routes.bass}>shared projects</ActionLink>, including{" "}
          <ActionLink href={routes.lineout}>Lineout Core</ActionLink> and its{" "}
          <ActionLink href={externalRoutes.losTV}>public source</ActionLink>.
        </p>
      </div>
    </Section>
  );
}
