import { GuidePage } from "@/components/layout/guide-page";
import { PageShell } from "@/components/layout/page-shell";
import { SectionNav } from "@/components/layout/section-nav";

import { BrandAssets } from "@/features/licensing/components/brand-assets";
import { CommonQuestions } from "@/features/licensing/components/common-questions";
import { ContactForm } from "@/features/licensing/components/contact-form";
import { DeviceTerms } from "@/features/licensing/components/device-terms";
import { LicenseOptions } from "@/features/licensing/components/license-options";
import { ThirdPartyCode } from "@/features/licensing/components/third-party-code";
import { contents } from "@/features/licensing/data/contents";

export default function LicensingPage() {
  return (
    <GuidePage topic="licensing">
      <PageShell className="grid grid-cols-1 border-t border-line max-nav:pt-5 wide:grid-cols-[24%_minmax(0,1fr)] wide:gap-[7%] [&_h2]:mb-8 max-sm:[&_h2]:mb-5 [&_section:first-child]:border-none max-nav:[&_section:first-child]:pt-5">
        <SectionNav label="Licensing sections" items={contents} />
        <div className="min-w-0 max-nav:**:[[id]]:scroll-mt-32">
          <LicenseOptions />
          <CommonQuestions />
          <ThirdPartyCode />
          <DeviceTerms />
          <BrandAssets />
          <ContactForm />
        </div>
      </PageShell>
    </GuidePage>
  );
}
