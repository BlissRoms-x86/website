import { Archives } from "@/features/home/components/archives";
import { DesktopTools } from "@/features/home/components/desktop-tools";
import { GetInvolved } from "@/features/home/components/get-involved";
import { Hero } from "@/features/home/components/hero";
import { Network } from "@/features/home/components/network";

export default function HomePage() {
  return (
    <>
      <Hero />
      <DesktopTools />
      <Network />
      <GetInvolved />
      <Archives />
    </>
  );
}
