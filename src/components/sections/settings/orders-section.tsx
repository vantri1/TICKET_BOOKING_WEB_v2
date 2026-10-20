"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Search,
  Filter,
  CalendarDays,
  MapPin,
  Ticket,
  ReceiptText,
  QrCode,
  Sparkles,
  Receipt,
  Wallet,
  Clock,
} from "lucide-react";
import { mockOrders, type OrderStatus } from "@/data/user-profile";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "cn";

function renderOrderStatus(status: OrderStatus) {
  switch (status) {
    case "completed":
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/40 px-2.5 py-0.5 text-xs font-medium text-foreground">
          <span className="size-1.5 rounded-full bg-foreground/80" />
          Hoàn tất
        </span>
      );
    case "processing":
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/40 px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
          <span className="size-1.5 rounded-full bg-muted-foreground/60 animate-pulse" />
          Đang xử lý
        </span>
      );
    case "refunded":
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/40 px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
          Đã hoàn tiền
        </span>
      );
    case "cancelled":
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/40 px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
          Đã hủy
        </span>
      );
  }
}

export function OrdersSection() {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const completedCount = useMemo(
    () => mockOrders.filter((o) => o.status === "completed").length,
    [],
  );
  const processingCount = useMemo(
    () => mockOrders.filter((o) => o.status === "processing").length,
    [],
  );
  const refundedCount = useMemo(
    () => mockOrders.filter((o) => o.status === "refunded").length,
    [],
  );

  const filteredOrders = useMemo(() => {
    return mockOrders.filter((order) => {
      const matchStatus =
        statusFilter === "all" || order.status === statusFilter;
      const query = searchQuery.trim().toLowerCase();
      if (!query) return matchStatus;

      const matchText =
        order.orderNumber.toLowerCase().includes(query) ||
        order.eventTitle.toLowerCase().includes(query) ||
        order.items.some((item) => item.tierName.toLowerCase().includes(query));

      return matchStatus && matchText;
    });
  }, [searchQuery, statusFilter]);

  return (
    <div className="space-y-6">
      {/* 1. Header Trang */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          Đơn hàng & Hóa đơn
        </h1>
        <p className="mt-1 text-xs text-muted-foreground md:text-sm">
          Theo dõi trạng thái thanh toán theo thời gian thực và quản lý hóa đơn
          tài chính VAT điện tử.
        </p>
      </div>

      {/* 2. 3 Thẻ thống kê nhanh (Không đổ bóng) */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="flex items-center justify-between rounded-xl border border-border bg-card p-4">
          <div>
            <p className="text-xs font-medium text-muted-foreground">
              Tổng đơn hàng
            </p>
            <p className="mt-1 text-2xl font-bold tracking-tight text-foreground">
              0{mockOrders.length}
            </p>
            <p className="mt-1 flex items-center gap-1.5 text-[11px] text-muted-foreground">
              <span className="size-1.5 rounded-full bg-foreground" />
              100% hợp lệ trên hệ thống
            </p>
          </div>
          <div className="flex size-10 items-center justify-center rounded-full bg-muted text-foreground">
            <Receipt className="size-5" />
          </div>
        </div>

        <div className="flex items-center justify-between rounded-xl border border-border bg-card p-4">
          <div>
            <p className="text-xs font-medium text-muted-foreground">
              Chi tiêu tích lũy
            </p>
            <p className="mt-1 text-2xl font-bold tracking-tight text-foreground">
              4.644.000 ₫
            </p>
            <p className="mt-1 text-[11px] text-muted-foreground">
              Hạng thành viên Tinh Hoa
            </p>
          </div>
          <div className="flex size-10 items-center justify-center rounded-full bg-muted text-foreground">
            <Wallet className="size-5" />
          </div>
        </div>

        <div className="flex items-center justify-between rounded-xl border border-border bg-card p-4">
          <div>
            <p className="text-xs font-medium text-muted-foreground">
              Đơn hàng gần nhất
            </p>
            <p className="mt-1 text-sm font-bold text-foreground">
              Hôm nay, 14:30
            </p>
            <div className="mt-1.5">{renderOrderStatus("completed")}</div>
          </div>
          <div className="flex size-10 items-center justify-center rounded-full bg-muted text-foreground">
            <Clock className="size-5" />
          </div>
        </div>
      </div>

      {/* 3. Unified Command Capsule */}
      <div className="flex w-full flex-col gap-1 rounded-2xl border border-border bg-card/50 p-1.5 backdrop-blur-md transition-all focus-within:border-primary/50 focus-within:ring-2 focus-within:ring-primary/10 sm:flex-row sm:items-center sm:rounded-full sm:p-1">
        <div className="relative flex flex-1 items-center px-3">
          <Search className="size-4 shrink-0 text-muted-foreground" />
          <Input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tìm theo mã đơn (#ORD-...), sự kiện, hạng vé..."
            className="h-8 border-0 bg-transparent pl-2 text-xs shadow-none focus-visible:ring-0 dark:bg-transparent"
          />
        </div>

        <div className="hidden h-5 w-px bg-border/60 sm:block" />

        <div className="flex items-center px-2 sm:w-48">
          <Filter className="mr-1 size-3.5 shrink-0 text-muted-foreground sm:hidden md:block" />
          <Select
            value={statusFilter}
            onValueChange={(val) => setStatusFilter(val || "all")}
          >
            <SelectTrigger className="h-8 w-full border-0 bg-transparent text-xs shadow-none focus-visible:ring-0 dark:bg-transparent">
              <SelectValue placeholder="Trạng thái" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">
                Tất cả đơn ({mockOrders.length})
              </SelectItem>
              <SelectItem value="completed">
                Thành công ({completedCount})
              </SelectItem>
              <SelectItem value="processing">
                Đang xử lý ({processingCount})
              </SelectItem>
              <SelectItem value="refunded">
                Đã hoàn tiền ({refundedCount})
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* 4. Danh sách Thẻ Đơn hàng (Cấu trúc flex 3 khối chuẩn TicketCard) */}
      <h2 className="sr-only">Danh sách đơn hàng</h2>
      {filteredOrders.length === 0 ? (
        <div className="flex h-40 flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card/40 p-6 text-center">
          <p className="text-sm font-medium text-foreground">
            Không tìm thấy đơn hàng nào
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            Thử thay đổi từ khóa tìm kiếm hoặc đặt lại bộ lọc trạng thái.
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {filteredOrders.map((order) => {
            const isCancelled =
              order.status === "cancelled" || order.status === "refunded";

            return (
              <article
                key={order.id}
                className={cn(
                  "overflow-hidden rounded-xl border border-border/80 bg-card transition-colors hover:border-border",
                  isCancelled && "opacity-80",
                )}
              >
                {/* 1. Dải Header trên cùng vắt ngang toàn bộ thẻ (Như ảnh bạn gửi) */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/70 bg-muted/30 px-5 py-3">
                  <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                    <div className="flex items-center gap-1.5 text-xs">
                      <span className="font-semibold uppercase text-muted-foreground text-[11px] tracking-wider">
                        Mã đơn:
                      </span>
                      <span className="font-mono font-bold text-foreground">
                        #{order.orderNumber}
                      </span>
                    </div>
                    <span className="text-muted-foreground/40 hidden sm:inline">
                      •
                    </span>
                    <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <CalendarDays className="size-3.5 text-muted-foreground shrink-0" />
                      <time dateTime={order.purchaseDateIso}>
                        {order.purchaseDate}
                      </time>
                    </div>
                  </div>
                  <div>{renderOrderStatus(order.status)}</div>
                </div>

                {/* 2. Thân thẻ bên dưới dải Header (Đồng bộ cấu trúc Ticket Card) */}
                <div className="flex flex-col lg:flex-row">
                  {/* Cột 1: Thumbnail ảnh tràn sát mép trái */}
                  <div className="relative h-44 sm:h-48 lg:h-auto lg:w-60 shrink-0 overflow-hidden bg-muted">
                    <Image
                      src={order.eventImage}
                      alt={order.eventTitle}
                      fill
                      sizes="(max-width: 1024px) 100vw, 240px"
                      className="object-cover transition-transform duration-500 hover:scale-105"
                    />
                    <div className="absolute top-3 left-3 z-10">
                      <Badge
                        variant="secondary"
                        className="border rounded-xs border-border/40 bg-background/80 text-[10px] font-bold uppercase backdrop-blur-md text-foreground"
                      >
                        {order.category}
                      </Badge>
                    </div>
                  </div>

                  {/* Cột 2: Cột thông tin sự kiện ở giữa */}
                  <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                    <div className="space-y-2.5">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground block">
                        {order.category}
                      </span>
                      <h3 className="text-base sm:text-lg font-bold uppercase leading-snug tracking-tight text-foreground line-clamp-2 hover:text-primary transition-colors">
                        <Link href={`/invoices/${order.id}`}>
                          {order.eventTitle}
                        </Link>
                      </h3>

                      <div className="mt-2 space-y-1.5 text-xs text-muted-foreground">
                        {/* Địa điểm tổ chức */}
                        <div className="flex items-start gap-1.5">
                          <MapPin className="mt-0.5 size-3.5 shrink-0 text-primary" />
                          <span className="line-clamp-1">{order.venue}</span>
                        </div>
                        {/* Thời gian diễn ra sự kiện */}
                        <div className="flex items-center gap-1.5 font-medium text-foreground">
                          <CalendarDays className="size-3.5 shrink-0 text-primary" />
                          <span>{order.eventDate}</span>
                        </div>
                        {/* Vị trí & Hạng vé */}
                        <div className="flex items-start gap-1.5">
                          <Ticket className="mt-0.5 size-3.5 shrink-0 text-primary" />
                          <span>
                            Vị trí:{" "}
                            <strong className="font-semibold text-foreground">
                              {order.items
                                .map((i) => `${i.quantity} × ${i.tierName}`)
                                .join(", ")}
                            </strong>
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Dải đặc quyền VIP nếu có */}
                    {order.privilegeNote && (
                      <div className="mt-3 flex items-center gap-2 rounded-lg bg-muted/40 p-2.5 text-xs text-muted-foreground border border-border/50">
                        <Sparkles className="size-3.5 shrink-0 text-primary" />
                        <span className="line-clamp-1">
                          {order.privilegeNote}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Cột 3: Vách ngăn và cột Thao tác bên phải (Chuẩn ticket-card) */}
                  <div className="flex flex-row lg:flex-col justify-between lg:justify-center items-center lg:items-end gap-3 border-t lg:border-t-0 lg:border-l border-border/60 bg-muted/10 p-4 sm:p-5 lg:w-56 shrink-0">
                    <div className="text-left lg:text-right">
                      <span className="block text-[11px] text-muted-foreground">
                        Tổng thanh toán
                      </span>
                      <div className="text-base sm:text-lg font-bold text-foreground">
                        {order.totalAmount}
                      </div>
                      <span className="hidden lg:block text-[10px] text-muted-foreground">
                        Đã gồm VAT 8% • {order.paymentMethod}
                      </span>
                    </div>

                    <div className="flex flex-col gap-2 w-full max-w-50 lg:max-w-none">
                      <Link
                        href={`/invoices/${order.id}`}
                        className={cn(
                          buttonVariants({ variant: "default", size: "sm" }),
                          "w-full justify-center gap-1.5 text-xs font-semibold",
                        )}
                      >
                        <ReceiptText className="size-3.5" />
                        <span>Xem hóa đơn VAT</span>
                      </Link>

                      {order.status === "completed" && (
                        <Link
                          href="/my-tickets"
                          className={cn(
                            buttonVariants({ variant: "outline", size: "sm" }),
                            "w-full justify-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-foreground",
                          )}
                        >
                          <QrCode className="size-3.5" />
                          <span>Mã vé QR</span>
                        </Link>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
