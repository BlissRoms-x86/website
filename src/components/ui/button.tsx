import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { type VariantProps, cva } from "class-variance-authority";

import { cn } from "@/lib/utils";

export const buttonVariants = cva(
  "btn inline-flex min-h-13 items-center justify-center gap-2.5 rounded-full px-5 py-3 text-[15px] leading-snug font-semibold tracking-tight max-sm:min-h-11 max-sm:px-4 max-sm:text-sm",
  {
    variants: {
      variant: {
        primary:
          "primary bg-brand text-page shadow-md shadow-brand/15 hover:shadow-lg hover:shadow-brand/25",
        secondary:
          "bg-soft text-brand inset-ring inset-ring-brand/25 hover:bg-brand hover:text-page",
      },
      size: { default: "", compact: "min-h-10 px-4 py-2 text-sm", large: "min-h-13" },
    },
    defaultVariants: { variant: "secondary", size: "default" },
  },
);
type ButtonProps = Readonly<
  Omit<ButtonPrimitive.Props, "className"> & { className?: string } & VariantProps<
      typeof buttonVariants
    >
>;

export function Button({ type = "button", variant, size, className, ...props }: ButtonProps) {
  return (
    <ButtonPrimitive
      data-slot="button"
      type={type}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}
