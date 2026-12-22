import { ActionLink } from "@/components/ui/action-link";

import { routes } from "@/config/routes";

export function BrandLink() {
  return (
    <ActionLink
      className="inline-flex items-center gap-2 text-xl font-[720] tracking-[-.06em] whitespace-nowrap sm:text-2xl"
      href={routes.home}
    >
      <span
        role="img"
        aria-label="Bliss OS lotus"
        className="brand-mark h-10 w-9 bg-brand max-sm:h-8 max-sm:w-9 sm:w-11"
      />
      Bliss OS
    </ActionLink>
  );
}
