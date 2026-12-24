import type { Icon } from "@phosphor-icons/react";
import { AndroidLogoIcon } from "@phosphor-icons/react/dist/ssr/AndroidLogo";
import { DiscIcon } from "@phosphor-icons/react/dist/ssr/Disc";

import type { CoreProject } from "./projects";

type Project = CoreProject["id"];
type ProjectImage = Readonly<{ name: string; width: number; height: number }>;
type ProjectArtwork = Readonly<{
  label: string;
  position: string;
  tint: string;
  image: ProjectImage | null;
}> &
  (Readonly<{ mark: string; Icon: null }> | Readonly<{ Icon: Icon; mark?: never }>);

export const projectArtwork = {
  platform: {
    image: null,
    label: "Bliss OS lotus",
    position: "left-[25%] top-[19%] w-[52%]",
    Icon: null,
    mark: "brand-mark",
    tint: "text-brand",
  },
  x86: {
    image: { name: "x86", width: 574, height: 526 },
    label: "BlissRoms-x86 processor",
    position: "left-[1%] top-[42%] w-[42%]",
    Icon: null,
    mark: "[mask:url(/brand/blissroms.svg)_center/contain_no-repeat]",
    tint: "text-slate-600 dark:text-slate-300",
  },
  tools: {
    image: { name: "prototype", width: 558, height: 444 },
    label: "Android-Generic mascot",
    position: "right-[1%] top-[45%] w-[42%]",
    Icon: AndroidLogoIcon,
    tint: "text-success",
  },
  installer: {
    image: { name: "installer", width: 592, height: 354 },
    label: "Ānanda Āropa installation disc",
    position: "left-[28%] top-[69%] w-[44%]",
    Icon: DiscIcon,
    tint: "text-violet-600 dark:text-violet-300",
  },
} as const satisfies Readonly<Record<Project, ProjectArtwork>>;
