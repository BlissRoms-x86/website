import { ArrowRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowRight";
import { GitPullRequestIcon } from "@phosphor-icons/react/dist/ssr/GitPullRequest";

import { ActionLink } from "@/components/ui/action-link";

import { cn } from "@/lib/utils";

import { introMotion } from "./styles";

export function ContributeArtwork() {
  return (
    <div className="w-[88%] -rotate-5 rounded-[4cqw] bg-[#191d32] p-[5.5cqw] font-mono text-[3cqw] leading-[1.65] font-medium text-[#dde2ff] shadow-[0_.7cqw_#a2acd266,0_5cqw_9cqw_-3cqw_#14267355]">
      <div className="mb-[4cqw] flex items-center gap-[1cqw] text-[2.5cqw] text-[#bec6eb] [&_i]:size-[2cqw] [&_i]:rounded-full">
        <i className="bg-[#ff8381]" />
        <i className="bg-[#ffd382]" />
        <i className="mr-[5cqw] bg-[#65dcb0]" />
        first-change.md
      </div>
      <code className="block *:block *:px-[2cqw] *:py-[.8cqw] [&_b]:bg-[#26b89627] [&_b]:font-medium [&_b]:text-[#87f4c2]">
        <span className={cn("text-[#afbdff]", introMotion)}>@@ installation guide @@</span>
        <s className={cn("bg-[#fd638425] text-[#ffc7d4] no-underline", introMotion)}>
          − Check your hardware.
        </s>
        <b className={introMotion}>+ Test Wi-Fi and audio.</b>
        <b className={introMotion}>+ Record your PC model.</b>
      </code>
      <ActionLink
        href="#start"
        className="absolute right-[-4cqw] bottom-[-6cqw] flex rotate-9 items-center gap-[1.5cqw] rounded-[4cqw] bg-bliss-blue px-[3.2cqw] py-[2.6cqw] font-sans text-[3.2cqw] font-semibold text-white shadow-[0_2cqw_5cqw_#181f7c40] hover:brightness-110"
      >
        <GitPullRequestIcon />
        Your first contribution
        <ArrowRightIcon />
      </ActionLink>
    </div>
  );
}
