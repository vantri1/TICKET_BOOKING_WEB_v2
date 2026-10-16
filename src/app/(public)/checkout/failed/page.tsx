"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import Link from "next/link";
import { AlertTriangle, RotateCcw, Home } from "lucide-react";
import { cn } from "cn";

import { Container } from "@/components/layout/container";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

function FailedContent() {
  const searchParams = useSearchParams();
  const eventId = searchParams.get("eventId") || "monsoon-music-fest-2024";
  const reason = searchParams.get("reason");

  const errorCode =
    reason === "timeout"
      ? "ERR_TICKET_HOLD_TIMEOUT"
      : reason === "cancelled"
        ? "ERR_PAYMENT_USER_CANCELLED"
        : "ERR_PAYMENT_TRANSACTION_FAILED";

  const errorMessage =
    reason === "timeout"
      ? "Thời gian giữ vé 10 phút của bạn đã hết hạn trước khi giao dịch được xác nhận."
      : reason === "cancelled"
        ? "Giao dịch đã được hủy theo thao tác của người dùng."
        : "Không thể kết nối hoặc xác thực giao dịch với cổng thanh toán.";

  return (
    <section
      className="w-full py-12 md:py-20"
      aria-labelledby="failed-page-title"
    >
      <Container>
        <div className="mx-auto max-w-md text-center">
          <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-destructive/10 text-destructive">
            <AlertTriangle className="size-8" />
          </div>

          <h1
            id="failed-page-title"
            className="text-2xl font-bold tracking-tight text-foreground md:text-3xl"
          >
            Thanh toán chưa hoàn tất
          </h1>

          <p className="mt-2 text-sm text-muted-foreground">{errorMessage}</p>

          <Card className="mt-6 border-border text-left text-xs">
            <CardContent className="space-y-3 p-4">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Mã phản hồi lỗi:</span>
                <span className="font-mono font-semibold text-destructive">
                  {errorCode}
                </span>
              </div>

              <div className="flex items-center justify-between border-t border-border/40 pt-2.5">
                <span className="text-muted-foreground">Hỗ trợ CSKH:</span>
                <span className="font-medium text-foreground">
                  support@ticketbooking.vn
                </span>
              </div>
            </CardContent>
          </Card>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link
              href={`/checkout?eventId=${eventId}`}
              className={cn(
                buttonVariants({ size: "lg" }),
                "w-full sm:flex-1 font-bold",
              )}
            >
              <RotateCcw className="mr-2 size-4" />
              <span>Thử thanh toán lại</span>
            </Link>

            <Link
              href="/"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "w-full sm:flex-1 font-semibold",
              )}
            >
              <Home className="mr-2 size-4" />
              <span>Về trang chủ</span>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default function CheckoutFailedPage() {
  return (
    <Suspense
      fallback={
        <div className="py-20 text-center font-medium">Đang tải...</div>
      }
    >
      <FailedContent />
    </Suspense>
  );
}
