import type { ComponentPropsWithoutRef } from "react";

import { cn } from "@/lib/utils";

type PageShellProps = Readonly<ComponentPropsWithoutRef<"section"> & { as?: "div" | "section" }>;

export function PageShell({ as: Element = "div", className, ...props }: PageShellProps) {
  return (
    <Element
      {...props}
      className={cn("mx-auto w-[88%] max-w-302.5 max-[1020px]:w-[91%]", className)}
    />
  );
}
