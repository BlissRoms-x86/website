import type { ComponentProps, ReactNode } from "react";

import { AppImage } from "@/components/ui/app-image";

type ImageSectionProps = Readonly<
  Pick<ComponentProps<typeof AppImage>, "src" | "width" | "height" | "alt"> & {
    caption?: ReactNode;
    children: ReactNode;
  }
>;
export function ImageSection({ caption, children, alt, ...image }: ImageSectionProps) {
  return (
    <div
      data-reveal=""
      className="mt-12 grid items-center gap-9 max-sm:mt-6 max-sm:gap-6 wide:grid-cols-[1.12fr_1fr] wide:gap-[8%]"
    >
      <figure className="min-w-0 [&_img]:w-full [&_img]:rounded-2xl [&_img]:border-6 [&_img]:border-[#141723] [&_img]:shadow-xl">
        <AppImage
          {...image}
          alt={alt}
          sizes="(min-width: 1375px) 590px, (min-width: 850px) 45vw, 91vw"
        />
        {caption && (
          <figcaption className="mt-6 text-center text-sm max-sm:mt-4">{caption}</figcaption>
        )}
      </figure>
      {children}
    </div>
  );
}
