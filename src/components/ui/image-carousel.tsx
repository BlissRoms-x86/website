import type { KeyboardEventHandler, RefObject, UIEventHandler } from "react";

import { ArrowsOutIcon } from "@phosphor-icons/react/dist/ssr/ArrowsOut";
import * as Lightbox from "@ramka/react/lightbox";

import { AppImage } from "@/components/ui/app-image";

import type { GalleryImage } from "./lightbox";

type CarouselProps = Readonly<{
  items: readonly GalleryImage[];
  label: string;
  active: number;
  viewport: RefObject<HTMLDivElement | null>;
  onScroll: UIEventHandler<HTMLDivElement>;
  onScrollEnd: UIEventHandler<HTMLDivElement>;
  onKeyDown: KeyboardEventHandler<HTMLDivElement>;
}>;

export function ImageCarousel({
  items,
  label,
  active,
  viewport,
  onScroll,
  onScrollEnd,
  onKeyDown,
}: CarouselProps) {
  return (
    <div
      ref={viewport}
      role="group"
      aria-label={label}
      aria-roledescription="carousel"
      className="screen relative flex aspect-video snap-x snap-mandatory scrollbar-none overflow-x-auto overflow-y-hidden rounded-[3.6%/6%] bg-[#15161b] [&::-webkit-scrollbar]:hidden"
      onScroll={onScroll}
      onScrollEnd={onScrollEnd}
      onKeyDown={onKeyDown}
    >
      {items.map(({ src, alt, width, height }, i) => (
        <Lightbox.Trigger
          key={src}
          itemId={src}
          aria-label={`Expand ${alt}`}
          tabIndex={i === active ? 0 : -1}
          className="relative size-full shrink-0 cursor-zoom-in snap-center focus-visible:-outline-offset-4"
        >
          {({ imageRef }) => (
            <>
              <AppImage
                ref={imageRef}
                sizes="(min-width: 1375px) 600px, (min-width: 850px) 45vw, (min-width: 700px) 560px, 84vw"
                src={src}
                alt={alt}
                width={width}
                height={height}
                className="size-full object-contain"
                loading={i === 0 ? "eager" : "lazy"}
                fetchPriority={i === 0 ? "high" : "low"}
              />
              <span className="absolute top-3 right-3 grid size-10 place-items-center rounded-full border border-white/30 bg-bliss-blue/90 text-white backdrop-blur-md max-sm:top-2 max-sm:right-2">
                <ArrowsOutIcon size={20} aria-hidden="true" />
              </span>
            </>
          )}
        </Lightbox.Trigger>
      ))}
    </div>
  );
}
