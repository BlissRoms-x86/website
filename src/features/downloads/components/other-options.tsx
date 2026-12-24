import { DevicesIcon } from "@phosphor-icons/react/dist/ssr/Devices";
import { MoonIcon } from "@phosphor-icons/react/dist/ssr/Moon";
import { TerminalIcon } from "@phosphor-icons/react/dist/ssr/Terminal";

import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { ActionLink } from "@/components/ui/action-link";
import { DescriptionList } from "@/components/ui/description-list";

import { externalRoutes, routes } from "@/config/routes";

export function OtherOptions() {
  return (
    <Section>
      <SectionHeading emphasis="to start.">Other ways</SectionHeading>
      <DescriptionList
        layout="grid"
        className="mt-10 [&>div]:border-t [&>div]:border-line [&>div]:pt-6"
      >
        <div>
          <dt>
            <TerminalIcon className="mb-5 text-brand" weight="duotone" size={35} />
            Build from source
          </dt>
          <dd>
            Confirm the branch on <ActionLink href={externalRoutes.matrix}>Matrix</ActionLink> or{" "}
            <ActionLink href={externalRoutes.telegram}>Telegram</ActionLink> before syncing the{" "}
            <ActionLink href={externalRoutes.manifest}>platform manifest</ActionLink>.
          </dd>
        </div>
        <div>
          <dt>
            <MoonIcon className="mb-5 text-brand" weight="duotone" size={35} />
            Help restore nightlies
          </dt>
          <dd>
            <ActionLink href={routes.support}>Lend a build machine</ActionLink> or{" "}
            <ActionLink href={routes.contribute}>help test the installer</ActionLink>.
          </dd>
        </div>
        <div>
          <dt>
            <DevicesIcon className="mb-5 text-brand" weight="duotone" size={35} />
            Shipping hardware?
          </dt>
          <dd>
            <ActionLink href={externalRoutes.bass}>Bass OS</ActionLink> offers separate device
            images and licensing for kiosks, ARM, x86_64 and VirtIO.
          </dd>
        </div>
      </DescriptionList>
    </Section>
  );
}
