"use client";

import { useState } from "react";

import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowRight";

import { PageShell } from "@/components/layout/page-shell";
import { SectionHeading } from "@/components/layout/section-heading";
import { ActionLink } from "@/components/ui/action-link";

import { nodes } from "@/features/home/data/projects";

import { projectLinks } from "@/config/routes";

import { NetworkDiagram } from "./network-diagram";

export function Network() {
  const [active, setActive] = useState(3);
  const { title, description, id } = nodes[active] ?? nodes[3];
  return (
    <PageShell
      as="section"
      data-reveal=""
      className="grid items-center gap-7 border-b border-line py-[clamp(50px,7vw,100px)] max-sm:gap-5 max-sm:py-10 max-sm:text-center wide:grid-cols-[42%_52%] wide:gap-[6%]"
      aria-labelledby="net-title"
    >
      <div className="min-w-0 max-sm:contents">
        <SectionHeading id="net-title" emphasis="desktop.">
          Behind the
        </SectionHeading>

        <div aria-live="polite" className="max-sm:order-last">
          <div
            key={id}
            className="net-description mt-7 min-h-43 border-t border-line pt-6 max-sm:mt-0 max-sm:min-h-38 max-sm:pt-5 max-sm:[&_a]:mt-1 max-sm:[&_a]:min-h-11 max-sm:[&_p]:mx-auto max-sm:[&_p]:mt-2"
          >
            <h3>{title}</h3>
            <p className="mt-3 max-w-[38ch] text-muted-foreground">{description}</p>
            <ActionLink variant="text" className="mt-4 text-brand" href={projectLinks[id]}>
              Explore project <ArrowRightIcon />
            </ActionLink>
          </div>
        </div>
      </div>
      <NetworkDiagram active={active} onSelect={setActive} />
    </PageShell>
  );
}
