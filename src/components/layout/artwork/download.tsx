import { cn } from "@/lib/utils";

import { lotus } from "./styles";

export function DownloadArtwork() {
  return (
    <div
      className="group/disc aspect-[1.23] w-[72%] -rotate-8 drop-shadow-[0_4cqw_4cqw_#22328644]"
      role="img"
      aria-label="Bliss OS installation disc"
    >
      <div className="absolute top-[-4%] right-0 aspect-square w-[83%] rounded-full bg-[repeating-radial-gradient(#fff2_0_1px,transparent_1px_3px),conic-gradient(#93a4ce,#fafaff,#a1f2fa,#d0a6ff,#98a7dd,#fff,#fff9bd,#ffc3e5,#91a6ea,#93a4ce)] shadow-[inset_0_0_0_.6cqw_#ffffffad,inset_0_0_0_1cqw_#98a2c2] [mask:radial-gradient(transparent_8%,black_8.5%)] after:absolute after:inset-[33%] after:rounded-full after:border-[.5cqw] after:border-white after:bg-[#a2abceaa] after:shadow-[0_0_0_1cqw_#aab3cd] effects:animate-[disc-spin_1.35s_cubic-bezier(.15,.82,.22,1)_backwards] effects:transition-transform effects:duration-450 effects:group-hover/disc:transform-[translate(5%,-6%)_rotate(60deg)]" />
      <b className="absolute bottom-0 left-0 flex h-[52%] w-[88%] items-end gap-[1.4cqw] rounded-[2cqw_2cqw_5cqw_5cqw] border border-white/60 bg-linear-150 from-[#7a96ffcc] to-[#283af4ed] p-[4cqw] text-[4.6cqw] tracking-[-.06em] text-white shadow-[0_.8cqw_#3035bd] backdrop-blur-sm">
        <span className={cn(lotus, "h-[8cqw] w-[10cqw] bg-white")} />
        Bliss OS{" "}
        <small className="mb-[2cqw] ml-auto text-[2.6cqw] font-semibold tracking-[.04em]">
          ISO
        </small>
      </b>
    </div>
  );
}
