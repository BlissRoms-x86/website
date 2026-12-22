import { ImageSection } from "@/components/layout/image-section";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { ActionLink } from "@/components/ui/action-link";
import { ResourceLinks } from "@/components/ui/resource-links";

import { externalRoutes, routes } from "@/config/routes";

export function FirstBoot() {
  return (
    <Section id="projects">
      <SectionHeading emphasis="to desktop.">From first boot</SectionHeading>
      <ImageSection
        src="/images/screenshots/bliss-os-15-windows.webp"
        width={768}
        height={432}
        alt="Browser and settings side by side in Bliss OS 15"
        caption="Bliss OS 15 · Multiple windows"
      >
        <ol className="space-y-9 [counter-reset:step] max-sm:space-y-6 [&_li]:relative [&_li]:pl-14 [&_li]:[counter-increment:step] [&_li]:before:absolute [&_li]:before:left-0 [&_li]:before:text-brand [&_li]:before:tabular-nums [&_li]:before:content-[counter(step,decimal-leading-zero)] max-sm:[&_li]:pl-9">
          <li>
            <h3>Install</h3>
            <p>
              <ActionLink href={externalRoutes.anandaRepository}>Ānanda Āropa</ActionLink> brings a
              graphical installer and{" "}
              <ActionLink href={externalRoutes.bootScripts}>new boot environment</ActionLink> to
              x86_64.
            </p>
          </li>
          <li>
            <h3>Run Android</h3>
            <p>
              <ActionLink href={externalRoutes.github}>BlissOS</ActionLink> and{" "}
              <ActionLink href={externalRoutes.x86}>BlissRoms-x86</ActionLink> adapt Android for PCs
              using <ActionLink href={externalRoutes.androidGeneric}>Android-Generic</ActionLink>{" "}
              <ActionLink href={externalRoutes.androidGenericRepository}>
                tools and kernels
              </ActionLink>
              .
            </p>
          </li>
          <li>
            <h3>Work and play</h3>
            <p>
              Resize windows, pin apps and map touch controls to your keyboard with{" "}
              <ActionLink href={routes.apps}>desktop tools</ActionLink>.
            </p>
          </li>
        </ol>
      </ImageSection>
      <ResourceLinks
        items={[
          { label: "All projects", href: routes.projects },
          { label: "Propose an app", href: routes.proposeApp },
        ]}
      />
    </Section>
  );
}
