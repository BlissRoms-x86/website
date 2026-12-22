import type { ComponentPropsWithoutRef } from "react";

import { PageShell } from "@/components/layout/page-shell";

import { cn } from "@/lib/utils";

type SectionProps = Readonly<
  ComponentPropsWithoutRef<"section"> & {
    layout?: "stack" | "split";
    contained?: boolean;
  }
>;

export function Section({ layout = "stack", contained = true, className, ...props }: SectionProps) {
  const classes = cn(
    "border-t border-line py-[clamp(48px,6.6vw,98px)] text-[clamp(16px,1.22vw,18px)] leading-relaxed wrap-anywhere text-muted-foreground max-sm:gap-6 max-sm:py-10",
    "[&_:is(h3,dt)+*]:mt-2 [&_h2+.references]:mt-6 max-sm:[&_h2+.references]:mt-4 [&_h2+p]:mt-6 max-sm:[&_h2+p]:mt-4 [&_p]:max-w-[67ch] [&_p]:text-pretty [&_p+fieldset]:mt-6 max-sm:[&_p+fieldset]:mt-4 [&_strong]:text-ink",
    "[&_:is(p,dd)>a]:text-brand [&_:is(p,dd)>a]:underline [&_:is(p,dd)>a]:decoration-brand/30 [&_:is(p,dd)>a]:underline-offset-4 [&_:is(p,dd)>a:hover]:text-ink [&_:target_h3]:text-brand [&_:target:is(h3,summary)]:text-brand",
    layout === "split" && "grid items-start gap-9 wide:grid-cols-[.85fr_1.15fr] wide:gap-[8%]",
    className,
  );
  if (!contained) return <section {...props} className={classes} />;
  return <PageShell as="section" {...props} className={classes} />;
}
