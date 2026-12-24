import { Section } from "@/components/layout/section";
import { SectionDescription } from "@/components/layout/section-description";
import { SectionHeading } from "@/components/layout/section-heading";
import { ResourceLinks } from "@/components/ui/resource-links";

import { contactEmails, externalRoutes, routes } from "@/config/routes";

import { mailto } from "@/lib/mailto";

export function HardwarePartners() {
  return (
    <Section layout="split">
      <SectionHeading emphasis="hardware?">Shipping</SectionHeading>
      <div>
        <SectionDescription as="p">
          Support shared infrastructure or explore branded images, kiosks and commercial terms.
        </SectionDescription>
        <ResourceLinks
          items={[
            {
              label: "Corporate sponsorship",
              href: mailto(contactEmails.general, "Corporate infrastructure sponsorship"),
            },
            { label: "Bass OS", href: externalRoutes.bass },
            { label: "Licensing", href: routes.licensing },
          ]}
        />
      </div>
    </Section>
  );
}
