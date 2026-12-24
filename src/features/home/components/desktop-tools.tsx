import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowRight";
import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowUpRight";
import { FolderIcon } from "@phosphor-icons/react/dist/ssr/Folder";
import { GearSixIcon } from "@phosphor-icons/react/dist/ssr/GearSix";
import { GlobeIcon } from "@phosphor-icons/react/dist/ssr/Globe";
import { ImagesIcon } from "@phosphor-icons/react/dist/ssr/Images";
import { TerminalIcon } from "@phosphor-icons/react/dist/ssr/Terminal";

import { PageShell } from "@/components/layout/page-shell";
import { SectionHeading } from "@/components/layout/section-heading";
import { ActionLink } from "@/components/ui/action-link";

import { externalRoutes, routes } from "@/config/routes";

import { DesktopEffects } from "./desktop-effects";

export function DesktopTools() {
  return (
    <PageShell as="section" className="border-y border-line py-14 max-sm:py-10 lg:py-18">
      <DesktopEffects />
      <div className="flex flex-wrap items-center justify-between gap-5 max-sm:justify-center max-sm:gap-2 max-sm:text-center max-sm:[&_a]:min-h-11 max-sm:[&_em]:block">
        <SectionHeading emphasis="big screen.">At home on a</SectionHeading>
        <ActionLink href={routes.apps} variant="text">
          Explore the apps <ArrowRightIcon />
        </ActionLink>
      </div>
      <div className="demos relative isolate mt-10 grid gap-y-10 max-sm:mt-3 max-sm:gap-y-6 min-[701px]:grid-cols-[1.15fr_1fr]">
        <ActionLink
          data-reveal=""
          href={routes.apps}
          className="dock relative pt-48 text-center hover:text-brand max-sm:pt-40"
        >
          <h3 className="text-2xl lg:text-3xl">
            Smart Dock <ArrowUpRightIcon className="inline size-5 text-brand" />
          </h3>
          <p className="mt-2 text-muted-foreground">
            Pin favorites and switch apps from the taskbar.
          </p>
          <div
            className="tray absolute top-24 left-1/2 flex w-[min(78%,440px)] -translate-1/2 -rotate-5 justify-center gap-[3%] rounded-[10%/46%] border border-line bg-surface/65 p-3 shadow-[inset_0_2px_2px_white,0_13px_22px_#174c9c24] max-sm:top-19"
            aria-hidden="true"
          >
            {[GlobeIcon, FolderIcon, ImagesIcon, TerminalIcon, GearSixIcon].map((Icon, i) => (
              <span
                key={i}
                className="grid aspect-square w-[16%] place-items-center rounded-[28%] bg-linear-to-b from-[#51d7f0] to-[#1865ff] text-white shadow-[inset_0_2px_3px_#fff8,0_5px_10px_#224f941f] last:from-[#afbcd1] last:to-[#60718f] nth-2:from-[#ffce5e] nth-2:to-[#ff8a28] nth-3:from-[#ed8bdc] nth-3:to-[#7946fb] nth-4:from-[#424e67] nth-4:to-[#0e1321] effects:transition-transform effects:duration-180 [&_svg]:size-2/3"
              >
                <Icon weight="duotone" />
              </span>
            ))}
          </div>
        </ActionLink>
        <ActionLink
          data-reveal=""
          href={externalRoutes.mapperDocs}
          className="keys relative pt-48 text-center hover:text-brand max-sm:pt-40"
        >
          <h3 className="text-2xl lg:text-3xl">
            XTMapper <ArrowUpRightIcon className="inline size-5 text-brand" />
          </h3>
          <p className="mt-2 text-muted-foreground">
            Map touch controls to keys. Try W, A, S or D.
          </p>
          <div
            className="keyboard absolute top-6 left-1/2 grid w-51 -translate-x-1/2 -rotate-9 grid-cols-3 gap-2.5 text-[#261a4e] max-sm:top-4 max-sm:w-44"
            aria-hidden="true"
          >
            {["W", "A", "S", "D"].map((key) => (
              <kbd
                className="grid h-14 place-items-center rounded-xl border-2 border-white bg-linear-to-b from-white to-[#f1efff] font-sans text-xl font-semibold shadow-[0_6px_#b1aaca,0_13px_15px_#34267744] first:col-start-2 first:border-bliss-cyan first:from-bliss-blue first:to-bliss-blue first:text-white first:shadow-[0_6px_#00457a,0_10px_20px_#34267744] nth-2:col-start-1 max-sm:h-12"
                key={key}
              >
                {key}
              </kbd>
            ))}
          </div>
        </ActionLink>
      </div>
    </PageShell>
  );
}
