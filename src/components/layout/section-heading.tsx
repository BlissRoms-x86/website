import type { ComponentProps, ReactNode } from "react";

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
      {description && <p className={descriptionClassName}>{description}</p>}
    </>
  );
}
