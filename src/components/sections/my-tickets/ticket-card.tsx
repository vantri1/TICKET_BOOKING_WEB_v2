"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CalendarDays, MapPin, QrCode, ArrowUpRight } from "lucide-react";
import { cn } from "cn";

import { Button, buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { TicketItem } from "@/data/tickets";
import { TicketQrDialog } from "./ticket-qr-dialog";

interface TicketCardProps {
  ticket: TicketItem;
}

export function TicketCard({ ticket }: TicketCardProps) {
  const [isQrOpen, setIsQrOpen] = useState(false);

  const isPast = ticket.status === "past";
  const isCancelled = ticket.status === "cancelled";
  const ticketCount = ticket.subTickets.length;

  return (
    <>
      <article
        className={cn(
          "flex flex-col lg:flex-row overflow-hidden rounded-xl border border-border/80 bg-card transition-colors hover:border-border",
          isCancelled && "opacity-60",
        )}
      >
        {/* 1. Thumbnail sự kiện sạch sẽ, không che khuất poster */}
        <div className="relative h-44 sm:h-48 lg:h-auto lg:w-60 shrink-0 overflow-hidden bg-muted">
          <Image
            src={ticket.eventImage}
            alt={ticket.eventTitle}
            fill
            sizes="(max-width: 1024px) 100vw, 240px"
            className="object-cover transition-transform duration-500 hover:scale-105"
          />

          {/* Badge Thể loại đồng bộ chuẩn event-card.tsx */}
          <div className="absolute top-3 left-3 z-10">
            <Badge
              variant="secondary"
              className="border rounded-xs border-border/40 bg-background/80 font-semibold backdrop-blur-md text-[11px]"
            >
              {ticket.category}
            </Badge>
          </div>
        </div>

        {/* 2. Cột thông tin sự kiện phân tầng Header - Body */}
        <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
          <div className="space-y-3">
            {/* Tầng trên: Ngày giờ & Mã đơn + Đường gạch ngang phân cách */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/70 pb-3">
              {/* Ngày giờ nổi bật thu hút ánh nhìn đầu tiên */}
              <div className="flex items-center gap-1.5 text-xs font-bold text-primary">
                <CalendarDays className="size-4 shrink-0 text-primary" />
                <time dateTime={ticket.dateIso}>
                  {ticket.date} • {ticket.time}
                </time>
              </div>

              {/* Mã đơn hàng & Trạng thái phụ nếu có */}
              <div className="flex items-center gap-2 text-xs">
                <span className="font-mono text-muted-foreground">
                  #{ticket.orderId}
                </span>

                {isPast && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-muted px-2 py-0.5 text-[11px] font-medium text-muted-foreground border border-border">
                    Đã kết thúc
                  </span>
                )}
                {isCancelled && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-destructive/10 px-2 py-0.5 text-[11px] font-medium text-destructive border border-destructive/20">
                    Đã hủy vé
                  </span>
                )}
              </div>
            </div>

            {/* Tầng dưới: Tiêu đề sự kiện & Địa điểm */}
            <div className="space-y-1.5">
              <h3 className="text-base sm:text-lg font-bold text-foreground leading-snug line-clamp-2 hover:text-primary transition-colors">
                <Link href={`/events/${ticket.eventId}`}>
                  {ticket.eventTitle}
                </Link>
              </h3>

              <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <MapPin className="size-3.5 text-primary shrink-0" />
                <span className="line-clamp-1">{ticket.venue}</span>
              </div>
            </div>
          </div>
        </div>

        {/* 3. Cột Thao tác bên phải */}
        <div className="flex flex-row lg:flex-col justify-between lg:justify-center items-center lg:items-end gap-3 border-t lg:border-t-0 lg:border-l border-border/60 bg-muted/10 p-4 sm:p-5 lg:w-56 shrink-0">
          <div className="text-left lg:text-right">
            <span className="block text-[11px] text-muted-foreground">
              Tổng tiền
            </span>
            <span className="text-base sm:text-lg font-bold text-foreground">
              {ticket.totalPrice}
            </span>
          </div>

          <div className="flex flex-col gap-2 w-full max-w-50 lg:max-w-none">
            <Button
              size="sm"
              disabled={isCancelled}
              onClick={() => setIsQrOpen(true)}
              className="w-full font-semibold text-xs"
            >
              <QrCode className="size-3.5 mr-1.5" />
              {ticketCount > 1 ? `Xem ${ticketCount} vé` : "Xem vé vào cổng"}
            </Button>

            <Link
              href={`/events/${ticket.eventId}`}
              className={cn(
                buttonVariants({ variant: "outline", size: "sm" }),
                "w-full text-xs font-medium text-muted-foreground hover:text-foreground",
              )}
            >
              Chi tiết sự kiện
              <ArrowUpRight className="size-3 ml-1" />
            </Link>
          </div>
        </div>
      </article>

      {/* Modal QR Code */}
      <TicketQrDialog
        ticket={ticket}
        isOpen={isQrOpen}
        onOpenChange={setIsQrOpen}
      />
    </>
  );
}
