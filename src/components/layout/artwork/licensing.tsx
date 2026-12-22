import { SealCheckIcon } from "@phosphor-icons/react/dist/ssr/SealCheck";

import { cn } from "@/lib/utils";

import { lotus } from "./styles";

export function LicensingArtwork() {
  return (
    <div
      className="group/paper aspect-[.77] w-[43%] rotate-8 rounded-[3cqw] bg-[#7393ff] shadow-[0_4cqw_7cqw_#24147830]"
      role="img"
      aria-label="Bliss OS license document"
    >
      <div className="absolute inset-0 transform-[rotate(-16deg)_translateX(-8%)] rounded-[inherit] bg-linear-145 from-white to-[#eff3ff] p-[5cqw] shadow-[0_.7cqw_#d0d6ed,0_2cqw_5cqw_#151b5530] effects:transition-transform effects:duration-450 effects:group-hover/paper:transform-[rotate(-9deg)]">
        <b className={cn(lotus, "h-[9cqw] w-[10cqw] bg-bliss-blue")} />
        <strong className="text-[4cqw] tracking-[-.07em] text-[#151c3c]">Bliss OS</strong>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <i
            key={i}
            className="mt-[2cqw] block h-[1.5cqw] rounded-full bg-[#c9d1eb] nth-5:mb-[5cqw] nth-5:w-3/5"
          />
        ))}
        <SealCheckIcon
          weight="fill"
          className="absolute right-[-20%] bottom-[-10%] bg-[radial-gradient(white_50%,transparent_51%)] text-[26cqw] text-bliss-blue drop-shadow-[0_1cqw_#1a2fc9] effects:animate-[stamp_.48s_.38s_backwards]"
        />
      </div>
    </div>
  );
}
