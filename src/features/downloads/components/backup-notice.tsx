import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { ActionLink } from "@/components/ui/action-link";

import { externalRoutes } from "@/config/routes";

export function BackupNotice() {
  return (
    <Section className="flex items-center justify-center gap-[clamp(25px,6vw,98px)] max-sm:items-start max-sm:gap-3 max-sm:[&>span]:text-5xl">
      <span
        className="text-[clamp(70px,12vw,180px)] leading-none font-bold text-brand italic"
        aria-hidden="true"
      >
        !
      </span>
      <div>
        <SectionHeading
          emphasis="before switching."
          description={
            <>
              The next release requires a clean install. Archived builds can’t upgrade by OTA or
              sideloading. The <ActionLink href={externalRoutes.docs}>current guides</ActionLink>{" "}
              cover the new codebase.
            </>
          }
        >
          Back up
        </SectionHeading>
      </div>
    </Section>
  );
}
