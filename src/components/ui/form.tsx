export const inputStyle =
  "block w-full rounded-2xl border border-line bg-surface px-4 py-3.5 text-base font-normal text-ink shadow-xs transition placeholder:text-muted-foreground/75 hover:border-brand/40 focus:border-brand focus:ring-4 focus:ring-brand/10 focus:outline-none aria-invalid:border-error-border aria-invalid:focus:ring-red-500/10";

export function fieldAttributes(id: string, message?: string) {
  return {
    id,
    "aria-invalid": Boolean(message),
    "aria-describedby": message ? id + "-error" : undefined,
  };
}

type FieldErrorProps = Readonly<{ id: string; message?: string }>;

export function FieldError({ id, message }: FieldErrorProps) {
  return message ? (
    <span id={id + "-error"} role="alert" className="mt-2 block text-sm font-medium text-error">
      {message}
    </span>
  ) : null;
}
