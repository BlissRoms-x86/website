import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowRight";
import { HandHeartIcon } from "@phosphor-icons/react/dist/ssr/HandHeart";

import { BrandLink } from "@/components/layout/brand-link";
import { MotionToggle } from "@/components/layout/motion-toggle";
import { PageShell } from "@/components/layout/page-shell";
import { ActionLink } from "@/components/ui/action-link";
import { Destination } from "@/components/ui/destination";

import { footerLinks, routes } from "@/config/routes";

export function Footer() {
  return (
    <footer className="border-t border-line text-sm text-muted-foreground">
      <PageShell className="pt-8 max-sm:pt-5">
        <ActionLink
          href={routes.behindBlissOS}
          className="flex flex-col gap-4 rounded-2xl bg-soft/60 p-5 hover:bg-soft sm:flex-row sm:items-center sm:justify-between sm:p-6"
        >
          <div className="flex items-start gap-3 sm:items-center sm:gap-4">
            <HandHeartIcon
              aria-hidden="true"
              size={32}
              weight="duotone"
              className="shrink-0 text-brand"
            />
            <div className="min-w-0">
              <strong className="block text-lg font-semibold tracking-tight text-ink">
                Created by humans, for humans.
              </strong>
              <p className="mt-1 text-pretty">
                Years of hands-on engineering and open-source collaboration, bringing Android to
                PCs.
              </p>
            </div>
          </div>
          <span className="inline-flex shrink-0 items-center gap-2 font-semibold text-brand">
            Our story &amp; support <ArrowRightIcon aria-hidden="true" size={16} />
          </span>
        </ActionLink>
      </PageShell>
      <PageShell className="grid grid-cols-2 gap-x-3 gap-y-8 py-14 max-sm:gap-x-5 max-sm:gap-y-6 max-sm:py-8 md:grid-cols-4 lg:grid-cols-[1.5fr_repeat(4,1fr)] lg:gap-7">
        <div className="max-lg:col-span-full max-sm:grid max-sm:grid-cols-[1fr_auto] max-sm:items-center max-sm:border-b max-sm:border-line max-sm:pb-5 max-sm:[&_.motion-toggle]:col-start-2 max-sm:[&_.motion-toggle]:row-start-1 max-sm:[&_.motion-toggle]:mt-0 max-sm:[&_.motion-toggle]:min-h-11 max-sm:[&_p]:mt-1 [&>a]:text-ink">
          <BrandLink />
          <p>© 2026 BlissLabs</p>
          <MotionToggle />
        </div>
        {Object.entries(footerLinks).map(([title, links]) => (
          <div
            key={title}
            className="flex flex-col gap-3 max-sm:min-w-0 max-sm:gap-0 max-sm:[&_a]:min-h-10 max-sm:[&_a]:max-w-full max-sm:[&_a]:py-1 max-sm:[&_a]:leading-snug max-sm:[&_a]:wrap-anywhere max-sm:[&_strong]:mb-2 max-sm:[&_svg]:shrink-0"
          >
            <strong className="text-ink">{title}</strong>
            {links.map(({ label, href }) => (
              <Destination key={href} label={label} href={href} quiet />
            ))}
          </div>
        ))}
      </PageShell>
    </footer>
  );
}
