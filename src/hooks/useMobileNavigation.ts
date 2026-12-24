import { useEffect, useState } from "react";

import { usePathname } from "next/navigation";

export function useMobileNavigation() {
  const path = usePathname().replace(/\/$/, "") || "/";
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const wide = matchMedia("(min-width: 850px)");
    const close = () => setOpen(false);
    wide.addEventListener("change", close);
    window.addEventListener("popstate", close);
    return () => {
      wide.removeEventListener("change", close);
      window.removeEventListener("popstate", close);
    };
  }, [open]);
  return { path, open, setOpen };
}
