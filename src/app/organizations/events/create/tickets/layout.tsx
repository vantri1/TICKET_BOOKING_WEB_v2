"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

const ticketSubTabs = [
  {
    href: "/organizations/events/create/tickets",
    label: "Hạng vé",
    exact: true,
  },
  {
    href: "/organizations/events/create/tickets/add-ons",
    label: "Tiện ích bổ sung",
    exact: false,
  },
  {
    href: "/organizations/events/create/tickets/promo-codes",
    label: "Khuyến mãi",
    exact: false,
  },
  {
    href: "/organizations/events/create/tickets/settings",
    label: "Cài đặt vé",
    exact: false,
  },
];

export default function TicketsSubLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="space-y-6">
      {/* 1. Sub-Header phân hệ vé */}
      <div className="space-y-1">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
          Cấu hình vé
        </h1>
        <p className="text-xs sm:text-sm text-muted-foreground">
          Thiết lập các hạng vé, số lượng phát hành và chính sách mở bán.
        </p>
      </div>

      {/* 2. Sub-navigation Tabs (Phẳng, không shadow, line indicator) */}
      <div className="space-y-0">
        <nav
          className="flex items-center gap-1 overflow-x-auto no-scrollbar"
          aria-label="Phân hệ vé"
        >
          {ticketSubTabs.map((tab) => {
            const isActive = tab.exact
              ? pathname === tab.href
              : pathname.startsWith(tab.href);

            return (
              <Link
                key={tab.href}
                href={tab.href}
                className={cn(
                  "px-3.5 py-2 text-xs sm:text-sm font-medium border-b-2 transition-colors whitespace-nowrap no-underline",
                  isActive
                    ? "border-primary text-primary font-semibold"
                    : "border-transparent text-muted-foreground hover:text-foreground hover:border-border",
                )}
              >
                {tab.label}
              </Link>
            );
          })}
        </nav>
        <Separator />
      </div>

      {/* 3. Nội dung từng tab con */}
      <div>{children}</div>
    </div>
  );
}
