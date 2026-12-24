import { ArrowClockwiseIcon } from "@phosphor-icons/react/dist/ssr/ArrowClockwise";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowRight";
import { FileMagnifyingGlassIcon } from "@phosphor-icons/react/dist/ssr/FileMagnifyingGlass";
import { WarningCircleIcon } from "@phosphor-icons/react/dist/ssr/WarningCircle";

import { LoadErrorArtwork, MissingPageArtwork } from "@/components/layout/artwork/error";
import { HeroLabel, heroActions } from "@/components/layout/hero-label";
import { PageShell } from "@/components/layout/page-shell";
import { ActionLink } from "@/components/ui/action-link";
import { Button } from "@/components/ui/button";

import { routes } from "@/config/routes";

import { cn } from "@/lib/utils";

export type ErrorPageProps = Readonly<{ error: Error & { digest?: string }; reset: () => void }>;
type ErrorContentProps =
  | Readonly<{ kind: "missing"; onRetry?: never }>
  | Readonly<{ kind: "page" | "site"; onRetry: () => void }>;

export function ErrorContent({ kind, onRetry }: ErrorContentProps) {
  const missing = kind === "missing";
  const standalone = kind === "site";

  return (
    <section
      className={cn(
        "opening relative isolate grid items-center overflow-clip py-14 max-nav:py-10",
        standalone ? "min-h-dvh" : "min-h-[65svh]",
      )}
    >
      <PageShell className="grid items-center gap-6 wide:grid-cols-2 wide:gap-[4%]">
        <div className={cn("max-nav:text-center", heroActions)}>
          <HeroLabel>
            {missing ? (
              <FileMagnifyingGlassIcon weight="duotone" aria-hidden="true" />
            ) : (
              <WarningCircleIcon weight="duotone" aria-hidden="true" />
            )}
            {missing ? "Error 404" : standalone ? "Bliss OS" : "Page error"}
          </HeroLabel>
          <h1 className="mt-4 mb-5 text-[clamp(48px,5.55vw,80px)] leading-[1.03] tracking-[-.07em] max-nav:my-3 max-nav:text-[clamp(36px,9vw,60px)]">
            {missing ? "Page" : "Couldn’t load"} <br className="max-nav:hidden" />
            <em>{missing ? "not found." : standalone ? "the site." : "this page."}</em>
          </h1>
          <p className="max-w-[35ch] text-[clamp(17px,1.42vw,21px)] leading-relaxed text-pretty text-muted-foreground max-nav:mx-auto max-sm:text-base">
            {missing
              ? "This link may be out of date. Check the address or start from the homepage."
              : standalone
                ? "Try again, or open the Bliss OS homepage to start over."
                : "Try again. If the problem continues, come back in a few minutes."}
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 max-nav:justify-center max-sm:mt-5">
            {missing ? (
              <>
                <ActionLink variant="primary" href={routes.home}>
                  Go home <ArrowRightIcon aria-hidden="true" />
                </ActionLink>
                <ActionLink variant="text" href={routes.download}>
                  Downloads <ArrowRightIcon aria-hidden="true" />
                </ActionLink>
              </>
            ) : (
              <>
                <Button variant="primary" onClick={onRetry}>
                  <ArrowClockwiseIcon aria-hidden="true" /> Try again
                </Button>
                {/* A full navigation still works if the router failed. */}
                <a
                  className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold hover:text-brand"
                  href={routes.home}
                >
                  Go home <ArrowRightIcon aria-hidden="true" />
                </a>
              </>
            )}
          </div>
        </div>
        <div className="art @container mx-auto w-full max-w-140 max-nav:order-first max-nav:w-[min(72vw,330px)]">
          {missing ? <MissingPageArtwork /> : <LoadErrorArtwork />}
        </div>
      </PageShell>
    </section>
  );
}
