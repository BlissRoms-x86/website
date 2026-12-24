import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { ActionLink } from "@/components/ui/action-link";
import { DescriptionList } from "@/components/ui/description-list";
import { ResourceLinks } from "@/components/ui/resource-links";

import { contactEmails, externalRoutes } from "@/config/routes";

import { mailto } from "@/lib/mailto";

export function LicenseOptions() {
  return (
    <Section contained={false} id="options">
      <SectionHeading
        emphasis="license."
        description={
          <>
            <strong>
              Public images with Google services, Native Bridge, Widevine, proprietary fonts or
              services are for individuals only.
            </strong>{" "}
            Companies must obtain a commercial license from Navotpala Tech and any required vendor
            permissions before deploying these components.
          </>
        }
        descriptionClassName="mb-10 border-l-3 border-brand pl-6 max-sm:mb-7 max-sm:pl-4"
      >
        Choose a
      </SectionHeading>
      <DescriptionList>
        <div>
          <dt>GNU GPL v3</dt>
          <dd>
            Use the GPL option if you can meet its terms. Changes to source or images, including
            repackaging, removing system components and redistributing modified builds, must comply
            with applicable licenses.
          </dd>
        </div>
        <div>
          <dt>Commercial</dt>
          <dd>
            If you can’t meet GPL v3 terms, obtain a commercial license from{" "}
            <ActionLink href={externalRoutes.navotpala}>
              Navotpala Tech (Bliss Co-Labs Inc.)
            </ActionLink>
            . Discuss closed modifications, proprietary software and per-device terms before
            deployment.
          </dd>
        </div>
        <div>
          <dt>Education</dt>
          <dd>
            Students and educators at qualifying institutions and universities can request
            educational licenses.
          </dd>
        </div>
        <div>
          <dt>Add-ons and documentation</dt>
          <dd>
            Selected Bass OS add-ons are GPL-licensed. Commercial licenses cover all add-ons. Bliss
            OS documentation is available under GNU FDL 1.3 or commercial terms from Navotpala Tech.
          </dd>
        </div>
      </DescriptionList>
      <ResourceLinks
        items={[
          {
            label: "Request pricing",
            href: mailto(contactEmails.licensing, "Bliss OS License Pricing"),
          },
          {
            label: "Discuss a contract",
            href: mailto(contactEmails.licensing, "Development Contract Inquiry"),
          },
        ]}
      />
    </Section>
  );
}
