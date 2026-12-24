import { GuidePage } from "@/components/layout/guide-page";

import { FirstContribution } from "@/features/contribute/components/first-contribution";
import { TaskList } from "@/features/contribute/components/task-list";

export default function ContributePage() {
  return (
    <GuidePage topic="contribute">
      <TaskList />
      <FirstContribution />
    </GuidePage>
  );
}
