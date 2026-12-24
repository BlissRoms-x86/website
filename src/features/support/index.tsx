import { GuidePage } from "@/components/layout/guide-page";

import { Donations } from "@/features/support/components/donations";
import { HardwareOffers } from "@/features/support/components/hardware-offers";
import { HardwarePartners } from "@/features/support/components/hardware-partners";

export default function SupportPage() {
  return (
    <GuidePage topic="support">
      <HardwareOffers />
      <Donations />
      <HardwarePartners />
    </GuidePage>
  );
}
