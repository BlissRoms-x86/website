import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowRight";

import { PageShell } from "@/components/layout/page-shell";
import { SectionHeading } from "@/components/layout/section-heading";
import { ActionLink } from "@/components/ui/action-link";

import { routes } from "@/config/routes";

export function Archives() {
  return (
    <PageShell
      as="section"
      data-reveal=""
      className="flex flex-wrap items-center justify-between gap-6 border-t border-line py-14"
    >
      <div>
        <SectionHeading
          className="text-3xl"
          description="No updates or official support."
          descriptionClassName="mt-2 text-muted-foreground"
        >
          Earlier releases
        </SectionHeading>
      </div>
      <ActionLink variant="secondary" href={routes.download}>
        Browse archives <ArrowRightIcon />
      </ActionLink>
    </PageShell>
  );
}
