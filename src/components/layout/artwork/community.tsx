import { CodeIcon } from "@phosphor-icons/react/dist/ssr/Code";
import { HeartIcon } from "@phosphor-icons/react/dist/ssr/Heart";

export function CommunityArtwork() {
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto mt-5 aspect-[5/3] w-full max-w-96 select-none max-sm:max-w-72"
    >
      <div className="bg-glow/60 absolute inset-[12%] rounded-full blur-2xl" />
      <div className="absolute inset-x-[15%] inset-y-[10%] -rotate-6 overflow-hidden rounded-2xl border border-brand/20 bg-surface shadow-xl shadow-brand/15">
        <div className="flex h-[18%] items-center gap-1.5 border-b border-line px-[7%]">
          <span className="size-2 rounded-full bg-brand" />
          <span className="size-2 rounded-full bg-brand/50" />
          <span className="size-2 rounded-full bg-brand/20" />
        </div>
        <div className="grid h-[82%] place-items-center bg-linear-to-br from-surface to-soft">
          <div className="brand-mark aspect-square w-[39%] bg-brand" />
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
