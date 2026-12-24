import type { Resources } from "@/components/ui/resource-links";

import { externalRoutes } from "@/config/routes";

export type CoreProject = Readonly<{
  id: "platform" | "x86" | "tools" | "installer";
  name: string;
  body: string;
  links: Resources;
}>;

export const core: readonly CoreProject[] = [
  {
    id: "platform",
    name: "BlissOS",
    body: "Current Android framework, device trees and build manifests.",
    links: [
      { label: "GitHub", href: externalRoutes.github },
      { label: "Manifest", href: externalRoutes.manifest },
      { label: "Bugs", href: externalRoutes.bugs },
    ],
  },
  {
    id: "x86",
    name: "BlissRoms-x86",
    body: "Current and historical x86 development and installer repositories.",
    links: [{ label: "GitHub", href: externalRoutes.x86 }],
  },
  {
    id: "tools",
    name: "Android-Generic",
    body: "PC prototyping, kernels and the AGPM project manager. The core vendor project uses GPL-2.0.",
    links: [
      { label: "GitHub", href: externalRoutes.androidGenericRepository },
      { label: "Project", href: externalRoutes.androidGeneric },
    ],
  },
  {
    id: "installer",
    name: "Ānanda Āropa",
    body: "Graphical x86_64 installation with Devuan ceres, Calamares, GRUB, initrd and root filesystem tools.",
    links: [
      { label: "GitHub", href: externalRoutes.anandaRepository },
      { label: "Boot scripts", href: externalRoutes.bootScripts },
    ],
  },
];
