"use client";

import * as Lightbox from "@ramka/react/lightbox";

import { DeviceFrame } from "@/components/ui/device-frame";
import { ImageCarousel } from "@/components/ui/image-carousel";
import { LightboxGallery } from "@/components/ui/lightbox";
import { SegmentedControl } from "@/components/ui/segmented-control";

import { shots } from "@/features/home/data/screenshots";
import { useCarousel } from "@/features/home/hooks/useCarousel";

const ids = shots.map((shot) => shot.src);

const previews = shots.map(({ name, src, icon }) => ({ label: name, value: src, icon }));

export function ScreenshotGallery() {
  const { motion, active, viewport, select, onScroll, onScrollEnd, onKeyDown } = useCarousel(
    shots.length,
  );
  return (
    <Lightbox.Root
      itemIds={ids}
      value={ids[active]}
      onValueChange={(id) => {
        const next = shots.findIndex((shot) => shot.src === id);
        if (next >= 0) select(next, false);
      }}
      loop
      viewTransition={motion}
    >
      <div className="demo relative pt-5 text-center max-nav:mx-auto max-nav:mt-6 max-nav:w-[93%] max-nav:max-w-147.5 max-sm:w-[97%] max-sm:pt-2">
        <DeviceFrame tilted motion={motion}>
          <ImageCarousel
            label="Bliss OS screenshots"
            items={shots}
            active={active}
            viewport={viewport}
            onScroll={onScroll}
            onScrollEnd={onScrollEnd}
            onKeyDown={onKeyDown}
          />
        </DeviceFrame>
        <SegmentedControl
          name="desktop-preview"
          legend="Desktop previews"
          items={previews}
          active={active}
          onSelect={select}
          className="mt-9 flex justify-center max-sm:mt-5 md:mt-14"
        />
      </div>
      <LightboxGallery framed items={shots} label="Bliss OS desktop screenshots" />
    </Lightbox.Root>
  );
}
