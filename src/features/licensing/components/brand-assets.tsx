import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { ActionLink } from "@/components/ui/action-link";
import { AppImage } from "@/components/ui/app-image";
import { ResourceLinks } from "@/components/ui/resource-links";

import { externalRoutes } from "@/config/routes";
import { site } from "@/config/site";

export function BrandAssets() {
  return (
    <Section contained={false} id="branding">
      <SectionHeading
        emphasis="assets."
        description={
          <>
            Please credit <ActionLink href={externalRoutes.blissLabs}>BlissLabs</ActionLink>,{" "}
            <ActionLink href={site.url}>Bliss OS</ActionLink> and the projects you use.
          </>
        }
      >
        Brand
      </SectionHeading>
      <div className="mt-7 flex [&_img]:h-[clamp(72px,9vw,140px)] [&_img]:object-contain [&>div]:grid [&>div]:flex-1 [&>div]:place-items-center [&>div]:bg-soft [&>div]:p-6 max-sm:[&>div]:min-w-0 max-sm:[&>div]:p-4 [&>div:last-child]:bg-[#12162c]">
        <div>
          <AppImage
            src="/brand/bliss-os.svg"
            width={291}
            height={218}
            sizes="(min-width: 1556px) 257px, (min-width: 800px) 17vw, 132px"
            alt="Bliss OS lotus"
          />
        </div>
        <div>
          <AppImage
            src="/brand/blisslabs.svg"
            width={734}
            height={400}
            sizes="(min-width: 1556px) 257px, (min-width: 800px) 17vw, 132px"
            alt="BlissLabs lotus"
          />
        </div>
      </div>
      <ResourceLinks
        items={[
          { label: "Bliss OS (SVG)", href: "/brand/bliss-os.svg" },
          { label: "BlissLabs (SVG)", href: "/brand/blisslabs.svg" },
          { label: "Visual guide (PDF)", href: "/brand/visual-guide.pdf" },
        ]}
      />
    </Section>
  );
}
