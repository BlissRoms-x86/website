import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { ActionLink } from "@/components/ui/action-link";
import { Disclosure } from "@/components/ui/disclosure";
import { ResourceLinks } from "@/components/ui/resource-links";

import { externalRoutes, routes } from "@/config/routes";

export function DeviceProjects() {
  return (
    <Section id="how-it-flows" layout="split">
      <div>
        <SectionHeading
          emphasis="to devices."
          description={
            <>
              <ActionLink href={externalRoutes.blissLabs}>BlissLabs</ActionLink> hosts the
              community. <ActionLink href={externalRoutes.navotpala}>Navotpala Tech</ActionLink>{" "}
              funds infrastructure, contributes patches and offers commercial development, licensing
              and long-term support.
            </>
          }
        >
          From community
        </SectionHeading>
        <ResourceLinks
          items={[
            { label: "Support", href: routes.support },
            { label: "Licensing", href: routes.licensing },
          ]}
        />
      </div>
      <div id="bass" className="space-y-5">
        <h3>Bass OS</h3>
        <p>
          <ActionLink href={externalRoutes.bass}>Bass OS</ActionLink> is Navotpala’s commercial
          distribution. <ActionLink href="https://github.com/Bliss-Bass">Bliss-Bass</ActionLink>{" "}
          publishes selected code, including ARM and Raspberry Pi work. Proprietary extras require
          separate rights.
        </p>
        <Disclosure id="lineout" summary="Lineout Core · Android 16">
          <p>
            LineageOS for x86_64 powers tablet, desktop, TV and automotive builds. Bliss OS and
            Android-Generic share its Mesa fork.
          </p>
          <ResourceLinks
            items={[
              { label: "Source", href: externalRoutes.losTV },
              { label: "Mesa", href: externalRoutes.mesa },
              { label: "Android 14 fork", href: externalRoutes.bassLineage },
            ]}
          />
          <p>
            The Android 14 fork is a reference snapshot. Don’t file Bliss or Bass issues with the
            independent <ActionLink href={externalRoutes.lineageTV}>TV-x86 project</ActionLink>.
          </p>
        </Disclosure>
        <Disclosure id="submix" summary="Submix · Debian and Waydroid">
          <p>
            Debian handles display, input and networking on x86_64. LineageOS 23 (Android 16) runs
            in Waydroid LXC. Cage is the default compositor, with Weston or X11 fallbacks.
          </p>
          <p>
            Source includes the live USB, installer, boot overrides, root filesystem and initrd.
            Submix is separate from the Bliss OS ISO.
          </p>
          <ResourceLinks
            items={[
              { label: "Source", href: externalRoutes.bassSubmix },
              {
                label: "Architecture",
                href: "https://github.com/Bliss-Bass/bass-submix/blob/ax86-waydroid/ARCHITECTURE.md",
              },
            ]}
          />
        </Disclosure>
      </div>
    </Section>
  );
}
