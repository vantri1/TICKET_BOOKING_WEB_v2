"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import {
  ArrowLeftIcon,
  BarChart3Icon,
  CheckCircle2Icon,
  CircleDotIcon,
  CircleIcon,
  ClockIcon,
  ExternalLinkIcon,
  FileTextIcon,
  LayoutDashboardIcon,
  MailCheckIcon,
  MailIcon,
  MegaphoneIcon,
  MenuIcon,
  PieChartIcon,
  QrCodeIcon,
  Settings2Icon,
  Share2Icon,
  TagIcon,
  TrendingUpIcon,
  UserCheckIcon,
  UsersIcon,
} from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { useScrollDirection } from "@/hooks/use-scroll-direction";

interface EventManageSidebarProps {
  eventTitle?: string;
  eventId?: string;
  isStep1Complete?: boolean;
}

const stepsConfig = [
  {
    href: "/organizations/events/create",
    exact: true,
    title: "Thông tin sự kiện",
    subtitle: "Thông tin cơ bản, thời gian & địa điểm",
  },
  {
    href: "/organizations/events/create/tickets",
    exact: false,
    title: "Cấu hình vé",
    subtitle: "Hạng vé, giá bán & số lượng",
  },
  {
    href: "/organizations/events/create/publish",
    exact: false,
    title: "Xuất bản sự kiện",
    subtitle: "Kiểm tra và xuất bản sự kiện",
  },
];

const managementGroups = [
  {
    id: "order-options",
    title: "Tùy chọn đặt vé",
    icon: Settings2Icon,
    items: [
      {
        id: "order-form",
        label: "Biểu mẫu thông tin",
        icon: FileTextIcon,
        path: "order-form",
      },
      {
        id: "order-confirmation",
        label: "Xác nhận đơn hàng",
        icon: MailCheckIcon,
        path: "order-confirmation",
      },
      {
        id: "waitlist",
        label: "Danh sách chờ",
        icon: ClockIcon,
        path: "waitlist",
      },
    ],
  },
  {
    id: "marketing",
    title: "Tiếp thị & Quảng bá",
    icon: MegaphoneIcon,
    items: [
      {
        id: "promo-codes",
        label: "Mã giảm giá",
        icon: TagIcon,
        path: "promo-codes",
      },
      {
        id: "email-campaigns",
        label: "Chiến dịch Email",
        icon: MailIcon,
        path: "email-campaigns",
      },
      {
        id: "tracking-pixels",
        label: "Mã theo dõi (Pixels)",
        icon: Share2Icon,
        path: "tracking-pixels",
      },
    ],
  },
  {
    id: "manage-attendees",
    title: "Quản lý người tham gia",
    icon: UsersIcon,
    items: [
      {
        id: "attendee-list",
        label: "Danh sách người tham gia",
        icon: UserCheckIcon,
        path: "attendees",
      },
      {
        id: "checkin",
        label: "Vận hành Check-in",
        icon: QrCodeIcon,
        path: "checkin",
      },
    ],
  },
  {
    id: "reporting",
    title: "Báo cáo & Thống kê",
    icon: BarChart3Icon,
    items: [
      {
        id: "sales-report",
        label: "Báo cáo doanh thu",
        icon: TrendingUpIcon,
        path: "reports/sales",
      },
      {
        id: "attendance-report",
        label: "Báo cáo điểm danh",
        icon: PieChartIcon,
        path: "reports/attendance",
      },
    ],
  },
] as const;

function EventSidebarNav({
  basePath,
  eventTitle,
  isStep1Complete,
  pathname,
  onNavigate,
}: {
  basePath: string;
  eventTitle?: string;
  isStep1Complete?: boolean;
  pathname: string;
  onNavigate?: () => void;
}) {
  return (
    <div className="flex flex-col gap-4">
      {/* 1. Header & Quay lại danh sách sự kiện */}
      <div className="space-y-2">
        <Link
          href="/organizations/events"
          onClick={onNavigate}
          className={cn(
            buttonVariants({ variant: "ghost", size: "sm" }),
            "w-full justify-start px-2 text-sm text-muted-foreground no-underline hover:no-underline",
          )}
        >
          <ArrowLeftIcon className="mr-2 size-4" /> Tất cả sự kiện
        </Link>
      </div>

      <Separator />

      <div className="space-y-2">
        <div className="px-2">
          <div className="flex items-center gap-2 text-sm font-semibold text-primary">
            <span className="truncate">
              {eventTitle || "Sự kiện chưa đặt tên"}
            </span>
            <Badge variant="outline" className="uppercase py-0 px-1.5">
              Nháp
            </Badge>
          </div>
          <Link
            href="/events/preview"
            onClick={onNavigate}
            className="mt-1.5 inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors no-underline hover:no-underline"
          >
            <span>Xem trước sự kiện</span>
            <ExternalLinkIcon className="size-3.5" />
          </Link>
        </div>
      </div>

      <Separator />

      {/* 2. Khối STEPS */}
      <div className="py-2 space-y-2">
        <span className="px-2 text-xs font-semibold tracking-wider text-muted-foreground uppercase select-none">
          Các bước thiết lập
        </span>

        <nav className="space-y-1" aria-label="Các bước tạo sự kiện">
          {stepsConfig.map((step) => {
            const isActive = step.exact
              ? pathname === step.href
              : pathname.startsWith(step.href);
            const isCompleted =
              step.href === "/organizations/events/create" &&
              isStep1Complete &&
              !isActive;

            return (
              <Link
                key={step.href}
                href={step.href}
                onClick={onNavigate}
                className={cn(
                  buttonVariants({ variant: "ghost" }),
                  "h-auto w-full justify-start items-start gap-3 rounded-xl p-2.5 text-left whitespace-normal no-underline hover:no-underline",
                  isActive
                    ? "bg-primary/10 border border-primary/20 text-primary font-semibold hover:bg-primary/15"
                    : "border border-transparent text-muted-foreground hover:bg-muted/50 hover:text-foreground",
                )}
              >
                {isCompleted ? (
                  <CheckCircle2Icon className="size-4 shrink-0 text-emerald-500 mt-0.5" />
                ) : isActive ? (
                  <CircleDotIcon className="size-4 shrink-0 text-primary mt-0.5" />
                ) : (
                  <CircleIcon className="size-4 shrink-0 text-muted-foreground/60 mt-0.5" />
                )}
                <div>
                  <div className="text-sm font-medium leading-tight">
                    {step.title}
                  </div>
                  {isActive && (
                    <div className="text-xs text-muted-foreground mt-0.5">
                      {step.subtitle}
                    </div>
                  )}
                </div>
              </Link>
            );
          })}
        </nav>
      </div>

      <Separator />

      {/* 3. Khối Menu Quản trị sự kiện */}
      <div className="space-y-1">
        <Link
          href={`${basePath}/dashboard`}
          onClick={onNavigate}
          className={cn(
            buttonVariants({ variant: "ghost" }),
            "w-full justify-start gap-2.5 h-8 px-2.5 text-sm font-medium no-underline hover:no-underline",
            pathname === `${basePath}/dashboard`
              ? "bg-primary/10 text-primary font-semibold hover:bg-primary/15"
              : "text-muted-foreground hover:bg-muted/50 hover:text-foreground",
          )}
        >
          <LayoutDashboardIcon className="size-4 shrink-0" />
          <span>Tổng quan sự kiện</span>
        </Link>

        <Accordion multiple className="space-y-0.5">
          {managementGroups.map((group) => {
            const GroupIcon = group.icon;
            return (
              <AccordionItem
                key={group.id}
                value={group.id}
                className="border-none"
              >
                <AccordionTrigger className="py-2 px-2.5 text-sm font-medium text-muted-foreground hover:bg-muted/50 hover:text-foreground no-underline hover:no-underline rounded-lg">
                  <div className="flex items-center gap-2.5">
                    <GroupIcon className="size-4 shrink-0" />
                    <span>{group.title}</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pt-0.5 pb-1 pl-4 space-y-0.5 [&_a]:no-underline">
                  {group.items.map((subItem) => {
                    const SubIcon = subItem.icon;
                    const subHref = `${basePath}/${subItem.path}`;
                    const isSubActive = pathname === subHref;

                    return (
                      <Link
                        key={subItem.id}
                        href={subHref}
                        onClick={onNavigate}
                        className={cn(
                          buttonVariants({ variant: "ghost" }),
                          "w-full justify-start gap-2.5 h-8 px-2.5 font-normal no-underline hover:no-underline",
                          isSubActive
                            ? "bg-primary/10 text-primary font-medium hover:bg-primary/15"
                            : "text-muted-foreground hover:bg-muted/50 hover:text-foreground",
                        )}
                      >
                        <SubIcon className="size-4 shrink-0" />
                        <span>{subItem.label}</span>
                      </Link>
                    );
                  })}
                </AccordionContent>
              </AccordionItem>
            );
          })}
        </Accordion>
      </div>
    </div>
  );
}

export function EventManageSidebar({
  eventTitle,
  eventId,
  isStep1Complete,
}: EventManageSidebarProps) {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const pathname = usePathname();
  const scrollDirection = useScrollDirection();
  const basePath = eventId
    ? `/organizations/events/${eventId}`
    : "/organizations/events/manage";

  return (
    <>
      {/* A. Mobile Top Bar (Chỉ hiển thị trên thiết bị < md) */}
      <div className="flex md:hidden border-b border-border/70 bg-card/70 backdrop-blur-md px-1.5 py-2.5 sticky top-0 z-20">
        <Sheet open={isMobileOpen} onOpenChange={setIsMobileOpen}>
          <SheetTrigger className={cn(buttonVariants({ variant: "ghost" }))}>
            <MenuIcon className="size-4" />
            <span>Menu sự kiện</span>
          </SheetTrigger>
          <SheetContent
            side="left"
            className="w-80 max-w-[85vw] p-4 overflow-y-auto no-scrollbar bg-card"
          >
            <SheetTitle className="sr-only">Menu quản lý sự kiện</SheetTitle>
            <EventSidebarNav
              basePath={basePath}
              eventTitle={eventTitle}
              isStep1Complete={isStep1Complete}
              pathname={pathname}
              onNavigate={() => setIsMobileOpen(false)}
            />
          </SheetContent>
        </Sheet>
      </div>

      {/* B. Desktop Sidebar Cố định & Trượt riêng (Hiển thị từ md trở lên) */}
      <aside
        className={cn(
          "hidden w-72 shrink-0 flex-col border-r border-border/70 bg-card/40 p-4 md:flex self-start sticky transition-[top,height] duration-300 overflow-y-auto no-scrollbar",
          scrollDirection === "down"
            ? "top-0 h-screen"
            : "top-16 h-[calc(100vh-4rem)]",
        )}
        aria-label="Điều hướng quản lý sự kiện"
      >
        <EventSidebarNav
          basePath={basePath}
          eventTitle={eventTitle}
          isStep1Complete={isStep1Complete}
          pathname={pathname}
        />
      </aside>
    </>
  );
}
