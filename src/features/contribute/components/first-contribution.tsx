import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { ActionLink } from "@/components/ui/action-link";
import { ResourceLinks } from "@/components/ui/resource-links";

import { externalRoutes, routes } from "@/config/routes";
import { site } from "@/config/site";

type StepNumberProps = Readonly<{ number: string }>;

function StepNumber({ number }: StepNumberProps) {
  return (
    <div
      className="mb-6 flex items-center gap-5 text-4xl font-semibold tracking-tighter text-brand after:h-px after:grow after:bg-line max-sm:mb-3 max-sm:text-2xl"
      aria-hidden="true"
    >
      {number}
    </div>
  );
}

export function FirstContribution() {
  return (
    <Section id="start">
      <div>
        <SectionHeading emphasis="patch.">Your first</SectionHeading>
        <ResourceLinks
          items={[
            { label: "Project map", href: routes.projects },
            { label: "Lend a machine", href: routes.support },
          ]}
        />
      </div>
      <ol className="mt-12 grid gap-9 max-sm:mt-7 max-sm:gap-6 md:grid-cols-3 md:gap-12">
        <li>
          <StepNumber number="01" />
          <h3>Introduce yourself</h3>
          <p>
            Share your hardware and plans on{" "}
            <ActionLink href={externalRoutes.matrix}>Matrix</ActionLink> or{" "}
            <ActionLink href={externalRoutes.telegram}>Telegram</ActionLink>. Development rooms
            don’t offer archived build support.
          </p>
        </li>
        <li>
          <StepNumber number="02" />
          <h3>Check the terms</h3>
          <p>
            Read the{" "}
            <ActionLink href={`${site.repository}/blob/master/CODE_OF_CONDUCT.md`}>
              Code of Conduct
            </ActionLink>
            . Sign the <ActionLink href={`${site.repository}/blob/master/CLA.md`}>CLA</ActionLink>{" "}
            before merging original work. Companies must also email a Corporate CLA to{" "}
            <ActionLink href="mailto:contact@blisslabs.org">contact@blisslabs.org</ActionLink>.
          </p>
        </li>
        <li>
          <StepNumber number="03" />
          <h3>Submit one change</h3>
          <p>
            Keep upstream authorship and follow each repo’s{" "}
            <ActionLink href={routes.licensing}>license</ActionLink>. Use{" "}
            <ActionLink href={externalRoutes.gerrit}>Gerrit</ActionLink> when the README specifies
            it. Otherwise open a GitHub pull request.
          </p>
        </li>
      </ol>
    </Section>
  );
}
