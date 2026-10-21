"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  CalendarDays,
  MapPin,
  Calendar,
  User,
  Armchair,
  DoorOpen,
  Receipt,
  Users,
  Sparkles,
  ArrowLeft,
  Printer,
  ShieldCheck,
  ShieldAlert,
  Shirt,
  Clock,
  PhoneCall,
} from "lucide-react";
import { cn } from "cn";

import { Button, buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { TicketItem } from "@/data/tickets";
import { Separator } from "@base-ui/react";

interface TicketDetailViewProps {
  ticket: TicketItem;
}

export function TicketDetailView({ ticket }: TicketDetailViewProps) {
  const totalSubTickets = ticket.subTickets.length;

  // Nếu mua nhiều vé: mặc định chọn "all" (Mã nhóm), 1 vé: chọn vé 0
  const [activeTab, setActiveTab] = useState<"all" | number>(
    totalSubTickets > 1 ? "all" : 0,
  );

  const isGroupMode = activeTab === "all";
  const currentSub = isGroupMode
    ? null
    : ticket.subTickets[activeTab] || ticket.subTickets[0];

  // Thêm vào Google Calendar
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
    <div className="space-y-6">
      {/* 1. Thanh điều hướng trên cùng (Không in khi bấm Print) */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 print:hidden">
        <Link
          href="/my-tickets"
          className={cn(
            buttonVariants({ variant: "ghost", size: "sm" }),
            "gap-1.5 text-xs text-muted-foreground hover:text-foreground",
          )}
        >
          <ArrowLeft className="size-4" />
          Quay lại danh sách vé
        </Link>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => window.print()}
            className="text-xs"
          >
            <Printer className="size-3.5 mr-1.5" />
            In vé / PDF
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={handleAddToGoogleCalendar}
            className="text-xs"
          >
            <Calendar className="size-3.5 mr-1.5" />
            Lưu Google Calendar
          </Button>
        </div>
      </div>

      {/* 2. Khung thẻ vé Digital Pass nguyên khối */}
      <div className="overflow-hidden rounded-2xl border border-border/80 bg-card">
        {/* Banner sự kiện */}
        <div className="relative h-48 sm:h-56 w-full overflow-hidden bg-muted">
          <Image
            src={ticket.eventImage}
            alt={ticket.eventTitle}
            fill
            sizes="(max-width: 768px) 100vw, 768px"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/30 to-transparent" />

          {/* Badge thể loại & Mã đơn */}
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
            <Badge
              variant="secondary"
              className="border rounded-xs border-border/40 bg-background/80 font-semibold backdrop-blur-md text-[11px]"
            >
              {ticket.category}
            </Badge>

            <span className="rounded-md bg-black/60 px-2.5 py-1 text-xs font-mono text-white backdrop-blur-md">
              Đơn #{ticket.orderId}
            </span>
          </div>

          {/* Tiêu đề nằm nổi trên banner */}
          <div className="absolute bottom-4 left-4 right-4 text-white">
            <h1 className="text-lg sm:text-xl md:text-2xl font-bold leading-snug drop-shadow-xs">
              {ticket.eventTitle}
            </h1>
          </div>
        </div>

        {/* Nội dung chi tiết vé */}
        <div className="p-5 sm:p-6 space-y-6">
          {/* Bộ chọn chế độ xuất trình vé khi mua nhiều vé (Ẩn khi in) */}
          {totalSubTickets > 1 && (
            <div className="pb-3 print:hidden">
              <p className="text-xs font-medium text-muted-foreground mb-2 flex items-center gap-1.5">
                <Users className="size-3.5 text-primary" />
                Chế độ xuất trình vé tại cổng:
              </p>
              <div className="flex flex-wrap gap-2">
                <Button
                  variant={isGroupMode ? "default" : "outline"}
                  size="sm"
                  onClick={() => setActiveTab("all")}
                  className="text-xs font-bold"
                >
                  <Sparkles className="size-3 mr-1" />
                  Quét cả nhóm ({totalSubTickets} vé)
                </Button>

                {ticket.subTickets.map((sub, idx) => (
                  <Button
                    key={sub.ticketCode}
                    variant={activeTab === idx ? "default" : "outline"}
                    size="sm"
                    onClick={() => setActiveTab(idx)}
                    className="text-xs"
                  >
                    Vé {idx + 1}: {sub.attendeeName}
                  </Button>
                ))}
              </div>
            </div>
          )}

          <Separator className="border-t border-dashed border-border/70 bg-transparent" />

          {/* Khung Mã QR lớn phục vụ quét tại cổng */}
          <div className="flex flex-col items-center py-2 text-center">
            {/* Box chứa QR nền trắng tương phản cao */}
            <div className="rounded-2xl bg-white p-4 border border-border/40">
              <svg
                className="size-52 sm:size-56 text-black"
                viewBox="0 0 100 100"
                fill="currentColor"
                xmlns="http://www.w3.org/2000/svg"
                aria-label="Mã QR check-in"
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
            {/* Mã vé & Chỉ dẫn */}
            <div className="mt-4 space-y-1">
              <span className="font-mono text-lg font-black tracking-widest text-foreground">
                {isGroupMode
                  ? `MÃ NHÓM: #${ticket.orderId}`
                  : currentSub?.ticketCode}
              </span>
              <p className="text-xs text-muted-foreground flex items-center justify-center gap-1.5">
                <ShieldCheck className="size-4 text-emerald-500" />
                {isGroupMode
                  ? `Quét 1 mã này để duyệt vào cổng cho cả ${totalSubTickets} khách`
                  : `Mã vé hợp lệ dành riêng cho ${currentSub?.attendeeName}`}
              </p>
            </div>
          </div>

          <Separator className="border-t border-dashed border-border/70 bg-transparent" />

          {/* ═══ BẢNG THÔNG TIN CHI TIẾT ĐỒNG BỘ 100% ═══ */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            {/* Ô 1: Người tham dự */}
            <div>
              <span className="text-xs text-muted-foreground flex items-center gap-1.5">
                {isGroupMode ? (
                  <Users className="size-3.5 text-primary" />
                ) : (
                  <User className="size-3.5 text-primary" />
                )}
                {isGroupMode
                  ? `Khách tham dự (${totalSubTickets} người)`
                  : "Người tham dự"}
              </span>
              <span className="font-semibold text-foreground mt-1 block truncate">
                {isGroupMode
                  ? ticket.subTickets.map((s) => s.attendeeName).join(", ")
                  : currentSub?.attendeeName}
              </span>
            </div>

            {/* Ô 2: Hạng vé */}
            <div>
              <span className="text-xs text-muted-foreground flex items-center gap-1.5">
                <Armchair className="size-3.5 text-primary" />
                Hạng vé
              </span>
              <span className="font-semibold text-primary mt-1 block truncate">
                {isGroupMode
                  ? ticket.subTickets[0]?.tierName
                  : currentSub?.tierName}
              </span>
            </div>

            {/* Ô 3: Cổng vào */}
            <div>
              <span className="text-xs text-muted-foreground flex items-center gap-1.5">
                <DoorOpen className="size-3.5 text-primary" />
                Cổng vào
              </span>
              <span className="font-medium text-foreground mt-1 block">
                {isGroupMode
                  ? ticket.subTickets[0]?.gate || "Cổng chính"
                  : currentSub?.gate || "Cổng chính"}
              </span>
            </div>

            {/* Ô 4: Chi phí / Giá vé */}
            <div>
              <span className="text-xs text-muted-foreground flex items-center gap-1.5">
                <Receipt className="size-3.5 text-primary" />
                {isGroupMode ? "Tổng thanh toán" : "Giá vé"}
              </span>
              <span className="font-bold text-foreground mt-1 block">
                {isGroupMode ? ticket.totalPrice : currentSub?.price}
              </span>
            </div>

            {/* Ô 5 (Hàng ngang dài): Vị trí chỗ ngồi */}
            <div className="sm:col-span-2 border-t border-border/50 pt-3">
              <span className="text-xs text-muted-foreground flex items-center gap-1.5">
                <Armchair className="size-3.5 text-primary" />
                Vị trí chỗ ngồi
              </span>
              <span className="font-medium text-foreground mt-1 block">
                {isGroupMode
                  ? ticket.subTickets.map((s) => s.seatInfo).join(" • ")
                  : currentSub?.seatInfo}
              </span>
            </div>

            {/* Ô 6 (Hàng ngang dài): Thời gian & Địa điểm */}
            <div className="sm:col-span-2 border-t border-border/50 pt-3 space-y-1.5">
              <div className="flex items-center gap-2 text-foreground font-medium">
                <CalendarDays className="size-4 text-primary shrink-0" />
                <span>
                  {ticket.date} • {ticket.time}
                </span>
              </div>
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="size-4 text-primary shrink-0" />
                <span>
                  {ticket.venue} ({ticket.location})
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* 3. Quy Định & Hướng Dẫn Vào Cửa (House Rules) */}
      <div className="rounded-2xl border border-border/80 bg-card p-5 sm:p-6 space-y-4">
        <h2 className="font-bold uppercase tracking-wider text-xs text-foreground flex items-center gap-2">
          <span>Quy định & Hướng dẫn vào cửa</span>
        </h2>
        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-muted-foreground">
          <li className="flex items-start gap-3">
            <div className="size-8 rounded-lg bg-muted flex items-center justify-center shrink-0 mt-0.5 border border-border/40 text-primary">
              <Shirt className="size-4" />
            </div>
            <div>
              <p className="font-semibold text-foreground">
                Trang phục (Dress Code)
              </p>
              <p className="mt-0.5 leading-relaxed">
                Trang phục lịch sự, trang trọng (Formal / Smart Casual). Không
                đi dép lê hoặc mặc quần ngắn.
              </p>
            </div>
          </li>
          <li className="flex items-start gap-3">
            <div className="size-8 rounded-lg bg-muted flex items-center justify-center shrink-0 mt-0.5 border border-border/40 text-primary">
              <Clock className="size-4" />
            </div>
            <div>
              <p className="font-semibold text-foreground">Thời gian có mặt</p>
              <p className="mt-0.5 leading-relaxed">
                Vui lòng có mặt trước giờ biểu diễn tối thiểu 30 phút. Cổng khán
                phòng sẽ đóng chính xác khi chương trình bắt đầu.
              </p>
            </div>
          </li>
          <li className="flex items-start gap-3">
            <div className="size-8 rounded-lg bg-muted flex items-center justify-center shrink-0 mt-0.5 border border-border/40 text-primary">
              <ShieldCheck className="size-4" />
            </div>
            <div>
              <p className="font-semibold text-foreground">
                Xác thực danh tính & Check-in
              </p>
              <p className="mt-0.5 leading-relaxed">
                Xuất trình mã QR trên màn hình điện thoại hoặc bản in. Mang theo
                CCCD nếu ban tổ chức yêu cầu đối soát danh tính.
              </p>
            </div>
          </li>
          <li className="flex items-start gap-3">
            <div className="size-8 rounded-lg bg-muted flex items-center justify-center shrink-0 mt-0.5 border border-border/40 text-primary">
              <Sparkles className="size-4" />
            </div>
            <div>
              <p className="font-semibold text-foreground">
                Quy chế an ninh sự kiện
              </p>
              <p className="mt-0.5 leading-relaxed">
                Nghiêm cấm mang vũ khí, chất cháy nổ và thiết bị ghi hình chuyên
                nghiệp vào khán phòng biểu diễn.
              </p>
            </div>
          </li>
        </ul>
      </div>
      {/* 4. Khối Hỗ Trợ Khẩn Cấp Tại Sự Kiện */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-4 rounded-xl border border-border bg-muted/20 text-xs">
        <div className="flex items-center gap-3">
          <div className="size-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0 text-primary">
            <PhoneCall className="size-4" />
          </div>
          <div>
            <p className="font-bold text-foreground">Cần hỗ trợ tại sự kiện?</p>
            <p className="text-muted-foreground">
              Đội ngũ kỹ thuật & soát vé TicketLuxe luôn túc trực 24/7
            </p>
          </div>
        </div>
        <a
          href="tel:18008899"
          className={cn(
            buttonVariants({ variant: "outline", size: "sm" }),
            "text-xs font-semibold shrink-0",
          )}
        >
          Hotline: 1800 8899
        </a>
      </div>
    </div>
  );
}
