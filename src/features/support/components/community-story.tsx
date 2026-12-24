import { CommunityArtwork } from "@/components/layout/artwork/community";
import { SectionDescription } from "@/components/layout/section-description";
import { SectionHeading } from "@/components/layout/section-heading";

export function CommunityStory() {
  return (
    <div
      id="behind-bliss-os"
      className="mb-12 grid items-center gap-6 rounded-3xl bg-soft/50 p-6 max-sm:mb-8 max-sm:p-5 wide:grid-cols-[.85fr_1.15fr] wide:gap-10 lg:p-10"
    >
      <div>
        <SectionHeading emphasis="for humans.">Created by humans,</SectionHeading>
        <CommunityArtwork />
      </div>
      <SectionDescription>
        <p>
          Our community has spent years bringing Android to PCs, long before the current wave of
          industry interest in Android on the desktop. Every step has been shaped by hands-on
          engineering, real-world testing and collaboration in the open.
        </p>
        <p>
          In an age of AI-generated software, we believe understanding matters. Our developers know
          why the code works, can explain the decisions behind it and take responsibility for
          maintaining it. The knowledge shared by open-source communities like ours also helps make
          modern AI tools possible.
        </p>
        <p>
          Supporting Bliss OS means supporting the people, infrastructure and continued research
          behind Android on PC.
        </p>
      </SectionDescription>
    </div>
  );
}
