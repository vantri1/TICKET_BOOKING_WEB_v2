"use client";

import { Search, Filter } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface MyTicketsHeaderProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  statusFilter: string;
  onStatusFilterChange: (value: string | null) => void;
  totalTicketsCount: number;
  upcomingCount: number;
  pastCount: number;
  cancelledCount: number;
}

export function MyTicketsHeader({
  searchQuery,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  totalTicketsCount,
  upcomingCount,
  pastCount,
  cancelledCount,
}: MyTicketsHeaderProps) {
  return (
    <div className="flex flex-col gap-4 border-b border-border pb-6 lg:flex-row lg:items-end lg:justify-between">
      {/* Tiêu đề trang & Tóm tắt số vé */}
      <div className="space-y-1">
        <h1
          id="my-tickets-heading"
          className="font-heading text-2xl font-black tracking-tight text-foreground md:text-3xl"
        >
          Vé của tôi
        </h1>
        <p className="text-xs text-muted-foreground md:text-sm">
          Quản lý toàn bộ vé đã đặt, kiểm tra mã QR check-in và lịch trình tham
          gia sự kiện.
        </p>
      </div>

      {/* ═══ UNIFIED COMMAND CAPSULE (Đồng bộ với trang Khám phá sự kiện) ═══ */}
      <div className="flex w-full flex-col gap-1 rounded-2xl border border-border bg-card/50 p-1.5 backdrop-blur-md transition-all focus-within:border-primary/50 focus-within:ring-2 focus-within:ring-primary/10 sm:w-auto sm:flex-row sm:items-center sm:rounded-full sm:p-1">
        {/* Phân đoạn 1: Ô tìm kiếm không viền */}
        <div className="relative flex flex-1 items-center px-3 sm:w-64 md:w-72">
          <Search className="size-4 shrink-0 text-muted-foreground" />
          <Input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Tìm theo tên sự kiện, mã đơn..."
            className="h-8 border-0 bg-transparent pl-2 text-xs shadow-none focus-visible:ring-0 dark:bg-transparent"
          />
        </div>

        {/* Vạch ngăn cách thanh mảnh */}
        <div className="hidden h-5 w-px bg-border/60 sm:block" />

        {/* Phân đoạn 2: Dropdown Select trạng thái không viền */}
        <div className="flex items-center px-2 sm:w-44">
          <Filter className="size-3.5 shrink-0 text-muted-foreground mr-1 sm:hidden md:block" />
          <Select
            value={statusFilter}
            onValueChange={(val) => onStatusFilterChange(val)}
          >
            <SelectTrigger className="h-8 w-full border-0 bg-transparent text-xs shadow-none focus-visible:ring-0 dark:bg-transparent">
              <SelectValue placeholder="Trạng thái vé" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">
                Tất cả vé ({totalTicketsCount})
              </SelectItem>
              <SelectItem value="upcoming">
                Sắp diễn ra ({upcomingCount})
              </SelectItem>
              <SelectItem value="past">Đã kết thúc ({pastCount})</SelectItem>
              <SelectItem value="cancelled">
                Đã hủy ({cancelledCount})
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
}
