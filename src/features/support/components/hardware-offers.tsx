import { CloudArrowUpIcon } from "@phosphor-icons/react/dist/ssr/CloudArrowUp";
import { CpuIcon } from "@phosphor-icons/react/dist/ssr/Cpu";
import { DevicesIcon } from "@phosphor-icons/react/dist/ssr/Devices";

import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { DescriptionList } from "@/components/ui/description-list";
import { ResourceLinks } from "@/components/ui/resource-links";

import { contactEmails } from "@/config/routes";

import { mailto } from "@/lib/mailto";

export function HardwareOffers() {
  return (
    <Section id="offer">
      <div className="mx-auto max-w-2xl text-center [&_.references]:justify-center">
        <SectionHeading
          emphasis="you lend?"
          description="Tell us what’s available and for how long. We keep addresses private and credit donors on request."
        >
          What can
        </SectionHeading>
        <ResourceLinks
          items={[
            {
              label: "Email an offer",
              href: mailto(contactEmails.general, "Infrastructure offer"),
            },
          ]}
        />
      </div>
      <DescriptionList layout="grid" className="mt-14 gap-9 md:gap-12">
        <div>
          <dt className="border-t border-line pt-6">
            <CpuIcon className="mb-5 text-brand" size={42} weight="duotone" />A build machine
          </dt>
          <dd>
            High-core x86_64 hosts with ample RAM and fast storage for Android, kernel and Mesa
            builds. Include CPU, memory, disk, uptime and SSH or GitHub Actions availability.
          </dd>
        </div>
        <div>
          <dt className="border-t border-line pt-6">
            <CloudArrowUpIcon
              className="mb-5 text-teal-600 dark:text-teal-300"
              size={42}
              weight="duotone"
            />
            A mirror or storage
          </dt>
          <dd>
            Object storage or HTTP/rsync hosting for nightly ISOs, debug files and source snapshots.
            Include region, capacity and bandwidth.
          </dd>
        </div>
        <div>
          <dt className="border-t border-line pt-6">
            <DevicesIcon
              className="mb-5 text-purple-600 dark:text-purple-300"
              size={42}
              weight="duotone"
            />
            Hardware for testing
          </dt>
          <dd>
            UEFI laptops, tablets, mini PCs, ARM boards, TV or kiosk devices. Spare NVMe drives and
            RAM help too.
          </dd>
        </div>
      </DescriptionList>
    </Section>
  );
}
