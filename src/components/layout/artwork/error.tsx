import { WarningIcon } from "@phosphor-icons/react/dist/ssr/Warning";

export function MissingPageArtwork() {
  return (
    <div className="relative aspect-[1.4] w-full" aria-hidden="true">
      <div className="absolute inset-x-[15%] top-[25%] bottom-[14%] -rotate-8 rounded-[5cqw] bg-linear-145 from-[#5e93ff] to-[#2024a6] shadow-[0_5cqw_7cqw_-2cqw_#29289a66]">
        <div className="absolute top-[-11%] left-0 h-1/3 w-[44%] rounded-t-[4cqw] bg-[#5e93ff]" />
        <div className="absolute inset-x-[9%] top-[-18%] h-[95%] rotate-12 rounded-[3cqw] bg-linear-150 from-white to-[#d4deff] shadow-[0_1cqw_2cqw_#14257c55]">
          <div className="brand-mark absolute top-[11%] left-[9%] aspect-4/3 w-[22%] bg-bliss-blue" />
          <div className="absolute top-[15%] left-[38%] h-[5%] w-[45%] rounded-full bg-[#a6c1ee] after:absolute after:top-[210%] after:h-full after:w-2/3 after:rounded-full after:bg-[#cfddf6]" />
        </div>
        <div className="absolute inset-x-0 bottom-0 flex h-[73%] origin-bottom -skew-x-8 items-end rounded-[4cqw] border border-white/50 bg-linear-150 from-[#75d8ff] via-[#3784ff] to-[#3441e8] p-[5cqw] font-mono text-[8cqw] leading-none font-medium tracking-tight text-white shadow-[inset_0_.6cqw_1cqw_#ffffff42,0_1cqw_#263cc3]">
          404
        </div>
      </div>
      <div className="absolute top-[36%] left-[51%] aspect-square w-[31%] -rotate-12 drop-shadow-[0_2cqw_2cqw_#10165c55]">
        <div className="absolute top-[80%] left-[66%] h-[65%] w-[28%] origin-top -rotate-45 rounded-full bg-linear-to-r from-[#101d64] via-[#546bbc] to-[#182457]" />
        <div className="absolute inset-0 grid place-items-center rounded-full bg-linear-135 from-white via-[#c6e7ff] to-[#7795e1] p-[2cqw] shadow-[0_.8cqw_#3d54a8]">
          <div className="grid size-full place-items-center rounded-full bg-linear-145 from-[#f6ffff] to-[#81ddff] text-[16cqw] leading-none font-bold text-bliss-blue shadow-[inset_0_1cqw_2cqw_#1662b552]">
            ?
          </div>
        </div>
      </div>
    </div>
  );
}

export function LoadErrorArtwork() {
  return (
    <div className="relative aspect-[1.4] w-full" aria-hidden="true">
      <div className="absolute inset-x-[16%] top-[20%] bottom-[15%] rotate-9 rounded-[5cqw] bg-linear-145 from-[#91cfff] to-[#454bdf] shadow-[0_4cqw_6cqw_#172c9438]" />
      <div className="absolute inset-x-[14%] top-[15%] bottom-[18%] -rotate-6 overflow-hidden rounded-[5cqw] border border-white/60 bg-linear-145 from-white to-[#dce6ff] shadow-[0_1cqw_#9cafe9,0_4cqw_6cqw_#13277833]">
        <div className="flex h-[21%] items-center gap-[1.5cqw] bg-linear-to-r from-[#547dff] to-[#3441dc] px-[4cqw] *:size-[2cqw] *:rounded-full *:bg-white/90">
          <span />
          <span />
          <span />
        </div>
        <div className="brand-mark absolute top-[38%] left-[12%] aspect-4/3 w-[28%] bg-bliss-blue" />
        <div className="absolute top-[44%] left-[48%] grid w-[40%] gap-[2cqw] *:h-[2cqw] *:rounded-full *:bg-[#b8cbed]">
          <span />
          <span className="w-3/4" />
          <span className="w-1/2" />
        </div>
      </div>
      <div className="absolute right-[9%] bottom-[8%] grid aspect-square w-[30%] rotate-9 place-items-center rounded-[32%] bg-linear-145 from-[#fff6bf] via-[#ffd15d] to-[#ffa736] text-[#593312] shadow-[inset_0_.5cqw_1cqw_#ffffff88,0_1cqw_#db781c,0_3cqw_4cqw_#51301b44]">
        <WarningIcon weight="bold" className="size-[60%]" />
      </div>
    </div>
  );
}
