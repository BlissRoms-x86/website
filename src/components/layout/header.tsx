import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowUpRight";

import { BrandLink } from "@/components/layout/brand-link";
import { PageShell } from "@/components/layout/page-shell";
import { ActionLink } from "@/components/ui/action-link";

import { externalRoutes, navigationLinks, routes } from "@/config/routes";

import { MobileNav } from "./mobile-nav";
import { ThemeToggle } from "./theme-toggle";

function Nav() {
  return (
    <nav
      aria-label="Main"
      className="flex items-center gap-[clamp(20px,2.7vw,40px)] text-[15px] font-[550]"
    >
      {navigationLinks.map(({ label, href }) => (
        <ActionLink
          key={href}
          href={href}
          className="inline-flex items-center gap-1 hover:text-brand"
        >
          {label}
          {href === externalRoutes.docs && <ArrowUpRightIcon size={15} />}
        </ActionLink>
      ))}
    </nav>
  );
}

export function Header() {
  return (
    <header className="relative z-30 max-nav:pointer-events-none max-nav:sticky max-nav:top-0 max-nav:pt-2.5">
      <PageShell className="flex min-h-21 items-center justify-between gap-2 max-nav:pointer-events-auto max-nav:min-h-15 max-nav:gap-1 max-nav:rounded-full max-nav:border max-nav:border-line max-nav:bg-surface/90 max-nav:pr-2 max-nav:pl-4 max-nav:shadow-[0_6px_24px_-8px_#25327424] max-nav:backdrop-blur-xl max-nav:[&_.theme]:size-11 max-nav:[&>nav]:hidden">
        <BrandLink />
        <Nav />
        <div className="flex items-center gap-1 max-nav:ml-auto sm:gap-3">
          <div id="theme-control">
            <ThemeToggle />
          </div>
          <ActionLink
            variant="secondary"
            size="compact"
            className="max-nav:hidden max-sm:px-3 max-sm:text-[13px] max-compact:[&_svg]:hidden"
            href={routes.contribute}
          >
            Get involved <ArrowUpRightIcon size={17} weight="bold" />
          </ActionLink>
        </div>
        <MobileNav />
      </PageShell>
    </header>
  );
}
