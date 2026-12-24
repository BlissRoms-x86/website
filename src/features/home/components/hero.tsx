import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowRight";
import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowUpRight";
import { CodeIcon } from "@phosphor-icons/react/dist/ssr/Code";
import { GithubLogoIcon } from "@phosphor-icons/react/dist/ssr/GithubLogo";

import { HeroLabel, heroActions } from "@/components/layout/hero-label";
import { PageShell } from "@/components/layout/page-shell";
import { ActionLink } from "@/components/ui/action-link";

import { ScreenshotGallery } from "@/features/home/components/screenshot-gallery";
import { shortcuts } from "@/features/home/data/links";

import { release } from "@/config/release";
import { externalRoutes, routes } from "@/config/routes";

import { cn } from "@/lib/utils";

export function Hero() {
  return (
    <section className="hero relative isolate overflow-clip">
      <PageShell className="grid items-center gap-[3%] pt-[clamp(58px,6.2vw,95px)] pb-[clamp(68px,7vw,104px)] max-nav:block max-nav:py-12 max-sm:grid max-sm:w-[89%] max-sm:grid-cols-1 max-sm:justify-items-start max-sm:gap-0 max-sm:pt-5 max-sm:pb-6 wide:grid-cols-[45%_52%]">
        <div
          className={cn("copy max-nav:text-center max-sm:contents max-sm:text-left", heroActions)}
        >
          <HeroLabel>
            <CodeIcon weight="duotone" aria-hidden="true" />
            {release.badge}
          </HeroLabel>
          <h1 className="my-6 text-[clamp(52px,6vw,84px)] leading-[1.015] tracking-[-.073em] max-nav:text-[clamp(48px,10.8vw,77px)] max-sm:mt-2 max-sm:mb-4 max-sm:text-[clamp(39px,12.4vw,68px)]">
            Android, meet
            <br />
            <em>your PC.</em>
          </h1>
          <p className="max-w-[23em] text-[clamp(17px,1.45vw,21px)] leading-relaxed text-pretty text-muted-foreground max-nav:mx-auto max-nav:max-w-[28em] max-sm:mx-0 max-sm:text-base max-sm:leading-6">
            Run Android apps on your PC with desktop windows, a dock and keyboard controls.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-5 max-nav:justify-center max-lg:gap-3 max-sm:mt-5 max-sm:justify-start max-sm:gap-x-4 max-sm:gap-y-1 max-sm:[&_.primary>svg:last-child]:hidden max-compact:[&_.textlink_svg]:hidden">
            <ActionLink href={externalRoutes.github} variant="primary">
              <GithubLogoIcon weight="fill" size={23} />
              View on GitHub
              <ArrowUpRightIcon size={17} />
            </ActionLink>
            <ActionLink href={routes.status} variant="text">
              Release status <ArrowRightIcon />
            </ActionLink>
          </div>
          <small className="mt-4 block text-[13px] text-muted-foreground max-sm:mt-3 max-sm:text-xs">
            Open source · {release.notice}
          </small>
          <div className="mt-10 flex divide-x divide-line max-nav:mt-7 max-nav:justify-center max-sm:order-last max-sm:mt-7 max-sm:grid max-sm:w-full max-sm:grid-cols-3 max-sm:[&_a]:min-h-12 max-sm:[&_a]:flex-col max-sm:[&_a]:justify-center max-sm:[&_a]:gap-1.5 max-sm:[&_a]:px-0">
            {shortcuts.map(({ icon: Icon, label, href }) => (
              <ActionLink
                className="inline-flex items-center gap-2 px-[clamp(10px,1.6vw,25px)] text-sm font-semibold first:pl-0 last:pr-0 hover:text-brand max-sm:text-[13px] [&_svg]:text-brand"
                key={href}
                href={href}
              >
                <Icon size={21} />
                {label}
              </ActionLink>
            ))}
          </div>
        </div>
        <div id="desktop-preview" className="max-sm:w-full max-sm:min-w-0">
          <ScreenshotGallery />
        </div>
      </PageShell>
    </section>
  );
}
