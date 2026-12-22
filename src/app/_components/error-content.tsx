import { PageShell } from "@/components/layout/page-shell";
import { ActionLink } from "@/components/ui/action-link";
import { Button } from "@/components/ui/button";

import { routes } from "@/config/routes";

export type ErrorPageProps = Readonly<{ error: Error & { digest?: string }; reset: () => void }>;
type ErrorContentProps = Readonly<{ heading: string; description?: string; onRetry?: () => void }>;

export function ErrorContent({ heading, description, onRetry }: ErrorContentProps) {
  return (
    <PageShell
      as="section"
      className="flex min-h-[60svh] flex-col items-center justify-center gap-5 py-20 text-center"
    >
      {!onRetry && <p className="font-mono text-sm font-bold text-brand">404</p>}
      <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">{heading}</h1>
      {description && <p className="max-w-prose text-muted-foreground">{description}</p>}
      <div className="mt-3 flex flex-wrap justify-center gap-3">
        {onRetry && (
          <Button type="button" onClick={onRetry}>
            Try again
          </Button>
        )}
        <ActionLink variant="primary" href={routes.home}>
          Back to Bliss OS
        </ActionLink>
      </div>
    </PageShell>
  );
}
