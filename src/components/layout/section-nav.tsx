"use client";

import { useEffect, useRef } from "react";

import { useResizeObserver } from "@siberiacancode/reactuse";

import { ActionLink } from "@/components/ui/action-link";

import { useActiveSection } from "@/hooks/useActiveSection";
import { motionAllowed } from "@/hooks/useMotion";

export type SectionLink = Readonly<{ id: string; label: string; shortLabel?: string }>;
type SectionNavProps = Readonly<{ label: string; items: readonly SectionLink[] }>;

export function SectionNav({ label, items }: SectionNavProps) {
  const active = useActiveSection(items);
  const list = useRef<HTMLDivElement>(null);
  const { entries } = useResizeObserver(list);

  useEffect(() => {
    const bar = list.current;
    const link = bar?.querySelector<HTMLElement>('[aria-current="location"]');
    if (!bar || !link) return;
    // Keep the link visible without moving the document or keyboard focus.
    const left = link.offsetLeft - (bar.clientWidth - link.offsetWidth) / 2;
    const top = link.offsetTop - (bar.clientHeight - link.offsetHeight) / 2;
    bar.scrollTo({ left, top, behavior: motionAllowed() ? "smooth" : "instant" });
  }, [active, entries]);

  return (
    <nav
      aria-label={label}
      className="sticky top-19 z-20 min-w-0 self-start wide:top-10 wide:mt-12"
    >
      <p
        aria-hidden="true"
        className="mb-3 pl-4 text-xs font-semibold tracking-widest text-muted-foreground uppercase max-nav:hidden"
      >
        On this page
      </p>
      <div
        ref={list}
        className="relative flex scrollbar-none gap-1 overflow-x-auto overscroll-x-contain max-nav:rounded-full max-nav:bg-surface/40 max-nav:p-1 max-nav:inset-ring max-nav:inset-ring-brand/10 max-nav:backdrop-blur-xl wide:max-h-[calc(100dvh-7rem)] wide:flex-col wide:overflow-x-hidden wide:overflow-y-auto [&::-webkit-scrollbar]:hidden"
      >
        {items.map(({ id, label: title, shortLabel }) => (
          <ActionLink
            key={id}
            href={"#" + id}
            aria-current={id === active ? "location" : undefined}
            className="flex min-h-10 shrink-0 items-center rounded-full px-3 text-[13px] font-medium text-muted-foreground hover:text-brand focus-visible:-outline-offset-2 aria-[current=location]:text-brand max-nav:whitespace-nowrap max-nav:aria-[current=location]:bg-surface max-nav:aria-[current=location]:font-semibold max-nav:aria-[current=location]:shadow-sm wide:min-h-12 wide:rounded-l-none wide:rounded-r-xl wide:border-l-2 wide:border-line wide:px-4 wide:text-sm wide:hover:bg-soft/60 wide:aria-[current=location]:border-brand wide:aria-[current=location]:bg-soft"
          >
            <span className={shortLabel ? "max-nav:hidden" : undefined}>{title}</span>
            {shortLabel && <span className="nav:hidden">{shortLabel}</span>}
          </ActionLink>
        ))}
      </div>
    </nav>
  );
}
