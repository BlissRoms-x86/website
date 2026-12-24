import type { Icon } from "@phosphor-icons/react";
import { BookOpenIcon } from "@phosphor-icons/react/dist/ssr/BookOpen";
import { CodeIcon } from "@phosphor-icons/react/dist/ssr/Code";
import { CpuIcon } from "@phosphor-icons/react/dist/ssr/Cpu";
import { DownloadSimpleIcon } from "@phosphor-icons/react/dist/ssr/DownloadSimple";

import { type NavigationLink, externalRoutes, routes } from "@/config/routes";

type Shortcut = NavigationLink & Readonly<{ icon: Icon }>;
type HelpLink = Shortcut & Readonly<{ body: string }>;

export const shortcuts: readonly Shortcut[] = [
  { icon: CodeIcon, label: "Projects", href: routes.projects },
  { icon: BookOpenIcon, label: "Docs", href: externalRoutes.docs },
  { icon: DownloadSimpleIcon, label: "Archives", href: routes.download },
];

export const help: readonly HelpLink[] = [
  {
    icon: CpuIcon,
    label: "Test hardware",
    body: "Report what works on your PC.",
    href: routes.docsTesting,
  },
  {
    icon: BookOpenIcon,
    label: "Improve the docs",
    body: "Check an installation step or write a missing guide.",
    href: externalRoutes.docs,
  },
  {
    icon: CodeIcon,
    label: "Send a patch",
    body: "Find a repository and review channel.",
    href: routes.contribute,
  },
];
