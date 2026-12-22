"use client";

import { CheckCircleIcon } from "@phosphor-icons/react/dist/csr/CheckCircle";
import { InfoIcon } from "@phosphor-icons/react/dist/csr/Info";
import { WarningCircleIcon } from "@phosphor-icons/react/dist/csr/WarningCircle";
import { XIcon } from "@phosphor-icons/react/dist/csr/X";
import { useTheme } from "next-themes";
import { Toaster as Sonner } from "sonner";

export function Toaster() {
  const { resolvedTheme } = useTheme();
  const theme = resolvedTheme === "light" || resolvedTheme === "dark" ? resolvedTheme : "system";

  return (
    <Sonner
      theme={theme}
      position="bottom-right"
      duration={3000}
      closeButton
      visibleToasts={3}
      gap={8}
      className="font-sans!"
      mobileOffset={{ left: 16, right: 16, bottom: "max(1rem, env(safe-area-inset-bottom))" }}
      icons={{
        success: <CheckCircleIcon size={20} className="text-success" aria-hidden="true" />,
        error: <WarningCircleIcon size={20} className="text-error" aria-hidden="true" />,
        info: <InfoIcon size={20} className="text-muted-foreground" aria-hidden="true" />,
        close: <XIcon size={16} aria-hidden="true" />,
      }}
      toastOptions={{
        closeButtonAriaLabel: "Dismiss notification",
        style: {
          background: "var(--panel)",
          color: "var(--ink)",
          borderColor: "var(--line)",
          borderRadius: "0.75rem",
          padding: "0.875rem 3rem 0.875rem 0.875rem",
        },
        classNames: {
          title: "text-sm! font-medium!",
          description: "text-xs! text-muted-foreground!",
          icon: "size-5! shrink-0!",
          closeButton:
            "top-1/2! right-2! left-auto! size-8! -translate-y-1/2! transform-none! rounded-md! border-0! bg-transparent! text-muted-foreground! shadow-none! hover:bg-soft! hover:text-ink!",
        },
      }}
    />
  );
}
