"use client";

import { ErrorContent, type ErrorPageProps } from "./_components/error-content";

export default function ErrorPage({ reset }: ErrorPageProps) {
  return <ErrorContent kind="page" onRetry={reset} />;
}
