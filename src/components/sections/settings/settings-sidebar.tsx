"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Settings } from "lucide-react";
import { settingsNavItems } from "@/data/user-profile";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

export function SettingsSidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* 1. GIAO DIỆN TRÊN MOBILE: Thanh Sub-header gọn gàng, có nút mở Sheet */}
      <div className="flex items-center justify-between border-b border-border/60 pb-3 md:hidden">
        <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Cài đặt tài khoản
        </span>

        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-2.5 py-1.5 text-xs font-medium text-foreground hover:bg-muted">
            <Settings className="size-3.5" />
            <span>Mục cài đặt</span>
          </SheetTrigger>

          <SheetContent side="left" className="w-72 p-6">
            <SheetTitle className="text-base font-semibold">
              Cài đặt tài khoản
            </SheetTitle>
            <nav className="mt-4 flex flex-col space-y-1">
              {settingsNavItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                      isActive
                        ? "bg-secondary text-foreground font-semibold"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground",
                    )}
                  >
                    <Icon className="size-4 shrink-0" />
                    <span>{item.title}</span>
                  </Link>
                );
              })}
            </nav>
          </SheetContent>
        </Sheet>
      </div>

      {/* 2. GIAO DIỆN TRÊN PC: Menu phẳng chuẩn Vercel */}
      <aside className="hidden md:block w-56 shrink-0">
        <nav className="flex flex-col space-y-1" aria-label="Cài đặt">
          {settingsNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-secondary text-foreground font-semibold"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                <Icon className="size-4 shrink-0" />
                <span>{item.title}</span>
              </Link>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
