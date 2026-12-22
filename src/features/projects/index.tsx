import { GuidePage } from "@/components/layout/guide-page";

import { CoreProjects } from "@/features/projects/components/core-projects";
import { DesktopApps } from "@/features/projects/components/desktop-apps";
import { DeviceProjects } from "@/features/projects/components/device-projects";

export default function ProjectsPage() {
  return (
    <GuidePage topic="projects">
      <CoreProjects />
      <DesktopApps />
      <DeviceProjects />
    </GuidePage>
  );
}
