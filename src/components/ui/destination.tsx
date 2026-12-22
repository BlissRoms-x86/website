import type { Icon } from "@phosphor-icons/react";
import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowRight";
import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowUpRight";
import { BookOpenIcon } from "@phosphor-icons/react/dist/ssr/BookOpen";
import { ChatCircleDotsIcon } from "@phosphor-icons/react/dist/ssr/ChatCircleDots";
import { DiscordLogoIcon } from "@phosphor-icons/react/dist/ssr/DiscordLogo";
import { EnvelopeSimpleIcon } from "@phosphor-icons/react/dist/ssr/EnvelopeSimple";
import { GitBranchIcon } from "@phosphor-icons/react/dist/ssr/GitBranch";
import { GithubLogoIcon } from "@phosphor-icons/react/dist/ssr/GithubLogo";
import { HeartIcon } from "@phosphor-icons/react/dist/ssr/Heart";
import { RedditLogoIcon } from "@phosphor-icons/react/dist/ssr/RedditLogo";
import { TelegramLogoIcon } from "@phosphor-icons/react/dist/ssr/TelegramLogo";
import { XLogoIcon } from "@phosphor-icons/react/dist/ssr/XLogo";

import { ActionLink } from "@/components/ui/action-link";

import { routes } from "@/config/routes";

type DestinationIcon = Readonly<{ pattern: string; icon: Icon }>;

const destinations: readonly DestinationIcon[] = [
  { pattern: "github.com/", icon: GithubLogoIcon },
  { pattern: "mailto:", icon: EnvelopeSimpleIcon },
  { pattern: "t.me/", icon: TelegramLogoIcon },
  { pattern: "matrix.to/", icon: ChatCircleDotsIcon },
  { pattern: "discord.com/", icon: DiscordLogoIcon },
  { pattern: "reddit.com/", icon: RedditLogoIcon },
  { pattern: "https://x.com/", icon: XLogoIcon },
  { pattern: "opencollective.com/", icon: HeartIcon },
  { pattern: "review.blissroms.com", icon: GitBranchIcon },
  { pattern: "Documentation", icon: BookOpenIcon },
];

type DestinationProps = Readonly<{
  href: string;
  label: string;
  quiet?: boolean;
}>;

export function Destination({ href, label, quiet = false }: DestinationProps) {
  const Icon = destinations.find(({ pattern }) => href.includes(pattern))?.icon;
  const Arrow = href.startsWith(routes.home) ? ArrowRightIcon : ArrowUpRightIcon;
  return (
    <ActionLink
      href={href}
      className={
        quiet
          ? "inline-flex w-fit items-center gap-2 text-muted-foreground hover:text-brand"
          : "group inline-flex items-center gap-1.5 text-[15px] font-semibold text-brand hover:text-ink"
      }
    >
      {Icon && (
        <Icon
          aria-hidden="true"
          size={quiet ? 17 : 18}
          weight={Icon === GithubLogoIcon ? "fill" : "regular"}
        />
      )}
      {label}
      {!quiet && !Icon && (
        <Arrow
          aria-hidden="true"
          size={15}
          className="transition-transform group-hover:translate-x-0.5"
        />
      )}
    </ActionLink>
  );
}
