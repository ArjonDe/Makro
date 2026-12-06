"use client";
import { useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { useUser } from "@/store/user-store";

/** Merkt sich die zuletzt besuchte Seite („Weiterlernen, wo du aufgehört hast“). */
export function LastPathTracker() {
  const pathname = usePathname();
  const params = useSearchParams();
  const setLastPath = useUser((s) => s.setLastPath);
  useEffect(() => {
    if (pathname === "/") return;
    const qs = params.toString();
    setLastPath(`${pathname}${qs ? `?${qs}` : ""}`);
  }, [pathname, params, setLastPath]);
  return null;
}
