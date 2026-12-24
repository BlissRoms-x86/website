import type { ComponentProps } from "react";

import Link from "next/link";

import type { VariantProps } from "class-variance-authority";

import { buttonVariants } from "@/components/ui/button";

import { shortcutFor } from "@/config/redirects";

import { cn } from "@/lib/utils";

type ButtonStyle = VariantProps<typeof buttonVariants>;
type ActionLinkProps = Readonly<
  Omit<ComponentProps<"a">, "href"> & { href: string } & (
      | { variant?: "text"; size?: never }
      | { variant: NonNullable<ButtonStyle["variant"]>; size?: ButtonStyle["size"] }
    )
>;

export function ActionLink({ href, className, variant, size, ...props }: ActionLinkProps) {
  const style =
    variant === "text"
      ? "textlink inline-flex items-center gap-2 text-[15px] font-semibold tracking-tight hover:text-brand"
      : variant && buttonVariants({ variant, size });
  const classes = cn(style, className) || undefined;
  // Outbound shortcuts need a document navigation, not a prefetched app route.
  if (!href.startsWith("/") || href.startsWith("/brand/") || props.download) {
    const target = props.download ? href : (shortcutFor(href) ?? href);
    return <a {...props} href={target} className={classes} />;
  }
  return <Link {...props} href={href} className={classes} />;
}
