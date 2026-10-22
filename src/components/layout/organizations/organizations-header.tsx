"use client";

import Link from "next/link";
import { Bell, Plus, Sparkles } from "lucide-react";

import { Button, buttonVariants } from "@/components/ui/button";
import { Logo } from "@/components/shared/logo";
import { cn } from "@/lib/utils";
import { UserNav } from "../user-nav";
import { useScrollDirection } from "@/hooks/use-scroll-direction";

export function OrganizationsHeader() {
  const scrollDirection = useScrollDirection();
  return (
    <header
      className={cn(
        "sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-border bg-card/60 backdrop-blur-md px-4 sm:px-6 transition-transform duration-300",
        scrollDirection === "down" ? "-translate-y-full" : "translate-y-0",
      )}
    >
      <div className="flex items-center gap-2">
        <Logo href="/organizations" />
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        <Link
          href="/organizations/whats-new"
          className={cn(
            buttonVariants({ variant: "ghost" }),
            "hidden sm:inline-flex",
          )}
        >
          <Sparkles />
          <span>Updates</span>
        </Link>

        <Link href="/organizations/events" className={buttonVariants()}>
          <Plus />
          <span>Tạo sự kiện</span>
        </Link>

        <Button variant="ghost" size="icon" aria-label="Thông báo">
          <Bell />
        </Button>

        <UserNav />
      </div>
    </header>
  );
}
