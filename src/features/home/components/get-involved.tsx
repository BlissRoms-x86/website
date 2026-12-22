import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowRight";
import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowUpRight";
import { ChatCircleIcon } from "@phosphor-icons/react/dist/ssr/ChatCircle";

import { PageShell } from "@/components/layout/page-shell";
import { SectionHeading } from "@/components/layout/section-heading";
import { ActionLink } from "@/components/ui/action-link";

import { help } from "@/features/home/data/links";

import { externalRoutes } from "@/config/routes";

export function GetInvolved() {
  return (
    <PageShell
      as="section"
      className="grid items-center gap-8 py-16 max-sm:gap-4 max-sm:py-10 md:grid-cols-[1.1fr_1fr] lg:py-22 max-sm:[&_h2]:mb-5"
    >
      <div data-reveal="">
        <SectionHeading className="mb-7">
          Build the next
          <br />
          <em>Bliss OS.</em>
        </SectionHeading>
        <ActionLink variant="primary" href={externalRoutes.matrix}>
          <ChatCircleIcon size={22} />
          Join Matrix <ArrowUpRightIcon />
        </ActionLink>
      </div>
      <div data-reveal="">
        {help.map(({ icon: Icon, label, body, href }) => (
          <ActionLink
            key={label}
            href={href}
            className="group grid grid-cols-[auto_1fr_auto] items-center gap-5 border-b border-line py-6 hover:text-brand max-sm:gap-3 max-sm:py-5 [&>svg:first-child]:text-brand [&>svg:last-child]:transition-transform [&>svg:last-child]:group-hover:translate-x-1"
          >
            <Icon size={27} />
            <div>
              <h3>{label}</h3>
              <p className="mt-2 text-muted-foreground">{body}</p>
            </div>
            <ArrowRightIcon size={20} />
          </ActionLink>
        ))}
      </div>
    </PageShell>
  );
}
