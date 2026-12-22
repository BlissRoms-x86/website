import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { ActionLink } from "@/components/ui/action-link";
import { Disclosure } from "@/components/ui/disclosure";

export function CommonQuestions() {
  return (
    <Section contained={false} id="faq" className="[&_details:last-child]:border-none">
      <SectionHeading emphasis="questions.">Common</SectionHeading>
      <Disclosure summary="Which builds can companies use?">
        <p>
          For a basic x86 or x86_64 deployment, evaluate public Vanilla, FOSS, bare-bones Bass OS or
          AOSP builds without Google Apps, Native Bridge or Widevine. Use the open-source components
          as supplied or share changes under their licenses. Review every bundled component before
          shipping.
        </p>
      </Disclosure>
      <Disclosure summary="Can we deploy an existing GApps ISO?">
        <p>
          No. The restriction includes archived images, internal or staging systems, customer
          devices, kiosks, signage, POS terminals, school fleets, appliances and preloads.
          Rebranding or changing apps doesn’t grant rights.
        </p>
        <p>
          Contact Navotpala Tech before commercial use. Proprietary components can require separate
          per-product licenses from Google, Intel or other vendors, plus device-specific
          certification such as CTS. Some aren’t available for generic installations.
        </p>
      </Disclosure>
      <Disclosure summary="How do the archived editions differ?">
        <p>
          GApps includes Play Store and Play Services, with media and ARM compatibility options.
          FOSS provides open alternatives. Vanilla has basic media support without added apps or
          services.
        </p>
      </Disclosure>
      <Disclosure summary="What proprietary software might be bundled?">
        <p>
          Check each image, including Vanilla and FOSS, for firmware, Linux drivers such as
          broadcom-wl and H.264 or HEVC codecs. Some builds also include Houdini or
          libndk-translation, Widevine L3 or proprietary fonts. Their presence grants no commercial
          redistribution rights.
        </p>
      </Disclosure>
      <Disclosure summary="Can I build a product from the source?">
        <p>
          Yes, under each repository’s terms. For open-source Android-PC, Bliss OS, Bliss OS Go and
          Bliss code, use the source as supplied, contribute changes back or publish the full source
          independently. This excludes proprietary add-ons. Contact the team for closed changes or
          custom branding.
        </p>
      </Disclosure>
      <Disclosure summary="Must I publish my changes?">
        <p>
          Requirements vary by repository and build tool. Check each license, including the specific
          Android-Generic version. The{" "}
          <ActionLink href="https://github.com/android-generic/agpm-auto-oss-license-documentation">
            license documentation tool
          </ActionLink>{" "}
          helps identify dependencies. Ask us if you’re unsure.
        </p>
      </Disclosure>
    </Section>
  );
}
