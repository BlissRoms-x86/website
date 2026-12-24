import type { ReactNode } from "react";

export const heroActions =
  "max-compact:[&_.btn]:text-[13px] max-sm:[&_.btn]:gap-1.5 max-sm:[&_.btn]:px-3.5 max-compact:[&_.textlink]:text-[13px] max-sm:[&_.textlink]:min-h-11 max-sm:[&_.textlink]:gap-1 max-sm:[&_.textlink]:text-sm";

type HeroLabelProps = Readonly<{ children: ReactNode }>;

export function HeroLabel({ children }: HeroLabelProps) {
  return (
    <span className="inline-flex items-center gap-2 text-sm font-semibold text-brand [&>svg]:size-4.5">
      {children}
    </span>
  );
}
