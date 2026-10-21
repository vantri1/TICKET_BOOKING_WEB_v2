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
          <span className="size-1.5 rounded-full bg-emerald-500" />
          Hoàn tất
        </span>
      );
    case "processing":
      return (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/40 px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
          <span className="size-1.5 rounded-full bg-amber-500 animate-pulse" />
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
      {/* 1. Header & Unified Command Capsule */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
            Đơn hàng & Hóa đơn
          </h1>
          <p className="text-xs text-muted-foreground md:text-sm">
            Tra cứu lịch sử thanh toán, quản lý hóa đơn tài chính VAT điện tử.
          </p>
        </div>

        {/* Command Capsule: Chung 1 hàng trên cả Mobile & PC */}
        <div className="flex w-full items-center rounded-full border border-border bg-card/50 p-1 backdrop-blur-md transition-all focus-within:border-primary/50 focus-within:ring-2 focus-within:ring-primary/10 sm:w-auto">
          {/* Ô tìm kiếm co giãn linh hoạt */}
          <div className="relative flex flex-1 min-w-0 items-center px-2.5 sm:w-64 md:w-72">
            <Search className="size-4 shrink-0 text-muted-foreground" />
            <Input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm mã đơn, sự kiện..."
              className="h-8 border-0 bg-transparent pl-2 text-xs focus-visible:ring-0 dark:bg-transparent"
            />
          </div>

          {/* Vạch ngăn cách */}
          <div className="h-5 w-px shrink-0 bg-border/60" />

          {/* Dropdown Lọc trạng thái */}
          <div className="flex shrink-0 items-center px-1.5 w-28 sm:w-44">
            <Filter className="size-3.5 shrink-0 text-muted-foreground mr-1 hidden md:block" />
            <Select
              value={statusFilter}
              onValueChange={(val) => setStatusFilter(val || "all")}
            >
              <SelectTrigger className="h-8 w-full border-0 bg-transparent px-1.5 text-xs focus-visible:ring-0 dark:bg-transparent">
                <SelectValue placeholder="Trạng thái" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">
                  Tất cả ({mockOrders.length})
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
      </div>

      {/* 3. Danh sách Thẻ Đơn hàng (Card Layout) */}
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
                  "overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-border/80",
                  isCancelled && "opacity-80",
                )}
              >
                {/* Dải thông tin giao dịch trên đầu thẻ */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/70 bg-muted/30 px-4 py-2.5 sm:px-5">
                  <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs">
                    <span className="font-mono font-bold text-foreground">
                      #{order.orderNumber}
                    </span>
                  </div>
                  <div>{renderOrderStatus(order.status)}</div>
                </div>

                {/* Thân thẻ: Chia 3 phần Thumbnail - Chi tiết - Thanh toán & Thao tác */}
                <div className="flex flex-col lg:flex-row">
                  {/* Thumbnail ảnh sự kiện */}
                  <div className="relative h-32 sm:h-40 lg:h-auto lg:w-56 shrink-0 overflow-hidden bg-muted">
                    <Image
                      src={order.eventImage}
                      alt={order.eventTitle}
                      fill
                      sizes="(max-width: 1024px) 100vw, 224px"
                      className="object-cover transition-transform duration-500 hover:scale-105"
                    />
                    <div className="absolute top-3 left-3 z-10">
                      <Badge
                        variant="secondary"
                        className="rounded-xs border border-border/40 bg-background/80 text-[10px] font-bold backdrop-blur-md"
                      >
                        {order.category}
                      </Badge>
                    </div>
                  </div>

                  {/* Thông tin sự kiện tinh gọn */}
                  <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                    <div className="space-y-2">
                      <h3 className="text-base sm:text-lg font-bold text-foreground line-clamp-1 hover:text-primary transition-colors">
                        <Link href={`/invoices/${order.id}`}>
                          {order.eventTitle}
                        </Link>
                      </h3>

                      <div className="space-y-1.5 text-xs text-muted-foreground">
                        <div className="flex items-center gap-1.5 text-xs">
                          <Clock className="size-3.5 shrink-0 text-primary" />
                          <span className="text-muted-foreground">
                            Đặt ngày:
                          </span>
                          <time
                            className="font-semibold text-foreground"
                            dateTime={order.purchaseDateIso}
                          >
                            {order.purchaseDate}
                          </time>
                        </div>

                        <div className="flex items-center gap-1.5 text-xs">
                          <CalendarDays className="size-3.5 shrink-0 text-primary" />
                          <span className="text-muted-foreground">
                            Suất diễn:
                          </span>
                          <span className="font-semibold text-foreground">
                            {order.eventDate}
                          </span>
                        </div>

                        {/* Địa điểm tổ chức */}
                        <div className="flex items-center gap-1.5">
                          <MapPin className="size-3.5 shrink-0 text-primary" />
                          <span className="line-clamp-1">{order.venue}</span>
                        </div>

                        {/* Tóm tắt hạng vé & số lượng */}
                        <div className="flex items-center gap-1.5">
                          <Ticket className="size-3.5 shrink-0 text-primary" />
                          <span className="line-clamp-1">
                            <strong className="font-semibold text-foreground">
                              {order.totalQuantity} vé
                            </strong>
                            {" • "}
                            {order.items.map((i) => i.tierName).join(", ")}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Cột Thanh toán & Nút thao tác */}
                  <div className="flex flex-row lg:flex-col justify-between lg:justify-center items-center lg:items-end gap-3 border-t lg:border-t-0 lg:border-l border-border/60 bg-muted/10 p-4 sm:p-5 lg:w-56 shrink-0">
                    <div className="text-left lg:text-right">
                      <span className="block text-[11px] text-muted-foreground">
                        Tổng thanh toán
                      </span>
                      <div className="text-base sm:text-lg font-bold text-foreground">
                        {order.totalAmount}
                      </div>
                      <span className="block text-[11px] text-muted-foreground">
                        {order.paymentMethod}
                      </span>
                    </div>

                    <div className="flex flex-col gap-2 w-full max-w-44 lg:max-w-none">
                      <Link
                        href={`/invoices/${order.id}`}
                        className={cn(
                          buttonVariants({ variant: "default", size: "sm" }),
                          "w-full gap-1.5",
                        )}
                      >
                        <ReceiptText className="size-3.5" />
                        <span>Hóa đơn VAT</span>
                      </Link>

                      {order.status === "completed" && (
                        <Link
                          href="/my-tickets"
                          className={cn(
                            buttonVariants({ variant: "outline", size: "sm" }),
                            "w-full gap-1.5",
                          )}
                        >
                          <QrCode className="size-3.5" />
                          <span>Xem vé QR</span>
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
