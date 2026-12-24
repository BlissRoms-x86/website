import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

import { inputStyle } from "./form";

export function Input({ className, ...props }: ComponentProps<"input">) {
  return <input {...props} className={cn(inputStyle, className)} />;
}
