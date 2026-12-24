import { GuidePage } from "@/components/layout/guide-page";

import { ReleaseMilestones } from "@/features/status/components/release-milestones";
import { ReleaseSummary } from "@/features/status/components/release-summary";
import { UpgradeNotes } from "@/features/status/components/upgrade-notes";

export default function StatusPage() {
  return (
    <GuidePage topic="status" artwork={<ReleaseSummary />}>
      <ReleaseMilestones />
      <UpgradeNotes />
    </GuidePage>
  );
}
