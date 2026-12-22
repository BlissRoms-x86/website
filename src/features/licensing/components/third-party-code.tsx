import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { ResourceLinks } from "@/components/ui/resource-links";

export function ThirdPartyCode() {
  return (
    <Section contained={false} id="third-party">
      <SectionHeading
        emphasis="code."
        description="Original licenses apply. Most AOSP components use Apache 2.0. Android-Generic’s core uses GPL-2.0. Review included packages with BlissLabs for privacy and security. Third-party providers must make source available for inspection or risk voiding support or retail contracts."
      >
        Third-party
      </SectionHeading>
      <ResourceLinks
        items={[
          { label: "AOSP", href: "https://source.android.com/docs/setup/about/licenses" },
          {
            label: "Bliss OS",
            href: "https://github.com/BlissRoms-x86/manifest/blob/arcadia-x86/License",
          },
          {
            label: "Bliss ROM",
            href: "https://github.com/BlissRoms/platform_manifest/blob/typhoon/LICENSE",
          },
          {
            label: "Android-Generic",
            href: "https://github.com/android-generic/vendor_ag/blob/unified/LICENSE.md",
          },
          {
            label: "Boringdroid",
            href: "https://github.com/boringdroid/boringdroid/blob/master/LICENSE",
          },
          { label: "License catalog", href: "https://github.com/BlissRoms-x86/oss-licenses" },
        ]}
      />
    </Section>
  );
}
