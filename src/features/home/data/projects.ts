import type { Icon } from "@phosphor-icons/react";
import { AndroidLogoIcon } from "@phosphor-icons/react/dist/ssr/AndroidLogo";
import { BrowsersIcon } from "@phosphor-icons/react/dist/ssr/Browsers";
import { CpuIcon } from "@phosphor-icons/react/dist/ssr/Cpu";
import { DiscIcon } from "@phosphor-icons/react/dist/ssr/Disc";
import { KeyboardIcon } from "@phosphor-icons/react/dist/ssr/Keyboard";
import { SquaresFourIcon } from "@phosphor-icons/react/dist/ssr/SquaresFour";

import type { projectLinks } from "@/config/routes";

type ProjectNode = Readonly<{
  icon: Icon;
  label: string;
  title: string;
  description: string;
  id: keyof typeof projectLinks;
}>;

export const nodes = [
  {
    icon: AndroidLogoIcon,
    label: "Platform",
    title: "Android on x86",
    description: "BlissOS and BlissRoms-x86 adapt Android for PCs.",
    id: "core",
  },
  {
    icon: CpuIcon,
    label: "Hardware",
    title: "Android-Generic",
    description: "Kernels and drivers connect Android to PC hardware.",
    id: "tools",
  },
  {
    icon: DiscIcon,
    label: "Installer",
    title: "Ānanda Āropa",
    description: "Calamares guides setup in a Devuan live environment.",
    id: "installer",
  },
  {
    icon: BrowsersIcon,
    label: "Windows",
    title: "Boringdroid",
    description: "Resize, minimize and switch between Android apps in freeform windows.",
    id: "windows",
  },
  {
    icon: SquaresFourIcon,
    label: "Dock",
    title: "Smart Dock",
    description: "Launch and switch apps with a mouse or touchscreen.",
    id: "dock",
  },
  {
    icon: KeyboardIcon,
    label: "Input",
    title: "XTMapper",
    description: "Turn mouse and keyboard input into touch gestures.",
    id: "input",
  },
] as const satisfies readonly ProjectNode[];
