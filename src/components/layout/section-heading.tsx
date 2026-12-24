import type { ComponentProps, ReactNode } from "react";

import { SectionDescription } from "@/components/layout/section-description";

type SectionHeadingProps = Readonly<
  ComponentProps<"h2"> & {
    emphasis?: ReactNode;
    description?: ReactNode;
    descriptionClassName?: string;
  }
>;

export function SectionHeading({
  children,
  emphasis,
  description,
  descriptionClassName,
  ...props
}: SectionHeadingProps) {
  return (
    <>
      <h2 {...props}>
        {children}
        {emphasis && (
          <>
            {" "}
            <em>{emphasis}</em>
          </>
        )}
      </h2>
      {description && (
        <SectionDescription as="p" className={descriptionClassName}>
          {description}
        </SectionDescription>
      )}
    </>
  );
}
