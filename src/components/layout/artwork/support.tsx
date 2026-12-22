import { HandHeartIcon } from "@phosphor-icons/react/dist/ssr/HandHeart";

import { cn } from "@/lib/utils";

import { introMotion } from "./styles";

export function SupportArtwork() {
  return (
    <div
      className="w-[69%] transform-[perspective(900px)_rotateY(-17deg)_rotateZ(6deg)] drop-shadow-[0_5cqw_4cqw_#22237542] effects:transition-transform effects:duration-450 effects:hover:transform-[rotate(2deg)]"
      role="img"
      aria-label="Bliss OS build servers"
    >
      {[0, 1, 2].map((n) => (
        <div
          key={n}
          className={cn(
            "mt-[3.5cqw] flex h-[14cqw] items-center gap-[1.35cqw] rounded-[3.8cqw] bg-linear-to-b p-[4cqw] [&_i]:size-[1.65cqw] [&_i]:rounded-full [&_i]:shadow-[inset_0_.35cqw_#27346345]",
            introMotion,
            n === 0
              ? "from-[#7085ff] to-[#304bfa] shadow-[0_1.6cqw_#1c31b9,0_2cqw_#182295,inset_0_.45cqw_#a2b3ff]"
              : "from-white via-[#e4e6f4] via-90% to-[#ccd1eb] shadow-[0_1.6cqw_#989fc1,0_2cqw_#878bb5,inset_0_.45cqw_white]",
          )}
        >
          <b className="mr-auto h-[5cqw] w-[42%] rounded-[.7cqw] bg-[repeating-linear-gradient(90deg,#161e4d_0_1cqw,transparent_1cqw_2cqw)]" />
          <i
            className={cn(
              "bg-[#20c99c] effects:animate-[blink_2.5s_steps(2)_infinite]",
              n === 1 && "effects:[animation-delay:-1s]",
            )}
          />
          <i className="bg-[#ffbf69]" />
          <i className="bg-[#606fc0]" />
          <span className="ml-[3cqw] size-[6cqw] rounded-full border-[1cqw] border-[#c9cdef] bg-[#25316b]" />
        </div>
      ))}
      <strong className="absolute top-[-12%] right-[-15%] grid size-[21cqw] place-items-center rounded-full bg-linear-to-b from-[#ff98c1] to-[#f6538a] text-[12cqw] text-white shadow-[inset_0_.5cqw_#ffffff80,0_1cqw_#bd3267,0_2cqw_3cqw_#411d6c40]">
        <HandHeartIcon weight="fill" />
      </strong>
    </div>
  );
}
