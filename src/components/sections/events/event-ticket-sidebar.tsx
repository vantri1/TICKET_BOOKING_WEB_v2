"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { EventItem } from "@/data/events";

interface EventTicketSidebarProps {
  event: EventItem;
}

interface TicketTier {
  id: string;
  name: string;
  description: string;
  price: number;
  status: "available" | "low_stock" | "sold_out";
  statusText: string;
  isPopular?: boolean;
}

// Cấu hình danh sách hạng vé (Data-driven, dễ mở rộng)
const DEFAULT_TICKET_TIERS: TicketTier[] = [
  {
    id: "standard",
    name: "Phổ thông",
    description: "Khu vực khán đài chung, góc nhìn toàn cảnh",
    price: 1200000,
    status: "low_stock",
    statusText: "Sắp hết vé",
  },
  {
    id: "vip",
    name: "VIP",
    description: "Khu vực sát sân khấu, lối check-in riêng biệt",
    price: 2500000,
    status: "available",
    statusText: "Còn vé",
    isPopular: true,
  },
  {
    id: "vvip",
    name: "VVIP Lounge",
    description: "Ghế sofa riêng, phục vụ cocktail và tiệc nhẹ",
    price: 5000000,
    status: "available",
    statusText: "Còn vé",
  },
];

export function EventTicketSidebar({ event }: EventTicketSidebarProps) {
  const router = useRouter();
  const [quantities, setQuantities] = useState<Record<string, number>>({
    standard: 0,
    vip: 0,
    vvip: 0,
  });

  const updateQuantity = (tierId: string, delta: number) => {
    setQuantities((prev) => {
      const current = prev[tierId] || 0;
      const next = current + delta;
      if (next < 0 || next > 10) return prev;
      return { ...prev, [tierId]: next };
    });
  };

  const totalTickets = Object.values(quantities).reduce((sum, q) => sum + q, 0);
  const totalPrice = DEFAULT_TICKET_TIERS.reduce(
    (sum, tier) => sum + (quantities[tier.id] || 0) * tier.price,
    0,
  );

  // Điều hướng sang trang Checkout kèm thông tin vé đã chọn
  const handleCheckout = () => {
    if (totalTickets === 0) return;
    const params = new URLSearchParams();
    params.set("eventId", event.id);
    Object.entries(quantities).forEach(([tierId, qty]) => {
      if (qty > 0) {
        params.set(tierId, qty.toString());
      }
    });
    router.push(`/checkout?${params.toString()}`);
  };

  return (
    <aside
      aria-labelledby="ticket-booking-title"
      className="w-full lg:col-span-4"
    >
      <div className="sticky top-28 border-t border-border pt-8 lg:border-t-0 lg:border-l lg:p-8 backdrop-blur-md">
        <h2
          id="ticket-booking-title"
          className="text-xl font-bold tracking-tight text-foreground md:text-2xl"
        >
          Chọn hạng vé
        </h2>
        {/* Danh sách các hạng vé */}
        <div className="mt-6 space-y-4">
          {DEFAULT_TICKET_TIERS.map((tier) => {
            const count = quantities[tier.id] || 0;
            const isSelected = count > 0;

            return (
              <div
                key={tier.id}
                className={`relative overflow-hidden rounded-xl border px-4 py-6 transition-all ${
                  tier.isPopular
                    ? "border-primary bg-background"
                    : isSelected
                      ? "border-primary/60 bg-muted/30"
                      : "border-border bg-muted/20 hover:border-border/80"
                }`}
              >
                {/* Badge nổi bật */}
                {tier.isPopular && (
                  <div className="absolute right-0 top-0 rounded-bl-lg bg-primary px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary-foreground">
                    Phổ biến nhất
                  </div>
                )}

                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-base font-bold text-foreground">
                      {tier.name}
                    </h3>
                    <p className="text-xs text-muted-foreground">
                      {tier.description}
                    </p>
                  </div>
                  <div className="text-base font-bold text-foreground">
                    {tier.price.toLocaleString("vi-VN")}đ
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-border/40 pt-3">
                  <span
                    className={`text-xs font-semibold ${
                      tier.status === "low_stock"
                        ? "text-destructive"
                        : "text-muted-foreground"
                    }`}
                  >
                    {tier.statusText}
                  </span>

                  {/* Bộ đếm số lượng */}
                  <div className="flex items-center gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      size="icon-xs"
                      disabled={count <= 0}
                      onClick={() => updateQuantity(tier.id, -1)}
                      aria-label={`Giảm số lượng vé ${tier.name}`}
                    >
                      <Minus className="size-3" />
                    </Button>
                    <span
                      className="w-5 text-center text-sm font-bold text-foreground"
                      aria-live="polite"
                    >
                      {count}
                    </span>
                    <Button
                      type="button"
                      variant="outline"
                      size="icon-xs"
                      disabled={count >= 10}
                      onClick={() => updateQuantity(tier.id, 1)}
                      aria-label={`Tăng số lượng vé ${tier.name}`}
                    >
                      <Plus className="size-3" />
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Tổng tiền & Nút Đặt vé */}
        <div className="mt-6 border-t border-border pt-6">
          {totalTickets > 0 ? (
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm font-semibold text-muted-foreground">
                Tổng ({totalTickets} vé):
              </span>
              <span className="text-xl font-bold text-primary">
                {totalPrice.toLocaleString("vi-VN")}đ
              </span>
            </div>
          ) : (
            <p className="mb-4 text-center text-xs text-muted-foreground">
              Vui lòng chọn số lượng vé để tiếp tục thanh toán.
            </p>
          )}

          <Button
            size="lg"
            className="w-full py-6 text-base font-bold"
            disabled={totalTickets === 0}
            onClick={handleCheckout}
          >
            {totalTickets > 0 ? "Tiến hành thanh toán" : "Vui lòng chọn vé"}
          </Button>
        </div>
      </div>
    </aside>
  );
}
