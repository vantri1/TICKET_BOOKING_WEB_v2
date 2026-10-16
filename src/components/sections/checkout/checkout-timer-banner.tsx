"use client";

import { useEffect, useState } from "react";
import { Clock, AlertTriangle } from "lucide-react";

interface CheckoutTimerBannerProps {
  initialSeconds?: number;
  onExpire?: () => void;
}

export function CheckoutTimerBanner({
  initialSeconds = 600, // 10 phút
  onExpire,
}: CheckoutTimerBannerProps) {
  const [timeLeft, setTimeLeft] = useState(initialSeconds);

  useEffect(() => {
    // Tính toán mốc kết thúc bên trong Effect để đảm bảo độ thuần khiết của React 19
    const endTime = Date.now() + initialSeconds * 1000;

    const checkTimer = () => {
      const remaining = Math.max(0, Math.round((endTime - Date.now()) / 1000));
      setTimeLeft(remaining);

      if (remaining <= 0) {
        clearInterval(timer);
        onExpire?.();
      }
    };

    checkTimer();
    const timer = setInterval(checkTimer, 1000);

    return () => clearInterval(timer);
  }, [initialSeconds, onExpire]);

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const isUrgent = timeLeft > 0 && timeLeft < 120; // Dưới 2 phút

  return (
    <div
      role="timer"
      aria-live="polite"
      className={`flex flex-col gap-3 rounded-xl border p-3.5 transition-colors sm:flex-row sm:items-center sm:justify-between sm:p-4 ${
        timeLeft === 0
          ? "border-destructive/60 bg-destructive/15 text-destructive"
          : isUrgent
            ? "border-destructive/40 bg-destructive/10 text-destructive"
            : "border-primary/30 bg-primary/5 text-foreground"
      }`}
    >
      <div className="flex items-start gap-2.5 sm:items-center">
        {isUrgent || timeLeft === 0 ? (
          <AlertTriangle
            className={`size-4.5 shrink-0 mt-0.5 sm:mt-0 ${timeLeft > 0 ? "animate-pulse" : ""} text-destructive`}
          />
        ) : (
          <Clock className="size-4.5 shrink-0 mt-0.5 sm:mt-0 text-primary" />
        )}
        <div className="text-xs sm:text-sm font-medium leading-relaxed">
          {timeLeft > 0 ? (
            <span>
              Vé của bạn đang được tạm giữ. Vui lòng hoàn tất thanh toán trước
              khi hết hạn.
            </span>
          ) : (
            <span className="font-bold text-destructive">
              Phiên giữ vé đã hết hạn! Vui lòng quay lại sự kiện để chọn lại vé.
            </span>
          )}
        </div>
      </div>

      <div className="flex shrink-0 items-center justify-between border-t border-border/30 pt-2.5 sm:border-t-0 sm:pt-0 sm:flex-col sm:items-end">
        <div className="text-[11px] sm:text-xs uppercase font-semibold text-muted-foreground">
          Thời gian giữ vé
        </div>
        <time
          dateTime={`PT${minutes}M${seconds}S`}
          className={`font-mono text-base sm:text-lg font-bold tracking-wider ${
            isUrgent || timeLeft === 0 ? "text-destructive" : "text-primary"
          }`}
        >
          {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
        </time>
      </div>
    </div>
  );
}
