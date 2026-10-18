"use client";

import Link from "next/link";
import { User, Ticket, Settings, LogOut } from "lucide-react";
import { useAuthUser } from "@/hooks/use-auth-user";
import { buttonVariants } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

export function UserNav() {
  const { user, isLoading, logout } = useAuthUser();

  if (isLoading) {
    return (
      <div className="hidden md:block size-8 rounded-full bg-muted/40 animate-pulse" />
    );
  }

  if (!user) {
    return (
      <Link
        href="/login"
        className={cn(
          buttonVariants({ variant: "ghost" }),
          "hidden md:inline-flex",
        )}
      >
        Đăng nhập
      </Link>
    );
  }

  // Avatar hoạt hình DiceBear: Đổi seed (theo email) là tự đổi khuôn mặt hoạt hình khác
  const cartoonAvatar =
    user.avatar ||
    `https://api.dicebear.com/10.x/miniavs/svg?seed=${encodeURIComponent(user.email)}&backgroundColor=ffe3ea,e3edff,e2f5e9,fdf1d4,efe6ff`;

  const initials = user.name
    ? user.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()
    : "TL";

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring cursor-pointer">
        <Avatar size="default" className="size-9 border border-border">
          <AvatarImage src={cartoonAvatar} alt={user.name} />
          <AvatarFallback className="text-xs font-bold bg-secondary text-primary">
            {initials}
          </AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="center" sideOffset={8} className="w-56">
        {/* Khối thông tin: Dùng div thuần để triệt tiêu lỗi Base UI MenuGroupContext */}
        <div className="flex flex-col space-y-1 p-2">
          <p className="text-sm font-semibold leading-none text-foreground">
            {user.name}
          </p>
          <p className="text-xs leading-none text-muted-foreground truncate">
            {user.email}
          </p>
        </div>

        <DropdownMenuSeparator />

        <DropdownMenuGroup>
          <DropdownMenuItem render={<Link href="/my-tickets" />}>
            <Ticket className="size-4 mr-2" />
            <span>Vé của tôi</span>
          </DropdownMenuItem>
          <DropdownMenuItem render={<Link href="/profile" />}>
            <User className="size-4 mr-2" />
            <span>Hồ sơ cá nhân</span>
          </DropdownMenuItem>
          <DropdownMenuItem render={<Link href="/settings" />}>
            <Settings className="size-4 mr-2" />
            <span>Cài đặt</span>
          </DropdownMenuItem>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        <DropdownMenuItem
          variant="destructive"
          onClick={logout}
          className="cursor-pointer"
        >
          <LogOut className="size-4 mr-2" />
          <span>Đăng xuất</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
