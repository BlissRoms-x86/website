"use client";

import type { ComponentProps } from "react";

import Image from "next/image";

import { cn } from "@/lib/utils";

type AppImageProps = Readonly<
  Omit<
    ComponentProps<typeof Image>,
    "alt" | "draggable" | "onContextMenu" | "onDragStart" | "onCopy"
  > & {
    alt: string;
    sizes: string;
  }
>;

export function AppImage({ alt, className, ...props }: AppImageProps) {
  return (
    <Image
      {...props}
      alt={alt}
      className={cn("select-none [-webkit-touch-callout:none]", className)}
      draggable={false}
      onContextMenu={(event) => event.preventDefault()}
      onDragStart={(event) => event.preventDefault()}
      onCopy={(event) => event.preventDefault()}
    />
  );
}
