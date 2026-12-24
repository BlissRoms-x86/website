import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr/ArrowUpRight";

import { Section } from "@/components/layout/section";
import { ActionLink } from "@/components/ui/action-link";

import { CommunityStory } from "@/features/support/components/community-story";
import { funds } from "@/features/support/data/funding";

export function Donations() {
  return (
    <Section>
      <CommunityStory />
      <h3 id="donate">Choose where to give.</h3>
      <div data-reveal="" className="mt-4 mb-8 divide-y divide-line border-y border-line">
        {funds.map(({ name, body, href, icon: Icon }, i) => {
          return (
            <ActionLink
              className="group grid grid-cols-[auto_1fr_auto] items-center gap-x-5 gap-y-1 py-6 hover:text-brand max-sm:gap-x-3 max-sm:py-5 md:grid-cols-[auto_36%_1fr_auto] max-sm:[&_span]:text-sm max-sm:[&_strong]:text-lg max-sm:[&_svg]:size-6"
              key={name}
              href={href}
            >
              <Icon
                className="row-span-2 text-brand md:row-span-1"
                size={32}
                weight={i === 1 ? "fill" : "duotone"}
              />
              <strong className="text-xl tracking-tight group-hover:text-brand md:text-2xl">
                {name}
              </strong>
              <span className="max-md:col-start-2">{body}</span>
              <ArrowUpRightIcon
                size={24}
                className="transition-transform group-hover:translate-x-1 max-md:col-start-3 max-md:row-span-2 max-md:row-start-1"
              />
            </ActionLink>
          );
        })}
      </div>
      <p>
        Our fiscal host,{" "}
        <ActionLink href="https://opencollective.com/blisslabs">BlissLabs</ActionLink>, publishes
        the ledger. A month of sponsorship helps cover power, hosting and bandwidth.
      </p>
    </Section>
  );
}
