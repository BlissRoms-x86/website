import type { ComponentPropsWithoutRef } from "react";

import { cn } from "@/lib/utils";

type DescriptionListProps = Readonly<
  ComponentPropsWithoutRef<"dl"> & {
    layout?: "rows" | "grid";
  }
>;

export function DescriptionList({ layout = "rows", className, ...props }: DescriptionListProps) {
  return (
    <dl
      {...props}
      className={cn(
        layout === "rows"
          ? "divide-y divide-line [&>div]:py-6 [&>div:first-child]:pt-0 [&>div:last-child]:pb-0"
          : "grid gap-8 max-sm:mt-7 max-sm:gap-5 md:grid-cols-3 max-sm:[&_dt]:flex max-sm:[&_dt]:items-center max-sm:[&_dt]:gap-3 max-sm:[&_svg]:mb-0 max-sm:[&_svg]:size-8",
        className,
      )}
    />
  );
}
