import type { Topic } from "@/config/introductions";

import { AboutArtwork } from "./artwork/about";
import { ContributeArtwork } from "./artwork/contribute";
import { DownloadArtwork } from "./artwork/download";
import { LicensingArtwork } from "./artwork/licensing";
import { ProjectsArtwork } from "./artwork/projects";
import { SupportArtwork } from "./artwork/support";

const illustrations = {
  about: AboutArtwork,
  projects: ProjectsArtwork,
  support: SupportArtwork,
  licensing: LicensingArtwork,
  download: DownloadArtwork,
  contribute: ContributeArtwork,
} satisfies Partial<Record<Topic, () => React.JSX.Element>>;

export type ArtworkTopic = keyof typeof illustrations;

export function Artwork({ topic }: Readonly<{ topic: ArtworkTopic }>) {
  const Illustration = illustrations[topic];
  return <Illustration />;
}
