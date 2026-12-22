"use client";

import { Dialog } from "@base-ui/react/dialog";
import type { Icon } from "@phosphor-icons/react";
import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowUpRight";
import { BookOpenIcon } from "@phosphor-icons/react/dist/ssr/BookOpen";
import { DesktopIcon } from "@phosphor-icons/react/dist/ssr/Desktop";
import { DownloadSimpleIcon } from "@phosphor-icons/react/dist/ssr/DownloadSimple";
import { GitBranchIcon } from "@phosphor-icons/react/dist/ssr/GitBranch";
import { HandHeartIcon } from "@phosphor-icons/react/dist/ssr/HandHeart";
import { ListIcon } from "@phosphor-icons/react/dist/ssr/List";
import { ScalesIcon } from "@phosphor-icons/react/dist/ssr/Scales";
import { TimerIcon } from "@phosphor-icons/react/dist/ssr/Timer";
import { XIcon } from "@phosphor-icons/react/dist/ssr/X";

import { ActionLink } from "@/components/ui/action-link";
import { IconButton } from "@/components/ui/icon-button";

import { type NavigationLink, externalRoutes, routes } from "@/config/routes";

import { useMobileNavigation } from "@/hooks/useMobileNavigation";

type MobileLink = NavigationLink & Readonly<{ icon: Icon }>;

const entries: readonly MobileLink[] = [
  { label: "About", href: routes.about, icon: DesktopIcon },
  { label: "Projects", href: routes.projects, icon: GitBranchIcon },
  { label: "Release status", href: routes.status, icon: TimerIcon },
  { label: "Support", href: routes.support, icon: HandHeartIcon },
  { label: "Archives", href: routes.download, icon: DownloadSimpleIcon },
  { label: "Licensing", href: routes.licensing, icon: ScalesIcon },
  { label: "Documentation", href: externalRoutes.docs, icon: BookOpenIcon },
];

export function MobileNav() {
  const { path, open, setOpen } = useMobileNavigation();
  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger
        render={
          <IconButton
            aria-label="Open navigation"
            variant="brand"
            className="shrink-0 active:scale-95 nav:hidden"
          />
        }
      >
        <ListIcon size={23} weight="bold" aria-hidden="true" />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-40 bg-slate-950/40 backdrop-blur-sm data-ending-style:opacity-0 data-starting-style:opacity-0 motion-safe:transition-opacity [html[data-motion=off]_&]:transition-none" />
        <Dialog.Popup className="fixed inset-x-0 bottom-0 z-50 mx-auto max-h-[92dvh] max-w-lg overflow-y-auto overscroll-contain rounded-t-4xl bg-page px-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] shadow-2xl outline-none data-ending-style:translate-y-full data-starting-style:translate-y-full motion-safe:transition-transform motion-safe:duration-200 [html[data-motion=off]_&]:transition-none">
          <div className="mx-auto max-w-lg">
            <div className="sticky top-0 z-10 flex min-h-19 items-center justify-between border-b border-line bg-page">
              <Dialog.Title className="flex items-center gap-2 text-xl">
                <ActionLink
                  className="flex min-h-11 items-center gap-2"
                  href={routes.home}
                  onClick={() => setOpen(false)}
                >
                  <span
                    className="brand-mark h-8 w-9 bg-brand"
                    role="img"
                    aria-label="Bliss OS lotus"
                  />
                  Bliss OS
                </ActionLink>
                <span className="sr-only">navigation</span>
              </Dialog.Title>
              <Dialog.Close render={<IconButton aria-label="Close navigation" variant="soft" />}>
                <XIcon size={21} aria-hidden="true" />
              </Dialog.Close>
            </div>
            <nav aria-label="Mobile" className="flex flex-col py-3">
              {entries.map(({ label, href, icon: Icon }) => (
                <ActionLink
                  key={href}
                  href={href}
                  aria-current={path === href ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className="flex min-h-14 items-center gap-4 rounded-2xl px-5 py-3 text-lg font-semibold tracking-tight active:bg-soft aria-[current=page]:bg-soft aria-[current=page]:text-brand"
                >
                  <Icon
                    size={23}
                    weight="duotone"
                    className="shrink-0 text-brand"
                    aria-hidden="true"
                  />
                  {label}
                  {path === href && (
                    <span className="ml-auto size-1.5 shrink-0 rounded-full bg-brand" />
                  )}
                  {href === externalRoutes.docs && (
                    <ArrowUpRightIcon className="ml-auto" aria-hidden="true" />
                  )}
                </ActionLink>
              ))}
            </nav>
            <ActionLink
              variant="primary"
              size="large"
              className="w-full aria-[current=page]:ring-2 aria-[current=page]:ring-brand aria-[current=page]:ring-offset-2"
              href={routes.contribute}
              aria-current={path === routes.contribute ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              Get involved <ArrowUpRightIcon size={18} aria-hidden="true" />
            </ActionLink>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
