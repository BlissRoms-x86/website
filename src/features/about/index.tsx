import { GuidePage } from "@/components/layout/guide-page";

import { Community } from "@/features/about/components/community";
import { FirstBoot } from "@/features/about/components/first-boot";
import { NextSteps } from "@/features/about/components/next-steps";

export default function AboutPage() {
  return (
    <GuidePage topic="about">
      <FirstBoot />
      <NextSteps />
      <Community />
    </GuidePage>
  );
}
