import { GuidePage } from "@/components/layout/guide-page";

import { BackupNotice } from "@/features/downloads/components/backup-notice";
import { OtherOptions } from "@/features/downloads/components/other-options";

export default function DownloadsPage() {
  return (
    <GuidePage topic="download">
      <BackupNotice />
      <OtherOptions />
    </GuidePage>
  );
}
