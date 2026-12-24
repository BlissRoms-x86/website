import { AppImage } from "@/components/ui/app-image";

import { cn } from "@/lib/utils";

import { lotus } from "./styles";

const windowStyle =
  "absolute rounded-[3cqw] border-[.85cqw] border-[#171920] shadow-[0_2px_3px_#14164d66,0_5cqw_8cqw_-3cqw_#11194466] effects:transition-transform effects:duration-450";

export function AboutArtwork() {
  return (
    <div className="group/windows aspect-[1.5] w-[93%] effects:animate-[wake_.64s_cubic-bezier(.22,.75,.2,1)_backwards]">
      <AppImage
        className={cn(
          windowStyle,
          "w-[89%] -rotate-6 effects:group-hover/windows:translate-y-[-3%] effects:group-hover/windows:-rotate-3",
        )}
        alt="Bliss OS 15 desktop"
        src="/images/screenshots/bliss-os-15-desktop.webp"
        sizes="(min-width: 1375px) 480px, (min-width: 850px) 36vw, (min-width: 640px) 422px, 74vw"
        width={1920}
        height={1080}
      />
      <AppImage
        className={cn(
          windowStyle,
          "right-0 bottom-0 w-[62%] rotate-7 effects:animate-[pop-up_.55s_.3s_backwards] effects:group-hover/windows:translate-y-[5%] effects:group-hover/windows:rotate-4",
        )}
        alt="Bliss OS 15 app launcher"
        src="/images/screenshots/bliss-os-15-launcher.webp"
        sizes="(min-width: 1375px) 335px, (min-width: 850px) 26vw, (min-width: 640px) 295px, 52vw"
        width={600}
        height={309}
      />
      <b
        aria-hidden="true"
        className="absolute bottom-[2%] left-[10%] grid aspect-square w-[18%] -rotate-12 place-items-center rounded-[26%] bg-linear-145 from-[#65baff] to-[#2641ff] to-80% shadow-[inset_0_3px_4px_#fff9,0_1cqw_#1831bd,0_3cqw_5cqw_#2b3caa55] effects:animate-[pop-up_.55s_.3s_backwards]"
      >
        <span className={cn(lotus, "h-[90%] w-[79%] bg-white")} />
      </b>
    </div>
  );
}
