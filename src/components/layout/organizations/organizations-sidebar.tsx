"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  Calendar,
  Megaphone,
  BarChart3,
  Landmark,
  Settings,
  Sparkles,
  ScanQrCode,
  ShoppingBag,
} from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { useScrollDirection } from "@/hooks/use-scroll-direction";

interface NavItem {
  title: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}

const mainNavItems: NavItem[] = [
  { title: "Tổng quan", href: "/organizations", icon: Home },
  { title: "Sự kiện", href: "/organizations/events", icon: Calendar },
  { title: "Đơn hàng", href: "/organizations/orders", icon: ShoppingBag },
  { title: "Soát vé", href: "/organizations/check-in", icon: ScanQrCode },
  { title: "Marketing", href: "/organizations/marketing", icon: Megaphone },
  { title: "Báo cáo", href: "/organizations/reports", icon: BarChart3 },
  { title: "Tài chính", href: "/organizations/finance", icon: Landmark },
  { title: "Cập nhật", href: "/organizations/whats-new", icon: Sparkles },
  { title: "Cài đặt", href: "/organizations/settings", icon: Settings },
];

export function OrganizationsSidebar() {
  const pathname = usePathname();
  const scrollDirection = useScrollDirection();
  const isItemActive = (href: string) => {
    if (href === "/organizations") {
      return pathname === "/organizations";
    }
    return pathname.startsWith(href);
  };

  return (
    <>
      {/* 1. DESKTOP RAIL SIDEBAR (Cố định lề trái - Chỉ hiện Icon to kèm Tooltip) */}
      <TooltipProvider delay={150}>
        <aside className="fixed inset-y-0 left-0 z-40 hidden w-16 flex-col border-r border-border bg-card/60 backdrop-blur-md py-4 md:flex">
          <nav
            className="flex flex-col items-center gap-2"
            aria-label="Menu quản lý tổ chức desktop"
          >
            {mainNavItems.map((item) => {
              const active = isItemActive(item.href);
              const Icon = item.icon;

              return (
                <Tooltip key={item.href}>
                  <TooltipTrigger
                    render={
                      <Link
                        href={item.href}
                        className={buttonVariants({
                          variant: active ? "default" : "ghost",
                          size: "icon-lg",
                          className: "size-12",
                        })}
                        aria-label={item.title}
                      />
                    }
                  >
                    <Icon className="size-6" />
                  </TooltipTrigger>
                  <TooltipContent side="right">{item.title}</TooltipContent>
                </Tooltip>
              );
            })}
          </nav>
        </aside>
      </TooltipProvider>

      {/* 2. MOBILE BOTTOM BAR (Cố định đáy màn hình - Icon ở trên, Tên trang ở dưới) */}
      <nav
        className={cn(
          "fixed bottom-0 inset-x-0 z-40 flex h-16 items-center border-t border-border bg-card/95 backdrop-blur-md px-2 overflow-x-auto scrollbar-none md:hidden transition-transform duration-300",
          // scrollDirection === "down" ? "translate-y-0" : "translate-y-full",
        )}
        aria-label="Menu quản lý tổ chức mobile"
      >
        <div className="flex w-full items-center justify-between gap-1 min-w-max px-2">
          {mainNavItems.map((item) => {
            const active = isItemActive(item.href);
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex flex-col items-center justify-center shrink-0 min-w-14 py-1 px-1.5 rounded-lg transition-colors gap-1",
                  active
                    ? "text-primary font-semibold"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                <span
                  className={buttonVariants({
                    variant: active ? "default" : "ghost",
                    size: "icon",
                  })}
                >
                  <Icon className="size-5" />
                </span>
                <span className="text-[10px] leading-none tracking-tight">
                  {item.title}
                </span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}
