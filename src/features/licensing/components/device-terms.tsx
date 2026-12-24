import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { ResourceLinks } from "@/components/ui/resource-links";

import { externalRoutes } from "@/config/routes";

export function DeviceTerms() {
  return (
    <Section contained={false} id="product">
      <SectionHeading
        emphasis="devices?"
        description="Navotpala Tech offers evaluation builds, unattended installation, device tuning, OTA updates and long-term service through Bass OS. Rebranding tools may require additional licensing."
      >
        Shipping
      </SectionHeading>
      <ResourceLinks
        items={[
          { label: "Bass OS", href: externalRoutes.bass },
          { label: "Bass Toolkit", href: "https://bassos.navotpala.tech/#toolkit" },
          { label: "Android-Generic prototyping", href: externalRoutes.androidGeneric },
        ]}
      />
    </Section>
  );
}
