import type { ReactElement } from "react";

import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowRight";
import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowUpRight";

import { HeroLabel, heroActions } from "@/components/layout/hero-label";
import { Artwork, type ArtworkTopic } from "@/components/layout/page-artwork";
import { PageShell } from "@/components/layout/page-shell";
import { ActionLink } from "@/components/ui/action-link";

import { type Topic, intros } from "@/config/introductions";

import { cn } from "@/lib/utils";

export type PageIntroProps = Readonly<
  { topic: Topic; artwork: ReactElement } | { topic: ArtworkTopic; artwork?: undefined }
>;

export function PageIntro({ topic, artwork }: PageIntroProps) {
  const {
    icon: Icon,
    label,
    title,
    emphasis,
    description,
    primaryLabel,
    primaryHref,
    secondaryLabel,
    secondaryHref,
  } = intros[topic];
  return (
    <section className="opening relative isolate overflow-clip py-[clamp(54px,6.6vw,104px)] max-nav:py-12 max-sm:pt-9 max-sm:pb-10">
      <PageShell className="grid items-center gap-8 max-sm:w-[89%] max-sm:grid-cols-1 max-sm:gap-9 wide:grid-cols-2 wide:gap-[4%]">
        <div className={cn("story max-nav:text-center max-sm:text-left", heroActions)}>
          <HeroLabel>
            <Icon weight="duotone" aria-hidden="true" />
            {label}
          </HeroLabel>
          <h1 className="mt-4 mb-5 text-[clamp(50px,5.55vw,80px)] leading-[1.02] tracking-[-.072em] max-nav:text-[clamp(48px,10.8vw,74px)] max-sm:my-3 max-sm:text-[clamp(40px,12.2vw,66px)]">
            {title}
            <br />
            <em>{emphasis}</em>
          </h1>
          <p className="mb-7 max-w-[24em] text-[clamp(17px,1.42vw,21px)] leading-relaxed text-pretty text-muted-foreground max-nav:mx-auto max-sm:mx-0 max-sm:mb-5 max-sm:text-base max-sm:leading-6">
            {description}
          </p>
          <div className="flex flex-wrap items-center gap-5 max-nav:justify-center max-sm:justify-start max-sm:gap-x-4 max-sm:gap-y-1 max-[390px]:[&_.btn_svg]:hidden max-compact:[&_.textlink_svg]:hidden">
            <ActionLink variant="primary" href={primaryHref}>
              {primaryLabel}
              {primaryHref.startsWith("http") ? <ArrowUpRightIcon /> : <ArrowRightIcon />}
            </ActionLink>
            <ActionLink variant="text" href={secondaryHref}>
              {secondaryLabel}
              {secondaryHref.startsWith("http") ? <ArrowUpRightIcon /> : <ArrowRightIcon />}
            </ActionLink>
          </div>
        </div>
        <div className="art @container relative isolate mx-auto grid aspect-[1.45] w-full max-w-150 min-w-0 place-items-center *:relative max-nav:max-w-127.5 max-sm:max-w-95">
          {artwork ?? <Artwork topic={topic} />}
        </div>
      </PageShell>
    </section>
  );
}
