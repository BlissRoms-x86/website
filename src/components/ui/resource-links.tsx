import { Destination } from "@/components/ui/destination";

type ResourceLink = Readonly<{ label: string; href: string }>;
export type Resources = readonly ResourceLink[];

type ResourceLinksProps = Readonly<{ items: Resources }>;

export function ResourceLinks({ items }: ResourceLinksProps) {
  return (
    <div className="references mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 max-sm:gap-x-4 max-sm:gap-y-0 max-sm:[&_a]:min-h-11 max-sm:[&_a]:text-sm">
      {items.map(({ label, href }) => (
        <Destination key={href} label={label} href={href} />
      ))}
    </div>
  );
}
