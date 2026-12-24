import type { Icon } from "@phosphor-icons/react";
import { AndroidLogoIcon } from "@phosphor-icons/react/dist/ssr/AndroidLogo";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowRight";
import { CpuIcon } from "@phosphor-icons/react/dist/ssr/Cpu";
import { DesktopIcon } from "@phosphor-icons/react/dist/ssr/Desktop";

import { ActionLink } from "@/components/ui/action-link";

import { cn } from "@/lib/utils";

import { introMotion } from "./styles";

type ProjectLayer = Readonly<{ icon: Icon; label: string; href: `#${string}`; style: string }>;

const projectLayers: readonly ProjectLayer[] = [
  {
    icon: DesktopIcon,
    label: "Desktop apps",
    href: "#apps",
    style: "from-white to-[#e4f0ff] shadow-[0_.9cqw_#acbfe9,0_3cqw_5cqw_-1cqw_#16206141]",
  },
  {
    icon: AndroidLogoIcon,
    label: "Android OS",
    href: "#core",
    style:
      "left-[8%] from-[#617bff] to-[#334add] text-white shadow-[0_.9cqw_#2036b3,0_3cqw_5cqw_-1cqw_#16206141]",
  },
  {
    icon: CpuIcon,
    label: "Hardware & tools",
    href: "#tools",
    style:
      "left-[-3%] from-[#e1faff] to-[#a7f3e5] shadow-[0_.9cqw_#77c1c3,0_3cqw_5cqw_-1cqw_#16206141]",
  },
];

export function ProjectsArtwork() {
  return (
    <div className="grid w-[72%] -rotate-6 gap-[3.6cqw] text-[#1a2954]">
      {projectLayers.map(({ icon: Icon, label, href, style }) => (
        <ActionLink
          key={href}
          href={href}
          className={cn(
            "relative flex items-center gap-[3cqw] rounded-[3.6cqw] border border-white/60 bg-linear-120 px-[4cqw] py-[3.6cqw] text-[3.55cqw] font-[640] tracking-[-.04em] effects:transition-transform effects:duration-450 effects:hover:translate-x-[5%]",
            introMotion,
            style,
          )}
        >
          <Icon className="text-[6.5cqw]" weight="duotone" />
          {label}
          <ArrowRightIcon className="ml-auto" />
        </ActionLink>
      ))}
    </div>
  );
}
