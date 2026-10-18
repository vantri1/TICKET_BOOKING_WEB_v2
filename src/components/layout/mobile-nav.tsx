"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";
import { mainNavItems } from "@/data/navigation";
import { Logo } from "@/components/shared/logo";
import { useAuthUser } from "@/hooks/use-auth-user";
import { Button } from "../ui/button";
import { cn } from "cn";

export function MobileNav() {
  const { user, logout } = useAuthUser();
  const [open, setOpen] = useState(false);
  const pathname = usePathname(); // Lấy URL hiện tại để bôi đậm Menu tương ứng

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger>
        <Menu className="h-5 w-5" />
        <span className="sr-only">Mở menu</span>
      </SheetTrigger>

      {/* Menu trượt từ Trái sang */}
      <SheetContent
        side="left"
        className="flex w-75 flex-col p-6 sm:w-40 duration-500"
      >
        <SheetTitle className="sr-only">Menu chính</SheetTitle>

        {/* Khu vực Logo */}
        <div onClick={() => setOpen(false)}>
          <Logo />
        </div>

        {/* Danh sách Menu chính */}
        <nav className="flex flex-col gap-2">
          {mainNavItems.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={`flex items-center rounded-lg px-4 py-3 text-sm transition-colors ${
                  isActive
                    ? "bg-secondary font-bold text-primary" // Đang ở trang này
                    : "font-medium text-muted-foreground hover:bg-secondary hover:text-primary" // Trang khác
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Đường phân cách mảnh */}
        <Separator className="my-4" />

        {/* Khu vực Đăng nhập / Đăng ký (Làm thành dạng Link giống bản cũ cho đồng bộ đẹp mắt) */}
        <nav className="flex flex-col gap-2">
          {!user ? (
            <>
              <Link
                href="/login"
                onClick={() => setOpen(false)}
                className="flex items-center rounded-lg px-4 py-3 text-sm font-medium text-muted-foreground hover:bg-secondary hover:text-primary transition-colors"
              >
                Đăng nhập
              </Link>
              <Link
                href="/register"
                onClick={() => setOpen(false)}
                className="flex items-center rounded-lg px-4 py-3 text-sm font-medium text-muted-foreground hover:bg-secondary hover:text-primary transition-colors"
              >
                Đăng ký tài khoản
              </Link>
            </>
          ) : (
            <Button
              variant={"ghost"}
              className={cn(
                "w-full justify-start h-auto px-4 py-3 rounded-lg text-destructive",
              )}
              onClick={() => {
                setOpen(false);
                logout();
              }}
            >
              Đăng xuất
            </Button>
          )}
        </nav>
      </SheetContent>
    </Sheet>
  );
}
