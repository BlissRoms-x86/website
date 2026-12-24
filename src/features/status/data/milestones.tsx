import type { ReactNode } from "react";

import { ActionLink } from "@/components/ui/action-link";

import { externalRoutes, routes } from "@/config/routes";

type Milestone = Readonly<{ state: keyof typeof labels; title: string; body: ReactNode }>;
export const milestones: readonly Milestone[] = [
  {
    state: "done",
    title: "Public releases paused",
    body: "Previous images remain in the archive.",
  },
  {
    state: "done",
    title: "New codebase",
    body: "BlissOS, BlissRoms-x86 and Android-Generic established the new project structure.",
  },
  {
    state: "done",
    title: "Graphical installer",
    body: "Ānanda Āropa pairs Calamares with a Devuan live environment.",
  },
  {
    state: "done",
    title: "Bass OS builds",
    body: "The team published selected components from commercial builds.",
  },
  {
    state: "working",
    title: "Installation guides",
    body: (
      <>
        Update the <ActionLink href={externalRoutes.docs}>documentation</ActionLink> and community
        notes.
      </>
    ),
  },
  {
    state: "open",
    title: "Build infrastructure",
    body: (
      <>
        Secure <ActionLink href={routes.support}>runners, storage and mirrors</ActionLink> for
        nightly builds.
      </>
    ),
  },
  {
    state: "open",
    title: "Hardware testing",
    body: "Verify that installation and support guides match the build.",
  },
  {
    state: "open",
    title: "First public ISO",
    body: "Release the new image once testing and hosting are ready.",
  },
] as const;

export const labels = {
  done: "Completed",
  working: "In progress",
  open: "Open",
} as const satisfies Readonly<Record<string, string>>;
