import type { Metadata } from "next";

import { ErrorContent } from "./_components/error-content";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
  alternates: { canonical: null },
};

export default function NotFound() {
  return <ErrorContent heading="Page not found" />;
}
