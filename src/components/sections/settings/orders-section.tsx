"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, Filter, ReceiptText, ArrowUpRight } from "lucide-react";
import { mockOrders, type OrderStatus } from "@/data/user-profile";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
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
      {/* 1. Tiêu đề Trang */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          Đơn hàng & Hóa đơn
        </h1>
        <p className="mt-1 text-xs text-muted-foreground md:text-sm">
          Tra cứu lịch sử thanh toán, đối soát giao dịch và tải hóa đơn tài
          chính VAT điện tử.
        </p>
      </div>

      {/* 2. Thanh tìm kiếm & Bộ lọc (Unified Command Capsule) */}
      <div className="flex w-full flex-col gap-1 rounded-2xl border border-border bg-card/50 p-1.5 backdrop-blur-md transition-all focus-within:border-primary/50 focus-within:ring-2 focus-within:ring-primary/10 sm:flex-row sm:items-center sm:rounded-full sm:p-1">
        <div className="relative flex flex-1 items-center px-3">
          <Search className="size-4 shrink-0 text-muted-foreground" />
          <Input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tìm theo mã đơn (#ORD-...), sự kiện, hạng vé..."
            className="h-8 border-0 bg-transparent pl-2 text-xs focus-visible:ring-0 dark:bg-transparent"
          />
        </div>

        <div className="hidden h-5 w-px bg-border/60 sm:block" />

        <div className="flex items-center px-2 sm:w-48">
          <Filter className="mr-1 size-3.5 shrink-0 text-muted-foreground sm:hidden md:block" />
          <Select
            value={statusFilter}
            onValueChange={(val) => setStatusFilter(val || "all")}
          >
            <SelectTrigger className="h-8 w-full border-0 bg-transparent text-xs focus-visible:ring-0 dark:bg-transparent">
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

      {/* 3. Bảng Giao dịch Tài chính (Transaction Ledger) */}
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
        <div className="overflow-hidden rounded-xl border border-border/80 bg-card">
          <Table aria-label="Danh sách đơn hàng và hóa đơn điện tử">
            <TableHeader>
              <TableRow className="bg-muted/40 hover:bg-muted/40">
                <TableHead className="w-36 text-xs font-semibold text-muted-foreground">
                  Mã đơn hàng
                </TableHead>
                <TableHead className="min-w-64 text-xs font-semibold text-muted-foreground">
                  Sự kiện & Hạng vé
                </TableHead>
                <TableHead className="w-32 text-xs font-semibold text-muted-foreground">
                  Trạng thái
                </TableHead>
                <TableHead className="w-40 text-right text-xs font-semibold text-muted-foreground">
                  Tổng thanh toán
                </TableHead>
                <TableHead className="w-28 text-right text-xs font-semibold text-muted-foreground">
                  Thao tác
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredOrders.map((order) => {
                const isCancelled =
                  order.status === "cancelled" || order.status === "refunded";

                return (
                  <TableRow
                    key={order.id}
                    className={cn(
                      "transition-colors hover:bg-muted/30",
                      isCancelled && "opacity-75",
                    )}
                  >
                    {/* Cột 1: Mã đơn & Ngày mua */}
                    <TableCell className="align-middle">
                      <Link
                        href={`/invoices/${order.id}`}
                        className="font-mono text-xs font-bold text-foreground hover:text-primary transition-colors block"
                      >
                        #{order.orderNumber}
                      </Link>
                      <time
                        dateTime={order.purchaseDateIso}
                        className="text-[11px] text-muted-foreground block mt-0.5"
                      >
                        {order.purchaseDate}
                      </time>
                    </TableCell>

                    {/* Cột 2: Thumbnail nhỏ + Sự kiện + Hạng vé */}
                    <TableCell className="align-middle">
                      <div className="flex items-center gap-3">
                        <div className="relative size-11 shrink-0 overflow-hidden rounded-lg border border-border/50 bg-muted">
                          <Image
                            src={order.eventImage}
                            alt={order.eventTitle}
                            fill
                            sizes="44px"
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1 space-y-0.5">
                          <Link
                            href={`/invoices/${order.id}`}
                            className="block font-medium text-sm text-foreground line-clamp-1 hover:text-primary transition-colors"
                          >
                            {order.eventTitle}
                          </Link>
                          <p className="text-xs text-muted-foreground line-clamp-1">
                            <span className="font-medium text-foreground">
                              {order.totalQuantity} vé
                            </span>
                            {" • "}
                            {order.items.map((i) => i.tierName).join(", ")}
                          </p>
                        </div>
                      </div>
                    </TableCell>

                    {/* Cột 3: Trạng thái đơn hàng */}
                    <TableCell className="align-middle">
                      {renderOrderStatus(order.status)}
                    </TableCell>

                    {/* Cột 4: Tổng tiền & Phương thức thanh toán */}
                    <TableCell className="align-middle text-right">
                      <span className="block font-bold text-sm text-foreground">
                        {order.totalAmount}
                      </span>
                      <span className="block text-[11px] text-muted-foreground mt-0.5">
                        {order.paymentMethod}
                      </span>
                    </TableCell>

                    {/* Cột 5: Nút Xem hóa đơn VAT */}
                    <TableCell className="align-middle text-right">
                      <Link
                        href={`/invoices/${order.id}`}
                        className={cn(
                          buttonVariants({ variant: "outline", size: "sm" }),
                        )}
                        title="Xem hóa đơn điện tử VAT"
                      >
                        <ReceiptText className="size-3.5" />
                        <span className="hidden sm:inline">Hóa đơn</span>
                        <ArrowUpRight className="size-3 opacity-60 hidden sm:inline" />
                      </Link>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
}
