"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { brand, isActive, navGroups } from "./nav";
import { ExamCountdown } from "./exam-countdown";

export function SidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  const BrandIcon = brand.icon;
  return (
    <div className="flex h-full flex-col">
      <Link href="/" onClick={onNavigate} className="mb-4 flex items-center gap-2 px-2 py-1 text-lg font-bold">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <BrandIcon className="h-5 w-5" />
        </span>
        {brand.name}
      </Link>
      <nav className="flex-1 space-y-5 overflow-y-auto pr-1">
        {navGroups.map((g) => (
          <div key={g.label}>
            <p className="mb-1 px-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">{g.label}</p>
            <ul className="space-y-0.5">
              {g.items.map((item) => {
                const active = isActive(pathname, item.href);
                const Icon = item.icon;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={onNavigate}
                      className={cn(
                        "flex items-center gap-3 rounded-md px-2 py-2 text-sm transition-colors",
                        active ? "bg-primary/10 font-medium text-primary" : "text-muted-foreground hover:bg-accent hover:text-foreground",
                      )}
                    >
                      <Icon className="h-4 w-4" />
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>
      <ExamCountdown />
    </div>
  );
}

export function Sidebar() {
  return (
    <aside className="sticky top-0 hidden h-screen w-64 shrink-0 border-r bg-card/50 p-4 lg:block print:hidden">
      <SidebarNav />
    </aside>
  );
}
