"use client";
import { useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";

/** Speichert die zuletzt besuchte Seite, damit nach erneutem Login dort weitergelernt werden kann. */
export function LastPathTracker() {
  const pathname = usePathname();
  const params = useSearchParams();
  useEffect(() => {
    const qs = params.toString();
    const path = `${pathname}${qs ? `?${qs}` : ""}`;
    const t = setTimeout(() => {
      fetch("/api/user/last-path", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ path }), keepalive: true }).catch(() => {});
    }, 800);
    return () => clearTimeout(t);
  }, [pathname, params]);
  return null;
}
