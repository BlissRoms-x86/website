import type { ComponentProps } from "react";

import { type VariantProps, cva } from "class-variance-authority";

import { cn } from "@/lib/utils";

const iconButtonVariants = cva("", {
  variants: {
    variant: {
      plain: "grid size-10 place-items-center rounded-full hover:bg-soft",
      brand:
        "grid size-11 place-items-center rounded-full bg-brand text-page shadow-md shadow-brand/20",
      soft: "grid size-11 place-items-center rounded-full bg-soft text-ink",
    },
  },
  defaultVariants: { variant: "plain" },
});
type IconButtonProps = Readonly<
  ComponentProps<"button"> & VariantProps<typeof iconButtonVariants> & { "aria-label": string }
>;

// React 19 forwards the ref supplied by Base UI through the remaining props.
export function IconButton({ type = "button", variant, className, ...props }: IconButtonProps) {
  return (
    <button type={type} className={cn(iconButtonVariants({ variant }), className)} {...props} />
  );
}
