import { CodeIcon } from "@phosphor-icons/react/dist/ssr/Code";
import { HeartIcon } from "@phosphor-icons/react/dist/ssr/Heart";

export function CommunityArtwork() {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto mt-5 aspect-[5/3] w-full max-w-96 select-none max-sm:max-w-72"
    >
      <div className="bg-glow/60 absolute inset-[12%] rounded-full blur-2xl" />
      <div className="absolute inset-x-[8%] top-[12%] h-[76%] -rotate-6 drop-shadow-xl">
        <div className="absolute inset-x-[9%] top-0 h-[93%] rounded-t-[5%_8%] border border-slate-400 bg-slate-950 p-[2.4%]">
          <div className="relative grid size-full place-items-center overflow-hidden rounded-t-[3%_5%] bg-linear-to-br from-surface to-soft">
            <div className="brand-mark aspect-[291/218] w-[39%] bg-brand" />
            <div className="absolute inset-0 bg-linear-to-br from-white/15 via-transparent to-transparent" />
          </div>
          <div className="absolute top-[2.3%] left-1/2 aspect-square w-[1.4%] -translate-1/2 rounded-full bg-slate-600" />
        </div>
        <div className="absolute inset-x-0 bottom-0 h-[8%] rounded-t-sm rounded-b-[8%_90%] border-t border-white bg-linear-to-b from-slate-200 via-slate-300 to-slate-500">
          <div className="mx-auto h-1/2 w-[17%] rounded-b-full bg-slate-400" />
        </div>
      </div>
      <div className="absolute top-[4%] right-[4%] grid aspect-square w-[21%] rotate-12 place-items-center rounded-[28%] border border-white/40 bg-brand text-page shadow-lg shadow-brand/20">
        <HeartIcon weight="fill" className="size-3/5" />
      </div>
      <div className="absolute bottom-[6%] left-[5%] grid aspect-square w-[21%] rotate-6 place-items-center rounded-[28%] border border-brand/15 bg-surface text-brand shadow-lg shadow-brand/15">
        <CodeIcon weight="bold" className="size-3/5" />
      </div>
    </div>
  );
}
