"use client";

import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type DeviceFrameProps = Readonly<{
  children: ReactNode;
  className?: string;
  tilted?: boolean;
  motion?: boolean;
}>;

export function DeviceFrame({
  children,
  className,
  tilted = false,
  motion = false,
}: DeviceFrameProps) {
  return (
    <div
      onPointerMove={(event) => {
        if (!tilted || !motion || event.pointerType === "touch") return;
        const el = event.currentTarget;
        const box = el.getBoundingClientRect();
        const x = (event.clientX - box.left) / box.width;
        const y = (event.clientY - box.top) / box.height;
        el.style.setProperty("--pitch", (0.5 - y) * 10 + "deg");
        el.style.setProperty("--yaw", (x - 0.5) * 15 + "deg");
        el.style.setProperty("--shine-x", x * 100 + "%");
        el.style.setProperty("--shine-y", y * 100 + "%");
      }}
      onPointerLeave={({ currentTarget }) => {
        for (const prop of ["--pitch", "--yaw", "--shine-x", "--shine-y"])
          currentTarget.style.removeProperty(prop);
      }}
      className={cn(
        "device-frame relative rounded-[6%/10%] bg-[#101116] p-[2.5%]",
        tilted && "device",
        className,
      )}
    >
      {children}
    </div>
  );
}
