import { GuidePage } from "@/components/layout/guide-page";

import { BackupNotice } from "@/features/downloads/components/backup-notice";
import { OtherOptions } from "@/features/downloads/components/other-options";
import { ReleaseHistory } from "@/features/downloads/components/release-history";

import type { Release } from "@/services/downloads/schemas";

export default function DownloadsPage({ category }: Readonly<{ category: Release["category"] }>) {
  return (
    <GuidePage topic="download">
      <BackupNotice />
      <ReleaseHistory category={category} />
      <OtherOptions />
    </GuidePage>
  );
}
