"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import type { EventItem } from "@/data/events";

interface MobileTicketBarProps {
  event: EventItem;
}

export function MobileTicketBar({ event }: MobileTicketBarProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToBooking = () => {
    const target = document.getElementById("ticket-booking-title");
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div
      aria-hidden={!isVisible}
      className={`fixed bottom-0 left-0 right-0 z-40 flex items-center justify-between border-t border-border bg-background/90 px-4 py-3 backdrop-blur-lg transition-all duration-300 ease-in-out lg:hidden ${
        isVisible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-full opacity-0"
      }`}
    >
      <div>
        <div className="text-xs text-muted-foreground">Giá vé từ</div>
        <div className="text-base font-bold text-foreground">
          {event.price || "1.200.000đ"}
        </div>
      </div>

      {/* Dùng trực tiếp Button với onClick, giải quyết triệt để lỗi Interactive Nesting */}
      <Button size="lg" onClick={scrollToBooking} className="px-6 font-bold">
        Chọn vé ngay
      </Button>
    </div>
  );
}
