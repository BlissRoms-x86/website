import type { ComponentProps } from "react";

import { cn } from "@/lib/utils";

import { inputStyle } from "./form";

export function Textarea({ className, ...props }: ComponentProps<"textarea">) {
  return <textarea {...props} className={cn(inputStyle, className)} />;
}
