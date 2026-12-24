"use client";

import { PauseIcon } from "@phosphor-icons/react/dist/ssr/Pause";
import { PlayIcon } from "@phosphor-icons/react/dist/ssr/Play";
import { toast } from "sonner";

import { useMotion } from "@/hooks/useMotion";

export function MotionToggle() {
  const enabled = useMotion();
  function toggle() {
    const value = enabled ? "off" : "on";
    document.documentElement.dataset.motion = value;
    try {
      localStorage.setItem("bliss-motion", value);
    } catch {
      toast.warning("Couldn’t save your animation preference. It may reset on reload.", {
        id: "motion-preference",
      });
    }
    window.dispatchEvent(new Event("bliss-motion"));
  }
  return (
    <button
      type="button"
      className="motion-toggle mt-4 inline-flex items-center gap-2 text-[13px] hover:text-brand"
      onClick={toggle}
    >
      {enabled ? <PauseIcon weight="fill" /> : <PlayIcon weight="fill" />}
      {enabled ? "Pause animations" : "Enable animations"}
    </button>
  );
}
