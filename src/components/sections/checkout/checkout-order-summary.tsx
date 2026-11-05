"use client";

import { useState } from "react";
import Image from "next/image";
import { CalendarDays, MapPin, Tag, Lock, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import type { EventItem } from "@/data/events";

export interface SelectedTicketItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

interface CheckoutOrderSummaryProps {
  event: EventItem;
  selectedTickets: SelectedTicketItem[];
  isExpired?: boolean;
  isSubmitting?: boolean;
  onSubmitPayment: () => void;
}

export function CheckoutOrderSummary({
  event,
  selectedTickets,
  isExpired = false,
  isSubmitting = false,
  onSubmitPayment,
}: CheckoutOrderSummaryProps) {
  const [showPromoInput, setShowPromoInput] = useState(false);
  const [promoCode, setPromoCode] = useState("");
  const [appliedDiscount, setAppliedDiscount] = useState<number>(0);
  const [promoError, setPromoError] = useState("");
  const [promoSuccess, setPromoSuccess] = useState("");

  const subtotal = selectedTickets.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const handleApplyPromo = () => {
    setPromoError("");
    setPromoSuccess("");

    const code = promoCode.trim().toUpperCase();
    if (!code) {
      setPromoError("Vui lòng nhập mã");
      return;
    }

    if (code === "VIP2024") {
      setAppliedDiscount(200000);
      setPromoSuccess("Đã giảm 200.000đ");
    } else if (code === "FLASH10") {
      setAppliedDiscount(Math.round(subtotal * 0.1));
      setPromoSuccess("Đã giảm 10%");
    } else {
      setPromoError("Mã không hợp lệ");
    }
  };

  const finalTotal = Math.max(0, subtotal - appliedDiscount);

  return (
    <aside
      aria-labelledby="order-summary-heading"
      className="w-full lg:col-span-5"
    >
      <div className="sticky top-24 rounded-xl border border-border bg-card/40 p-6 backdrop-blur-md md:p-8">
        <h2
          id="order-summary-heading"
          className="text-lg font-bold text-foreground md:text-xl pb-4 border-b border-border/50"
        >
          Tóm tắt đơn hàng
        </h2>

        {/* 1. Thông tin sự kiện */}
        <div className="mt-5 flex gap-3.5">
          <div className="relative size-16 shrink-0 overflow-hidden rounded-lg bg-muted">
            <Image
              src={event.image}
              alt={event.title}
              fill
              sizes="64px"
              className="object-cover"
            />
          </div>
          <div className="flex flex-1 flex-col justify-center">
            <h3 className="line-clamp-1 text-sm font-bold text-foreground">
              {event.title}
            </h3>
            <div className="mt-1 flex items-center gap-1.5 text-xs text-primary font-medium">
              <CalendarDays className="size-3 shrink-0" />
              <time dateTime={event.dateIso}>{event.date}</time>
            </div>
            <div className="mt-0.5 flex items-center gap-1.5 text-xs text-muted-foreground">
              <MapPin className="size-3 shrink-0" />
              <span className="truncate">{event.location}</span>
            </div>
          </div>
        </div>

        <Separator className="my-5" />

        {/* 2. Danh sách vé đã chọn (Gọn gàng) */}
        <div className="mt-5 space-y-2.5 pt-4">
          {selectedTickets.map((ticket) => (
            <div
              key={ticket.id}
              className="flex items-center justify-between text-sm"
            >
              <span className="text-foreground">
                {ticket.name}{" "}
                <span className="text-xs text-muted-foreground">
                  × {ticket.quantity}
                </span>
              </span>
              <span className="font-semibold text-foreground">
                {(ticket.price * ticket.quantity).toLocaleString("vi-VN")}đ
              </span>
            </div>
          ))}
        </div>

        {/* 3. Ô nhập mã giảm giá thu gọn (Collapsible Promo) */}
        <div className="mt-4 pt-3">
          {!showPromoInput && appliedDiscount === 0 ? (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setShowPromoInput(true)}
              className="h-auto p-0 text-xs font-semibold text-primary hover:text-primary hover:bg-transparent hover:underline"
            >
              <Tag className="size-3.5 mr-1.5" />
              Bạn có mã giảm giá?
            </Button>
          ) : (
            <div className="space-y-2">
              <div className="flex gap-2">
                <Input
                  value={promoCode}
                  onChange={(e) => setPromoCode(e.target.value)}
                  placeholder="Nhập mã (VD: VIP2024)"
                  className="h-8 text-xs uppercase"
                  disabled={appliedDiscount > 0 || isExpired}
                />
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={handleApplyPromo}
                  disabled={
                    !promoCode.trim() || appliedDiscount > 0 || isExpired
                  }
                  className="text-xs font-semibold"
                >
                  Áp dụng
                </Button>
              </div>

              {promoSuccess && (
                <div className="flex items-center gap-1 text-xs text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="size-3 shrink-0" />
                  <span>{promoSuccess}</span>
                </div>
              )}
              {promoError && (
                <p className="text-xs text-destructive">{promoError}</p>
              )}
            </div>
          )}
        </div>

        <Separator className="my-5" />

        {/* 4. Tổng thanh toán */}
        <div className="space-y-2 text-sm">
          <div className="flex justify-between text-muted-foreground">
            <span>Tạm tính</span>
            <span className="text-foreground font-medium">
              {subtotal.toLocaleString("vi-VN")}đ
            </span>
          </div>
          {appliedDiscount > 0 && (
            <div className="flex justify-between text-emerald-600 dark:text-emerald-400">
              <span>Giảm giá</span>
              <span className="font-semibold">
                -{appliedDiscount.toLocaleString("vi-VN")}đ
              </span>
            </div>
          )}
          <div className="flex justify-between items-baseline pt-2 text-base font-bold text-foreground">
            <span>Tổng cộng</span>
            <span className="text-xl font-bold text-primary">
              {finalTotal.toLocaleString("vi-VN")}đ
            </span>
          </div>
        </div>

        {/* 5. Nút CTA */}
        <div className="mt-5">
          <Button
            size="lg"
            className="w-full py-6 text-base font-bold"
            disabled={isExpired || isSubmitting}
            onClick={onSubmitPayment}
          >
            <Lock className="mr-2 size-4" />
            {isSubmitting ? "Đang xử lý..." : "Thanh toán ngay"}
          </Button>

          {/* 6. ĐIỀU KHOẢN CHÍNH SÁCH ĐẶT NGAY DƯỚI NÚT BẤM */}
          <p className="mt-3 text-center text-[11px] leading-relaxed text-muted-foreground">
            Bằng việc nhấn thanh toán, bạn đồng ý với{" "}
            <a href="#" className="underline hover:text-foreground">
              Điều khoản dịch vụ
            </a>{" "}
            và{" "}
            <a href="#" className="underline hover:text-foreground">
              Chính sách hoàn vé
            </a>{" "}
            của chúng tôi.
          </p>
        </div>
      </div>
    </aside>
  );
}
