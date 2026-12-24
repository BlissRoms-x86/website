"use client";

import { useState } from "react";

import { Accordion } from "@base-ui/react/accordion";
import { CaretDownIcon } from "@phosphor-icons/react/dist/ssr/CaretDown";

import { ResourceLinks } from "@/components/ui/resource-links";

import { projectArtwork } from "@/features/projects/data/project-artwork";
import type { CoreProject } from "@/features/projects/data/projects";
import { replaceUrlHash, useUrlHash } from "@/features/projects/hooks/useUrlHash";

import { cn } from "@/lib/utils";

import { ProjectArt } from "./project-art";

type Project = CoreProject["id"];
type ProjectExplorerProps = Readonly<{
  items: readonly CoreProject[];
}>;

export function ProjectExplorer({ items }: ProjectExplorerProps) {
  const hash = useUrlHash();
  const current = items.some(({ id }) => id === hash)
    ? hash
    : hash === "project-list"
      ? null
      : "platform";
  const [hover, setHover] = useState<Project | null>(null);
  const [focus, setFocus] = useState<Project | null>(null);
  const preview = hover ?? focus;
  return (
    <div className="hardware-explorer mt-4 grid grid-cols-1 items-center gap-6 wide:mt-10 wide:grid-cols-[46%_1fr] wide:gap-[7%]">
      <ProjectArt active={current} preview={preview} />
      <Accordion.Root<string>
        id="project-list"
        aria-label="Core projects"
        keepMounted
        value={current ? [current] : []}
        onValueChange={([next]) => replaceUrlHash(next ?? "project-list")}
        className="w-full min-w-0"
      >
        {items.map(({ id, name, body, links }) => {
          const { Icon, tint } = projectArtwork[id];
          return (
            <Accordion.Item
              key={id}
              value={id}
              onPointerEnter={(e) => {
                if (e.pointerType !== "touch") setHover(id);
              }}
              onPointerLeave={() => setHover(null)}
              onPointerCancel={() => setHover(null)}
              onFocus={(e) => {
                if (e.target.matches(":focus-visible")) setFocus(id);
              }}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) setFocus(null);
              }}
              className="project-row relative pl-13 before:absolute before:top-10 before:-bottom-10 before:left-4.5 before:w-px before:bg-line last:before:hidden sm:pl-17 sm:before:left-5.5"
            >
              <Accordion.Header>
                <Accordion.Trigger
                  aria-controls={"details-" + id}
                  className="group flex min-h-20 w-full items-center gap-2 py-4 text-left text-[clamp(20px,2.1vw,31px)] leading-tight font-bold tracking-tighter hover:text-brand aria-expanded:text-brand"
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute left-0 grid size-9 place-items-center rounded-full border border-line bg-page ring-4 ring-page sm:size-11",
                      tint,
                    )}
                  >
                    {Icon ? (
                      <Icon size={23} weight={id === "tools" ? "fill" : "duotone"} />
                    ) : (
                      <span className={cn("size-6 bg-current", projectArtwork[id].mark)} />
                    )}
                  </span>
                  <span id={id} className="scroll-mt-32">
                    {name}
                  </span>
                  <span className="ml-auto grid size-8 shrink-0 place-items-center rounded-full bg-soft text-brand group-aria-expanded:bg-brand group-aria-expanded:text-page">
                    <CaretDownIcon
                      aria-hidden="true"
                      weight="bold"
                      size={16}
                      className="group-aria-expanded:rotate-180"
                    />
                  </span>
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Panel
                id={"details-" + id}
                className="mt-0! overflow-hidden effects:h-(--accordion-panel-height) effects:transition-[height,opacity] effects:duration-320 effects:ease-[cubic-bezier(.2,.8,.2,1)] effects:data-ending-style:h-0 effects:data-ending-style:opacity-0 effects:data-starting-style:h-0 effects:data-starting-style:opacity-0"
              >
                <div className="pr-1 pb-6 sm:pr-5">
                  <p className="leading-relaxed">{body}</p>
                  <ResourceLinks items={links} />
                </div>
              </Accordion.Panel>
            </Accordion.Item>
          );
        })}
      </Accordion.Root>
    </div>
  );
}
