import type { ReactNode } from "react";

import { ActionLink } from "@/components/ui/action-link";
import type { Resources } from "@/components/ui/resource-links";

import { externalRoutes, routes } from "@/config/routes";
import { site } from "@/config/site";

export const taskLabels = {
  code: "Platform",
  apps: "Apps & tools",
  docs: "Docs & design",
} as const satisfies Readonly<Record<string, string>>;

type ContributionTask = Readonly<{
  id?: string;
  track: keyof typeof taskLabels;
  title: string;
  text: ReactNode;
  links: Resources;
}>;
export const tasks: readonly ContributionTask[] = [
  {
    track: "code",
    title: "Android platform",
    text: "Confirm the branch before a full AOSP sync. Frameworks, ART and device trees need substantial disk and RAM.",
    links: [
      { label: "Manifests", href: externalRoutes.manifest },
      { label: "BlissOS", href: externalRoutes.github },
      { label: "BlissRoms-x86", href: externalRoutes.x86 },
    ],
  },
  {
    track: "code",
    title: "Kernel & graphics",
    text: "Test drivers, kernel configurations and Mesa on PC hardware.",
    links: [
      { label: "Zenith", href: "https://github.com/android-generic/kernel-zenith" },
      { label: "Mesa", href: "https://github.com/android-generic/external_mesa" },
    ],
  },
  {
    track: "code",
    title: "Installer",
    text: "Start with a Calamares translation, GRUB theme or initrd script.",
    links: [
      { label: "Ānanda Āropa", href: externalRoutes.anandaRepository },
      { label: "Boot scripts", href: externalRoutes.bootScripts },
    ],
  },
  {
    track: "apps",
    title: "Desktop apps",
    text: "Work on freeform windows, the Java/Kotlin launcher or keyboard mapping. Smart Dock builds without AOSP.",
    links: [
      { label: "Boringdroid", href: externalRoutes.boringDroidRepository },
      { label: "Site", href: externalRoutes.boringDroid },
      { label: "Smart Dock", href: externalRoutes.dockRepository },
      { label: "F-Droid", href: externalRoutes.smartDock },
      { label: "XTMapper", href: externalRoutes.mapperRepository },
      { label: "Keymapping docs", href: externalRoutes.mapperDocs },
      { label: "Propose an app", href: routes.proposeApp },
    ],
  },
  {
    track: "code",
    title: "Lineout Core",
    text: (
      <>
        Develop Android 16 for x86_64. The Android 14 fork is for reference. Keep Bliss and Bass
        issues off the independent{" "}
        <ActionLink href={externalRoutes.lineageTV}>TV-x86 project</ActionLink>.
      </>
    ),
    links: [
      { label: "Source", href: externalRoutes.losTV },
      { label: "Mesa", href: externalRoutes.mesa },
      { label: "A14 fork", href: externalRoutes.bassLineage },
      { label: "Lineout notes", href: routes.lineout },
    ],
  },
  {
    track: "code",
    title: "Submix",
    text: "Work on the Debian host, Wayland compositor or Android container running under Waydroid.",
    links: [{ label: "Submix", href: externalRoutes.bassSubmix }],
  },
  {
    track: "apps",
    title: "Android-Generic",
    text: "Improve build scripts, prototypes or the project manager.",
    links: [
      { label: "Project", href: externalRoutes.androidGeneric },
      { label: "GitHub", href: externalRoutes.androidGenericRepository },
      { label: "Vendor", href: "https://github.com/android-generic/vendor_ag" },
      { label: "AGPM", href: "https://github.com/android-generic/ag-project-manager" },
      { label: "Documentation", href: "https://github.com/android-generic/documentation" },
    ],
  },
  {
    id: "docs-testing",
    track: "docs",
    title: "Docs & testing",
    text: "Check the guides on a PC, VirtualBox or QEMU/VirtIO. Include logs, hardware and branch in reports. Archive bugs have lowest priority.",
    links: [
      { label: "Guides", href: externalRoutes.docs },
      { label: "Edit docs", href: "https://github.com/BlissOS/Documentation" },
      { label: "Report a bug", href: externalRoutes.bugs },
    ],
  },
  {
    track: "docs",
    title: "Design & community",
    text: "Improve screenshots or installer flows, triage issues or help moderate discussions.",
    links: [{ label: "Website", href: site.repository }],
  },
] as const;
