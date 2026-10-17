"use client";

import { Search } from "lucide-react";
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
      {/* Tiêu đề trang */}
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

      {/* Cụm Bộ lọc Trạng thái + Tìm kiếm nằm ngang hàng */}
      <div className="flex flex-col sm:flex-row items-center gap-2.5 w-full lg:w-auto">
        {/* Dropdown Select lọc trạng thái */}
        <Select
          value={statusFilter}
          onValueChange={(val) => onStatusFilterChange(val)}
        >
          <SelectTrigger className="w-full sm:w-44 h-9 text-xs bg-card/40">
            <SelectValue placeholder="Trạng thái vé" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Tất cả vé ({totalTicketsCount})</SelectItem>
            <SelectItem value="upcoming">
              Sắp diễn ra ({upcomingCount})
            </SelectItem>
            <SelectItem value="past">Đã kết thúc ({pastCount})</SelectItem>
            <SelectItem value="cancelled">Đã hủy ({cancelledCount})</SelectItem>
          </SelectContent>
        </Select>

        {/* Ô Input tìm kiếm */}
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <Input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Tìm theo tên sự kiện, mã đơn..."
            className="pl-9 bg-card/40"
          />
        </div>
      </div>
    </div>
  );
}
