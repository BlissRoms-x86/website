import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { ActionLink } from "@/components/ui/action-link";

import { externalRoutes, routes } from "@/config/routes";

export function UpgradeNotes() {
  return (
    <Section layout="split">
      <SectionHeading emphasis="Bliss OS?">Already running</SectionHeading>
      <div className="space-y-5">
        <p>
          The next release requires a <strong>clean install</strong>. Older builds can’t upgrade by
          OTA or sideloading.
        </p>
        <p>
          <ActionLink href={routes.download}>Archived images</ActionLink> receive no updates or
          official support. General Telegram and Discord support is paused. Development chat remains
          open for <ActionLink href={routes.contribute}>contributors</ActionLink>.
        </p>
        <p>
          Hardware vendors can find separate device images and terms at{" "}
          <ActionLink href={externalRoutes.bass}>Bass OS</ActionLink>.
        </p>
      </div>
    </Section>
  );
}
