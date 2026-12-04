"use client";
import { useEffect, useRef, useState } from "react";
import { signOut, useSession } from "next-auth/react";
import { LogOut, User } from "lucide-react";
import { Button } from "@/components/ui/button";

export function UserMenu() {
  const { data } = useSession();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);
  const name = data?.user?.name || data?.user?.email || "Konto";
  return (
    <div className="relative" ref={ref}>
      <Button variant="ghost" size="icon" aria-label="Benutzermenü" onClick={() => setOpen((o) => !o)}>
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/15 text-sm font-semibold text-primary">
          {name.slice(0, 1).toUpperCase()}
        </span>
      </Button>
      {open && (
        <div className="absolute right-0 z-50 mt-2 w-60 rounded-lg border bg-popover p-2 shadow-lg">
          <div className="flex items-center gap-2 px-2 py-2 text-sm">
            <User className="h-4 w-4 text-muted-foreground" />
            <div className="min-w-0">
              <p className="truncate font-medium">{data?.user?.name ?? "Studierende/r"}</p>
              <p className="truncate text-xs text-muted-foreground">{data?.user?.email}</p>
            </div>
          </div>
          <button
            className="flex w-full items-center gap-2 rounded-md px-2 py-2 text-sm hover:bg-accent"
            onClick={() => signOut({ callbackUrl: "/login" })}
          >
            <LogOut className="h-4 w-4" />
            Abmelden
          </button>
        </div>
      )}
    </div>
  );
}
