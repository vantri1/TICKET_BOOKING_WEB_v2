"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Calendar,
  DollarSign,
  Edit3,
  ExternalLink,
  MoreHorizontal,
  Plus,
  ScanQrCode,
  Search,
  Ticket,
  TrendingUp,
  XCircle,
} from "lucide-react";

import {
  mockOrganizationEvents,
  getOrganizationEventStats,
  type EventStatus,
} from "@/data/organization-events";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

export default function EventsManagementPage() {
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const stats = getOrganizationEventStats(mockOrganizationEvents);

  // Bộ lọc theo Select trạng thái và từ khóa tìm kiếm
  const filteredEvents = mockOrganizationEvents.filter((event) => {
    const matchesStatus =
      statusFilter === "all"
        ? true
        : event.status === (statusFilter as EventStatus);

    const matchesSearch =
      event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.location.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesStatus && matchesSearch;
  });

  // Helper hiển thị Badge trạng thái chuẩn Semantic
  const renderStatusBadge = (status: EventStatus, soldOut: boolean) => {
    if (status === "draft") {
      return <Badge variant="secondary">Bản nháp</Badge>;
    }
    if (status === "past") {
      return <Badge variant="outline">Đã kết thúc</Badge>;
    }
    if (soldOut) {
      return <Badge variant="destructive">Hết vé</Badge>;
    }
    return <Badge variant="default">Đang bán</Badge>;
  };

  const isFiltered = searchQuery !== "" || statusFilter !== "all";

  return (
    <div className="space-y-6">
      {/* 1. Header: Tiêu đề trang + Nút Tạo sự kiện */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs uppercase font-bold tracking-wider text-muted-foreground">
            Quản trị tổ chức
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground mt-1">
            Danh sách sự kiện
          </h1>
        </div>

        <Link
          href="/organizations/events/create"
          className={cn(buttonVariants(), "gap-1.5 self-start sm:self-auto")}
        >
          <Plus />
          <span>Tạo sự kiện mới</span>
        </Link>
      </div>

      {/* 2. Bốn thẻ KPI thống kê nhanh (Bỏ size="sm", dùng Card mặc định) */}
      {/* <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 sm:gap-4">
        <Card>
          <CardContent className="flex items-center justify-between p-4 sm:p-5">
            <div>
              <p className="text-xs text-muted-foreground font-medium">
                Tổng sự kiện
              </p>
              <p className="text-xl sm:text-2xl font-bold text-foreground mt-1">
                {stats.totalEvents}
              </p>
              <p className="text-[11px] text-muted-foreground mt-0.5">
                {stats.publishedEvents} đang mở bán
              </p>
            </div>
            <div className="rounded-full bg-muted p-2.5 text-muted-foreground">
              <Calendar className="size-5" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center justify-between p-4 sm:p-5">
            <div>
              <p className="text-xs text-muted-foreground font-medium">
                Vé đã bán
              </p>
              <p className="text-xl sm:text-2xl font-bold text-foreground mt-1">
                {stats.totalTicketsSold.toLocaleString("vi-VN")}
              </p>
              <p className="text-[11px] text-muted-foreground mt-0.5">
                Trên toàn bộ sự kiện
              </p>
            </div>
            <div className="rounded-full bg-muted p-2.5 text-muted-foreground">
              <Ticket className="size-5" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center justify-between p-4 sm:p-5">
            <div>
              <p className="text-xs text-muted-foreground font-medium">
                Doanh thu tạm tính
              </p>
              <p className="text-xl sm:text-2xl font-bold text-foreground mt-1">
                {new Intl.NumberFormat("vi-VN", {
                  notation: "compact",
                  compactDisplay: "short",
                }).format(stats.totalRevenue)}{" "}
                ₫
              </p>
              <p className="text-[11px] text-muted-foreground mt-0.5">
                {stats.totalRevenue.toLocaleString("vi-VN")} ₫
              </p>
            </div>
            <div className="rounded-full bg-muted p-2.5 text-muted-foreground">
              <DollarSign className="size-5" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="flex items-center justify-between p-4 sm:p-5">
            <div>
              <p className="text-xs text-muted-foreground font-medium">
                Tỷ lệ bán vé
              </p>
              <p className="text-xl sm:text-2xl font-bold text-foreground mt-1">
                {stats.salesRate}%
              </p>
              <p className="text-[11px] text-muted-foreground mt-0.5">
                Hiệu suất toàn tổ chức
              </p>
            </div>
            <div className="rounded-full bg-muted p-2.5 text-muted-foreground">
              <TrendingUp className="size-5" />
            </div>
          </CardContent>
        </Card>
      </div> */}

      {/* 3. Thanh Công Cụ: Tìm kiếm đặt trước, Bộ lọc theo sau */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 flex-col sm:flex-row items-stretch sm:items-center gap-3">
          {/* Ô Tìm kiếm (Ưu tiên số 1) */}
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm theo tên hoặc địa điểm..."
              className="pl-8"
            />
          </div>

          {/* Bộ lọc Trạng thái (Ưu tiên số 2, dùng Select gọn gàng) */}
          <Select
            value={statusFilter}
            onValueChange={(val) => setStatusFilter(val ?? "all")}
          >
            <SelectTrigger className="w-full sm:w-44">
              <SelectValue placeholder="Trạng thái" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectItem value="all">Tất cả trạng thái</SelectItem>
                <SelectItem value="published">Đang mở bán</SelectItem>
                <SelectItem value="draft">Bản nháp</SelectItem>
                <SelectItem value="past">Đã kết thúc</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>

          {/* Nút Xóa bộ lọc nhanh */}
          {isFiltered && (
            <Button
              variant="ghost"
              onClick={() => {
                setSearchQuery("");
                setStatusFilter("all");
              }}
            >
              Xóa lọc
            </Button>
          )}
        </div>

        {/* Hiển thị số lượng sự kiện tìm thấy */}
        <p className="text-xs text-muted-foreground shrink-0">
          Hiển thị{" "}
          <span className="font-semibold text-foreground">
            {filteredEvents.length}
          </span>{" "}
          sự kiện
        </p>
      </div>

      {/* 4. Bảng Dữ Liệu Quản Trị (Data Table) */}
      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-95">Sự kiện</TableHead>
              <TableHead>Thời gian</TableHead>
              <TableHead>Trạng thái</TableHead>
              <TableHead className="w-48">Tiến độ bán vé</TableHead>
              <TableHead className="text-right">Doanh thu</TableHead>
              <TableHead className="w-12 text-center" />
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredEvents.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="h-32 text-center">
                  <div className="flex flex-col items-center justify-center text-muted-foreground">
                    <XCircle className="size-8 stroke-[1.5] mb-2" />
                    <p className="font-medium text-sm">
                      Không tìm thấy sự kiện nào phù hợp
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Thử thay đổi từ khóa tìm kiếm hoặc trạng thái lọc.
                    </p>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              filteredEvents.map((event) => {
                const soldOut =
                  event.totalTickets > 0 &&
                  event.soldTickets >= event.totalTickets;
                const percentage =
                  event.totalTickets > 0
                    ? Math.round((event.soldTickets / event.totalTickets) * 100)
                    : 0;

                const eventDate = new Date(event.startDate);
                const formattedDate = eventDate.toLocaleDateString("vi-VN", {
                  day: "2-digit",
                  month: "2-digit",
                  year: "numeric",
                });
                const formattedTime = eventDate.toLocaleTimeString("vi-VN", {
                  hour: "2-digit",
                  minute: "2-digit",
                });

                return (
                  <TableRow key={event.id}>
                    {/* Cột 1: Thông tin Sự kiện */}
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="relative size-14 shrink-0 overflow-hidden rounded-md border border-border bg-muted">
                          <Image
                            src={event.banner}
                            alt={event.title}
                            fill
                            sizes="56px"
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0 flex-1">
                          <Link
                            href={`/organizations/events/${event.id}`}
                            className="font-semibold text-foreground hover:underline line-clamp-1 block"
                          >
                            {event.title}
                          </Link>
                          <p className="text-xs text-muted-foreground line-clamp-1 mt-0.5">
                            {event.location}
                          </p>
                        </div>
                      </div>
                    </TableCell>

                    {/* Cột 2: Thời gian */}
                    <TableCell>
                      <time
                        dateTime={event.startDate}
                        className="text-xs block"
                      >
                        <span className="font-medium text-foreground block">
                          {formattedDate}
                        </span>
                        <span className="text-muted-foreground">
                          {formattedTime}
                        </span>
                      </time>
                    </TableCell>

                    {/* Cột 3: Trạng thái */}
                    <TableCell>
                      {renderStatusBadge(event.status, soldOut)}
                    </TableCell>

                    {/* Cột 4: Tiến độ bán vé */}
                    <TableCell>
                      <div className="space-y-1.5">
                        <div className="flex justify-between text-xs">
                          <span className="font-medium text-foreground">
                            {event.soldTickets} / {event.totalTickets}
                          </span>
                          <span className="text-muted-foreground">
                            {percentage}%
                          </span>
                        </div>
                        {/* Thanh Progress bar mini thuần CSS Semantic */}
                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
                          <div
                            className={cn(
                              "h-full rounded-full transition-all",
                              percentage >= 100
                                ? "bg-destructive"
                                : "bg-primary",
                            )}
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                      </div>
                    </TableCell>

                    {/* Cột 5: Doanh thu */}
                    <TableCell className="text-right font-medium">
                      {event.revenue > 0 ? (
                        <span>{event.revenue.toLocaleString("vi-VN")} ₫</span>
                      ) : (
                        <span className="text-muted-foreground">—</span>
                      )}
                    </TableCell>

                    {/* Cột 6: Dropdown Menu Hành động */}
                    <TableCell className="text-center">
                      <DropdownMenu>
                        <DropdownMenuTrigger
                          render={
                            <Button
                              variant="ghost"
                              size="icon"
                              aria-label="Thao tác sự kiện"
                            />
                          }
                        >
                          <MoreHorizontal />
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-48">
                          <DropdownMenuGroup>
                            <DropdownMenuItem
                              render={
                                <Link
                                  href={`/events/${event.slug}`}
                                  target="_blank"
                                />
                              }
                            >
                              <ExternalLink />
                              <span>Trang mua vé</span>
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              render={
                                <Link
                                  href={`/organizations/events/${event.id}`}
                                />
                              }
                            >
                              <Edit3 />
                              <span>Quản lý & Sửa</span>
                            </DropdownMenuItem>
                            <DropdownMenuItem
                              render={
                                <Link
                                  href={`/organizations/check-in?eventId=${event.id}`}
                                />
                              }
                            >
                              <ScanQrCode />
                              <span>Bàn soát vé</span>
                            </DropdownMenuItem>
                          </DropdownMenuGroup>
                          <DropdownMenuSeparator />
                          <DropdownMenuGroup>
                            <DropdownMenuItem variant="destructive">
                              <span>Hủy sự kiện</span>
                            </DropdownMenuItem>
                          </DropdownMenuGroup>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
