import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

type SectionDescriptionProps = Readonly<HTMLAttributes<HTMLElement> & { as?: "div" | "p" }>;

export function SectionDescription({ as = "div", className, ...props }: SectionDescriptionProps) {
  if (as === "p") return <p {...props} className={className} />;

  return <div {...props} className={cn("space-y-4 [h2+&]:mt-6 max-sm:[h2+&]:mt-4", className)} />;
}
