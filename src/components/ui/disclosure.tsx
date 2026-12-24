import type { ReactNode } from "react";

type DisclosureProps = Readonly<{
  id?: string;
  summary: string;
  children: ReactNode;
}>;

export function Disclosure({ id, summary, children }: DisclosureProps) {
  return (
    <details id={id} className="group/disclosure border-b border-line py-5 [&_p]:mt-4">
      <summary className="flex items-center justify-between gap-5 text-[clamp(18px,1.6vw,23px)] group-open/disclosure:text-brand after:text-2xl after:text-brand after:content-['+'] group-open/disclosure:after:content-['−'] hover:text-brand">
        {summary}
      </summary>
      {children}
    </details>
  );
}
