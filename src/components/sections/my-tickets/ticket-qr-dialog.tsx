"use client";

import { useState } from "react";
import {
  CalendarDays,
  MapPin,
  Calendar,
  ExternalLink,
  User,
  Armchair,
  DoorOpen,
  Receipt,
  Users,
  Sparkles,
} from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import type { TicketItem } from "@/data/tickets";

interface TicketQrDialogProps {
  ticket: TicketItem | null;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}

export function TicketQrDialog({
  ticket,
  isOpen,
  onOpenChange,
}: TicketQrDialogProps) {
  const totalSubTickets = ticket?.subTickets.length || 0;

  // Nếu có nhiều vé: Mặc định chọn tab "all" (Quét cả nhóm), nếu 1 vé: chọn vé 0
  const [activeTab, setActiveTab] = useState<"all" | number>(
    totalSubTickets > 1 ? "all" : 0,
  );

  if (!ticket) return null;

  const isGroupMode = activeTab === "all";
  const currentSub = isGroupMode
    ? null
    : ticket.subTickets[activeTab] || ticket.subTickets[0];

  // Helper sinh link Google Calendar chuẩn UTC
  const handleAddToGoogleCalendar = () => {
    const startTime =
      ticket.dateIso.replace(/-|:|\.\d\d\d/g, "") +
      (ticket.dateIso.includes("T") ? "" : "T000000Z");
    const calendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
      ticket.eventTitle,
    )}&dates=${startTime}/${startTime}&details=${encodeURIComponent(
      `Đơn hàng #${ticket.orderId} (${totalSubTickets} vé)\nĐịa điểm: ${ticket.venue}`,
    )}&location=${encodeURIComponent(ticket.venue + ", " + ticket.location)}`;
    window.open(calendarUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md max-h-[90vh] flex flex-col p-0 overflow-hidden sm:max-w-md">
        {/* 1. Header cố định trên đỉnh */}
        <div className="border-b border-border bg-card px-5 py-4 shrink-0">
          <DialogHeader className="text-left space-y-1">
            <div className="flex items-center justify-between gap-2 pr-6">
              <span className="text-xs font-mono text-muted-foreground">
                Đơn hàng #{ticket.orderId}
              </span>
              <span className="text-xs font-bold text-primary">
                {isGroupMode
                  ? `Mã nhóm • ${totalSubTickets} vé`
                  : `Vé lẻ ${(activeTab as number) + 1} / ${totalSubTickets}`}
              </span>
            </div>
            <DialogTitle className="text-base font-bold text-foreground leading-snug line-clamp-1">
              {ticket.eventTitle}
            </DialogTitle>
            <DialogDescription className="sr-only">
              Mã QR check-in vào cổng sự kiện
            </DialogDescription>
          </DialogHeader>
        </div>

        {/* 2. Phần thân cuộn mượt mà */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
          {/* Thanh chọn chế độ quét: Quét cả nhóm HOẶC Từng vé riêng lẻ */}
          {totalSubTickets > 1 && (
            <div className="rounded-lg border border-border bg-muted/30 p-2.5">
              <p className="text-[11px] font-medium text-muted-foreground mb-1.5 flex items-center gap-1">
                <Users className="size-3 text-primary" />
                Chế độ xuất trình tại cổng:
              </p>
              <div className="flex flex-wrap gap-1.5">
                {/* Nút quét cả nhóm nhanh 1 lần */}
                <Button
                  variant={isGroupMode ? "default" : "outline"}
                  size="sm"
                  onClick={() => setActiveTab("all")}
                  className="h-7 text-xs font-bold"
                >
                  <Sparkles className="size-3 mr-1" />
                  Quét cả nhóm ({totalSubTickets} vé)
                </Button>

                {/* Các nút vé lẻ khi đi riêng giờ */}
                {ticket.subTickets.map((sub, idx) => (
                  <Button
                    key={sub.ticketCode}
                    variant={activeTab === idx ? "default" : "outline"}
                    size="sm"
                    onClick={() => setActiveTab(idx)}
                    className="h-7 text-xs"
                  >
                    Vé {idx + 1}: {sub.attendeeName}
                  </Button>
                ))}
              </div>
            </div>
          )}

          {/* Khung QR Code */}
          <div className="flex flex-col items-center rounded-xl border border-border bg-muted/10 p-5 text-center">
            {/* Box chứa mã QR nền trắng để máy quét cổng đọc siêu tốc */}
            <div className="rounded-xl bg-white p-3 border border-border/40">
              <svg
                className="size-44 text-black"
                viewBox="0 0 100 100"
                fill="currentColor"
                xmlns="http://www.w3.org/2000/svg"
                aria-label={
                  isGroupMode
                    ? `Mã QR nhóm cho đơn hàng ${ticket.orderId}`
                    : `Mã QR cho vé ${currentSub?.ticketCode}`
                }
              >
                {/* 3 góc Finder Patterns */}
                <rect x="5" y="5" width="26" height="26" fill="black" rx="3" />
                <rect x="9" y="9" width="18" height="18" fill="white" rx="2" />
                <rect
                  x="13"
                  y="13"
                  width="10"
                  height="10"
                  fill="black"
                  rx="1"
                />
                <rect x="69" y="5" width="26" height="26" fill="black" rx="3" />
                <rect x="73" y="9" width="18" height="18" fill="white" rx="2" />
                <rect
                  x="77"
                  y="13"
                  width="10"
                  height="10"
                  fill="black"
                  rx="1"
                />
                <rect x="5" y="69" width="26" height="26" fill="black" rx="3" />
                <rect x="9" y="73" width="18" height="18" fill="white" rx="2" />
                <rect
                  x="13"
                  y="77"
                  width="10"
                  height="10"
                  fill="black"
                  rx="1"
                />

                {/* Dữ liệu QR */}
                <rect x="36" y="8" width="5" height="5" />
                <rect x="44" y="12" width="5" height="5" />
                <rect x="52" y="6" width="5" height="5" />
                <rect x="38" y="24" width="5" height="5" />
                <rect x="54" y="20" width="5" height="5" />
                <rect x="8" y="38" width="5" height="5" />
                <rect x="16" y="44" width="5" height="5" />
                <rect x="24" y="50" width="5" height="5" />
                <rect x="38" y="38" width="8" height="8" />
                <rect x="50" y="40" width="6" height="6" />
                <rect x="42" y="52" width="6" height="6" />
                <rect x="54" y="54" width="8" height="8" />
                <rect x="66" y="38" width="6" height="6" />
                <rect x="76" y="46" width="7" height="7" />
                <rect x="86" y="38" width="6" height="6" />
                <rect x="38" y="68" width="6" height="6" />
                <rect x="48" y="74" width="7" height="7" />
                <rect x="62" y="70" width="6" height="6" />
                <rect x="74" y="68" width="8" height="8" />
                <rect x="86" y="76" width="6" height="6" />
                <rect x="68" y="86" width="8" height="8" />
                <rect x="82" y="86" width="8" height="8" />
              </svg>
            </div>

            {/* Thông tin mã vé hiển thị dưới QR */}
            <div className="mt-3">
              <span className="font-mono text-base font-bold tracking-widest text-foreground">
                {isGroupMode
                  ? `MÃ NHÓM: #${ticket.orderId}`
                  : currentSub?.ticketCode}
              </span>
              <p className="text-[11px] text-muted-foreground mt-0.5">
                {isGroupMode
                  ? `Nhân viên chỉ cần quét 1 mã này để duyệt vào cổng cho cả ${totalSubTickets} khách`
                  : `Mã check-in cá nhân dành riêng cho ${currentSub?.attendeeName}`}
              </p>
            </div>
          </div>

          {/* Lưới thông tin chi tiết vé */}
          <div className="grid grid-cols-2 gap-3 rounded-xl border border-border bg-card p-3.5 text-xs">
            {isGroupMode ? (
              // Chế độ Nhóm
              <>
                <div className="col-span-2">
                  <span className="text-[11px] text-muted-foreground flex items-center gap-1">
                    <Users className="size-3 text-primary" />
                    Danh sách khách đi cùng ({totalSubTickets} người)
                  </span>
                  <span className="font-semibold text-foreground mt-0.5 block">
                    {ticket.subTickets.map((s) => s.attendeeName).join(", ")}
                  </span>
                </div>

                <div>
                  <span className="text-[11px] text-muted-foreground flex items-center gap-1">
                    <Armchair className="size-3 text-primary" />
                    Hạng vé
                  </span>
                  <span className="font-semibold text-primary mt-0.5 block truncate">
                    {ticket.subTickets[0]?.tierName}
                  </span>
                </div>

                <div>
                  <span className="text-[11px] text-muted-foreground flex items-center gap-1">
                    <Receipt className="size-3 text-primary" />
                    Tổng thanh toán
                  </span>
                  <span className="font-semibold text-foreground mt-0.5 block">
                    {ticket.totalPrice}
                  </span>
                </div>

                <div className="col-span-2 border-t border-border/50 pt-2">
                  <span className="text-[11px] text-muted-foreground flex items-center gap-1">
                    <DoorOpen className="size-3 text-primary" />
                    Vị trí chỗ ngồi & Cổng vào
                  </span>
                  <span className="font-medium text-foreground mt-0.5 block">
                    {ticket.subTickets.map((s) => s.seatInfo).join(" | ")}
                  </span>
                </div>
              </>
            ) : (
              // Chế độ Vé cá nhân lẻ
              <>
                <div>
                  <span className="text-[11px] text-muted-foreground flex items-center gap-1">
                    <User className="size-3 text-primary" />
                    Người tham dự
                  </span>
                  <span className="font-semibold text-foreground mt-0.5 block truncate">
                    {currentSub?.attendeeName}
                  </span>
                </div>

                <div>
                  <span className="text-[11px] text-muted-foreground flex items-center gap-1">
                    <Armchair className="size-3 text-primary" />
                    Hạng vé
                  </span>
                  <span className="font-semibold text-primary mt-0.5 block truncate">
                    {currentSub?.tierName}
                  </span>
                </div>

                <div>
                  <span className="text-[11px] text-muted-foreground flex items-center gap-1">
                    <DoorOpen className="size-3 text-primary" />
                    Cổng vào
                  </span>
                  <span className="font-medium text-foreground mt-0.5 block">
                    {currentSub?.gate || "Cổng chính"}
                  </span>
                </div>

                <div>
                  <span className="text-[11px] text-muted-foreground flex items-center gap-1">
                    <Receipt className="size-3 text-primary" />
                    Giá vé
                  </span>
                  <span className="font-medium text-foreground mt-0.5 block">
                    {currentSub?.price}
                  </span>
                </div>

                <div className="col-span-2 border-t border-border/50 pt-2">
                  <span className="text-[11px] text-muted-foreground flex items-center gap-1">
                    <Armchair className="size-3 text-primary" />
                    Vị trí chỗ ngồi
                  </span>
                  <span className="font-medium text-foreground mt-0.5 block">
                    {currentSub?.seatInfo}
                  </span>
                </div>
              </>
            )}

            {/* Thông tin sự kiện chung */}
            <div className="col-span-2 border-t border-border/50 pt-2 space-y-1">
              <div className="flex items-center gap-1.5 text-muted-foreground">
                <CalendarDays className="size-3 text-primary shrink-0" />
                <span>
                  {ticket.date} ({ticket.time})
                </span>
              </div>
              <div className="flex items-center gap-1.5 text-muted-foreground">
                <MapPin className="size-3 text-primary shrink-0" />
                <span className="line-clamp-1">{ticket.venue}</span>
              </div>
            </div>
          </div>
        </div>

        {/* 3. Footer nút bấm cố định dưới đáy */}
        <div className="border-t border-border bg-card p-3.5 shrink-0 flex gap-2">
          <Button
            variant="outline"
            className="flex-1 text-xs"
            onClick={handleAddToGoogleCalendar}
          >
            <Calendar className="size-3.5 mr-1" />
            Lưu vào Google Calendar
            <ExternalLink className="size-3 ml-1 opacity-60" />
          </Button>

          <Button
            variant="default"
            className="flex-1 text-xs font-semibold"
            onClick={() => onOpenChange(false)}
          >
            Đóng
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
