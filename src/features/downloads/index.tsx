import { GuidePage } from "@/components/layout/guide-page";

import { BackupNotice } from "@/features/downloads/components/backup-notice";
import { OtherOptions } from "@/features/downloads/components/other-options";
import { ReleaseHistory } from "@/features/downloads/components/release-history";

import { releases } from "@/services/downloads/catalog.server";

export default function DownloadsPage() {
  return (
    <GuidePage topic="download">
      <BackupNotice />
      <ReleaseHistory releases={releases} />
      <OtherOptions />
    </GuidePage>
  );
}
