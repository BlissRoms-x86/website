"use client";

import { CaretLeftIcon } from "@phosphor-icons/react/dist/ssr/CaretLeft";
import { CaretRightIcon } from "@phosphor-icons/react/dist/ssr/CaretRight";
import { MagnifyingGlassMinusIcon } from "@phosphor-icons/react/dist/ssr/MagnifyingGlassMinus";
import { MagnifyingGlassPlusIcon } from "@phosphor-icons/react/dist/ssr/MagnifyingGlassPlus";
import { XIcon } from "@phosphor-icons/react/dist/ssr/X";
import * as Lightbox from "@ramka/react/lightbox";

import { AppImage } from "@/components/ui/app-image";

import { cn } from "@/lib/utils";

import { DeviceFrame } from "./device-frame";

const focusRing =
  "focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white";
const control = cn(
  "grid size-11 place-items-center rounded-full border border-white/14 bg-white/5 text-white hover:bg-white/14",
  focusRing,
);
const navigation = cn(control, "row-start-2 viewer-narrow:hidden viewer-short:row-start-1");

const zoomControl = cn(control, "disabled:opacity-35");

const viewer = cn(
  "fixed inset-0 z-50 grid grid-cols-[44px_minmax(0,1fr)_44px] grid-rows-[44px_minmax(0,1fr)_auto] items-center gap-x-5 gap-y-[clamp(12px,2.8vh,32px)] text-white",
  "pt-[max(12px,env(safe-area-inset-top))] pr-[max(var(--edge),env(safe-area-inset-right))] pb-[max(20px,env(safe-area-inset-bottom))] pl-[max(var(--edge),env(safe-area-inset-left))] [--edge:clamp(12px,2.4vw,36px)]",
  "viewer-narrow:gap-x-2 viewer-narrow:gap-y-3",
  "viewer-short:grid-rows-[100%] viewer-short:gap-x-3 viewer-short:gap-y-0 viewer-short:pt-[max(14px,env(safe-area-inset-top))] viewer-short:pb-[max(18px,env(safe-area-inset-bottom))]",
);

export type GalleryImage = Readonly<{
  src: string;
  alt: string;
  name?: string;
  width: number;
  height: number;
}>;
type LightboxGalleryProps = Readonly<{
  items: readonly GalleryImage[];
  label: string;
  framed?: boolean;
}>;

export function LightboxGallery({ items, label, framed = false }: LightboxGalleryProps) {
  const slides = (
    <Lightbox.Slides
      aria-label={label}
      aria-roledescription="carousel"
      className={cn(
        "size-full",
        framed &&
          "aspect-video h-auto rounded-[3.6%/6%] bg-[#0b0c12] viewer-narrow:aspect-auto viewer-narrow:h-full viewer-narrow:rounded-none viewer-narrow:bg-transparent",
      )}
    >
      {items.map(({ src, alt, width, height, name }, index) => (
        <Lightbox.Slide key={src} className="h-full min-w-full shrink-0">
          <Lightbox.Item
            index={index}
            itemId={src}
            caption={name ?? alt}
            aria-roledescription="slide"
            aria-label={`${index + 1} of ${items.length}`}
            className="size-full"
          >
            <Lightbox.Zoom className="size-full">
              <Lightbox.Media width={width} height={height}>
                <AppImage
                  src={src}
                  alt={alt}
                  width={width}
                  height={height}
                  sizes="(min-width: 760px) calc(100vw - 200px), 100vw"
                  loading="eager"
                  className="object-contain"
                />
              </Lightbox.Media>
            </Lightbox.Zoom>
          </Lightbox.Item>
        </Lightbox.Slide>
      ))}
    </Lightbox.Slides>
  );
  return (
    <Lightbox.Portal>
      <Lightbox.Backdrop className="fixed inset-0 z-40 bg-[radial-gradient(ellipse_at_50%_45%,#334276e8,#101526f7_65%,#070a13fa)] backdrop-blur-xl" />
      <Lightbox.Content aria-label={label} className={viewer}>
        <div className="col-span-2 col-start-1 row-start-1 flex min-w-0 items-center gap-3 viewer-short:hidden">
          <Lightbox.Counter className="shrink-0 font-mono text-xs text-sky-200 tabular-nums" />
          {items.some((item) => item.name || item.alt) && (
            <span aria-hidden="true" className="h-4 w-px bg-white/25" />
          )}
          <Lightbox.Caption className="truncate text-sm font-medium sm:text-base" />
          <div className="ml-auto hidden shrink-0 gap-2 viewer-narrow:flex">
            <Lightbox.ZoomOut aria-label="Zoom out" className={zoomControl}>
              <MagnifyingGlassMinusIcon size={20} aria-hidden="true" />
            </Lightbox.ZoomOut>
            <Lightbox.ZoomIn aria-label="Zoom in" className={zoomControl}>
              <MagnifyingGlassPlusIcon size={20} aria-hidden="true" />
            </Lightbox.ZoomIn>
          </div>
        </div>
        <Lightbox.Close
          aria-label="Close preview"
          className={cn(control, "col-start-3 row-start-1 viewer-short:self-start")}
        >
          <XIcon size={20} aria-hidden="true" />
        </Lightbox.Close>
        <div className="@container-size col-start-2 row-start-2 grid min-h-0 grid-cols-[100%] grid-rows-[100%] place-items-center self-stretch viewer-narrow:col-span-full viewer-short:row-start-1">
          {framed ? (
            <div className="w-[min(100cqw,170cqh)] viewer-narrow:contents">
              <DeviceFrame className="viewer-narrow:contents viewer-narrow:before:hidden">
                {slides}
              </DeviceFrame>
            </div>
          ) : (
            slides
          )}
        </div>
        {items.length > 1 && (
          <>
            <Lightbox.Previous
              aria-label="Previous image"
              className={cn(navigation, "col-start-1")}
            >
              <CaretLeftIcon size={22} aria-hidden="true" />
            </Lightbox.Previous>
            <Lightbox.ThumbnailGroup
              aria-label="Choose an image"
              className="col-start-2 row-start-3 flex max-w-full scrollbar-none gap-2 justify-self-center overflow-x-auto rounded-[18px] bg-white/5 p-1.75 inset-ring inset-ring-white/12 viewer-narrow:col-span-full viewer-narrow:w-full viewer-narrow:max-w-sm viewer-narrow:gap-1.5 viewer-short:hidden"
            >
              {items.map(({ src, alt, name }, index) => (
                <Lightbox.Thumbnail
                  key={src}
                  index={index}
                  aria-label={name ?? alt}
                  className={cn(
                    "h-[clamp(44px,4.5vw,52px)] w-[clamp(56px,8vw,92px)] flex-none rounded-[11px] opacity-55 hover:opacity-100 focus-visible:opacity-100 viewer-narrow:aspect-video viewer-narrow:h-auto viewer-narrow:min-h-11 viewer-narrow:w-[calc(25%-4.5px)]",
                    "data-active:opacity-100 data-active:ring-2 data-active:ring-sky-300 data-active:ring-offset-2 data-active:ring-offset-[#121829]",
                    focusRing,
                  )}
                >
                  <AppImage
                    src={src}
                    alt=""
                    sizes="(min-width: 760px) 92px, 23vw"
                    width={96}
                    height={54}
                    className="size-full rounded-[inherit] object-cover"
                  />
                </Lightbox.Thumbnail>
              ))}
            </Lightbox.ThumbnailGroup>
            <Lightbox.Next aria-label="Next image" className={cn(navigation, "col-start-3")}>
              <CaretRightIcon size={22} aria-hidden="true" />
            </Lightbox.Next>
          </>
        )}
      </Lightbox.Content>
    </Lightbox.Portal>
  );
}
