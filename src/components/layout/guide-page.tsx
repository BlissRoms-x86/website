import type { ReactNode } from "react";

import { PageIntro, type PageIntroProps } from "@/components/layout/page-intro";

type GuidePageProps = PageIntroProps & Readonly<{ children: ReactNode }>;

export function GuidePage({ children, ...intro }: GuidePageProps) {
  return (
    <article className="guide">
      <PageIntro {...intro} />
      {children}
    </article>
  );
}
