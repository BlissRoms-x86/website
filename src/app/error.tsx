"use client";

import { ErrorContent, type ErrorPageProps } from "./_components/error-content";

export default function ErrorPage({ reset }: ErrorPageProps) {
  return (
    <ErrorContent
      heading="Something went wrong."
      description="This page couldn't load. Try again or return home."
      onRetry={reset}
    />
  );
}
