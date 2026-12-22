import { GuidePage } from "@/components/layout/guide-page";

import { BackupNotice } from "@/features/downloads/components/backup-notice";
import { OtherOptions } from "@/features/downloads/components/other-options";
import type { ReleaseFilters } from "@/features/downloads/components/release-filters";
import { ReleaseHistory } from "@/features/downloads/components/release-history";

export default function DownloadsPage(filters: ReleaseFilters) {
  return (
    <GuidePage topic="download">
      <BackupNotice />
      <ReleaseHistory {...filters} />
      <OtherOptions />
    </GuidePage>
  );
}
