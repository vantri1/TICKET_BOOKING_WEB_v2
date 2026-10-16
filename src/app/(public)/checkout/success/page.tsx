"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  CalendarDays,
  MapPin,
  Mail,
  Ticket,
  Home,
  User,
  Phone,
} from "lucide-react";
import { cn } from "cn";

import { Container } from "@/components/layout/container";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { getEventById } from "@/data/events";

function SuccessContent() {
  const searchParams = useSearchParams();

  const eventId = searchParams.get("eventId") || "monsoon-music-fest-2024";
  const orderId = searchParams.get("orderId") || "TB-894210";
  const customerName = searchParams.get("name") || "Quý khách";
  const customerEmail = searchParams.get("email") || "khachhang@example.com";
  const customerPhone = searchParams.get("phone") || "090 123 4567";
  const paymentMethod = (searchParams.get("payment") || "vietqr").toUpperCase();
  const totalAmount = parseInt(searchParams.get("total") || "0", 10);

  const standardQty = parseInt(searchParams.get("standard") || "0", 10);
  const vipQty = parseInt(searchParams.get("vip") || "0", 10);
  const vvipQty = parseInt(searchParams.get("vvip") || "0", 10);

  const event =
    getEventById(eventId) || getEventById("monsoon-music-fest-2024")!;

  const now = new Date();
  const orderDate = now.toLocaleDateString("vi-VN", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
  const isoDate = now.toISOString();

  return (
    <section
      className="w-full py-10 md:py-16"
      aria-labelledby="success-page-title"
    >
      <Container>
        <div className="mx-auto max-w-2xl">
          {/* Header Thông báo thành công */}
          <div className="text-center">
            <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-500">
              <CheckCircle2 className="size-8" />
            </div>
            <h1
              id="success-page-title"
              className="text-2xl font-bold tracking-tight text-foreground md:text-3xl"
            >
              Cảm ơn bạn đã đặt vé!
            </h1>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Thanh toán thành công. Đơn hàng của bạn đã được ghi nhận trên hệ
              thống.
            </p>
          </div>

          {/* Card Hóa đơn */}
          <Card className="mt-8 overflow-hidden border-border pt-0">
            {/* 1. Ảnh banner sự kiện chiều cao thấp ở đỉnh Card */}
            <div className="relative h-28 w-full bg-muted">
              <Image
                src={event.image}
                alt={event.title}
                fill
                sizes="(max-width: 768px) 100vw, 672px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/85 via-black/25 to-transparent" />
              <div className="absolute bottom-3 left-5 right-5">
                <Badge
                  variant="secondary"
                  className="mb-1 text-[10px] font-bold"
                >
                  {event.category}
                </Badge>
                <h2 className="line-clamp-1 text-base font-bold text-white">
                  {event.title}
                </h2>
              </div>
            </div>

            {/* 2. Header Hóa đơn: Mã đơn hàng & Ngày đặt */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/60 p-5 md:p-6">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Mã đơn hàng
                </span>
                <div className="font-mono text-base font-bold text-foreground">
                  #{orderId}
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-right text-xs">
                  <span className="text-muted-foreground">Ngày đặt: </span>
                  <time
                    dateTime={isoDate}
                    className="font-medium text-foreground"
                  >
                    {orderDate}
                  </time>
                </div>
                <Badge
                  variant="secondary"
                  className="bg-emerald-500/10 font-bold text-emerald-600 dark:text-emerald-400"
                >
                  ĐÃ THANH TOÁN
                </Badge>
              </div>
            </div>

            {/* 3. Chi tiết nội dung Hóa đơn */}
            <CardContent className="space-y-6 p-5 md:p-6">
              {/* Thông tin 2 bên: Thời gian/Địa điểm & Khách hàng */}
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {/* Thời gian & Địa điểm */}
                <div className="flex flex-col justify-center rounded-xl border border-border/50 bg-muted/20 p-3.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                    Thời gian & Địa điểm
                  </span>
                  <div className="mt-2 space-y-1.5 text-xs text-foreground">
                    <div className="flex items-center gap-2">
                      <CalendarDays className="size-3.5 shrink-0 text-primary" />
                      <span className="font-medium">{event.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="size-3.5 shrink-0 text-primary" />
                      <span className="truncate text-muted-foreground">
                        {event.location}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Thông tin Khách hàng */}
                <div className="flex flex-col justify-center rounded-xl border border-border/50 bg-muted/20 p-3.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                    Thông tin Khách hàng
                  </span>
                  <div className="mt-1 flex items-center gap-1.5 text-sm font-bold text-foreground">
                    <User className="size-3.5 shrink-0 text-primary" />
                    <span>{customerName}</span>
                  </div>
                  <div className="mt-1 space-y-0.5 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1.5">
                      <Phone className="size-3 shrink-0" />
                      <span>{customerPhone}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Mail className="size-3 shrink-0" />
                      <span className="truncate">{customerEmail}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bảng kê chi tiết các loại vé đã mua */}
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                  Chi tiết vé đã đặt
                </span>
                <div className="mt-2 divide-y divide-border/40 rounded-xl border border-border/50 bg-muted/10">
                  {standardQty > 0 && (
                    <div className="flex items-center justify-between p-3.5 text-xs">
                      <div>
                        <div className="font-semibold text-foreground">
                          Vé Phổ thông
                        </div>
                        <div className="text-muted-foreground">
                          Số lượng: {standardQty}
                        </div>
                      </div>
                      <div className="font-semibold text-foreground">
                        {(1200000 * standardQty).toLocaleString("vi-VN")} đ
                      </div>
                    </div>
                  )}

                  {vipQty > 0 && (
                    <div className="flex items-center justify-between p-3.5 text-xs">
                      <div>
                        <div className="font-semibold text-foreground">
                          Vé VIP
                        </div>
                        <div className="text-muted-foreground">
                          Số lượng: {vipQty}
                        </div>
                      </div>
                      <div className="font-semibold text-foreground">
                        {(2500000 * vipQty).toLocaleString("vi-VN")} đ
                      </div>
                    </div>
                  )}

                  {vvipQty > 0 && (
                    <div className="flex items-center justify-between p-3.5 text-xs">
                      <div>
                        <div className="font-semibold text-foreground">
                          Vé VVIP Lounge
                        </div>
                        <div className="text-muted-foreground">
                          Số lượng: {vvipQty}
                        </div>
                      </div>
                      <div className="font-semibold text-foreground">
                        {(5000000 * vvipQty).toLocaleString("vi-VN")} đ
                      </div>
                    </div>
                  )}

                  {standardQty === 0 && vipQty === 0 && vvipQty === 0 && (
                    <div className="flex items-center justify-between p-3.5 text-xs">
                      <div>
                        <div className="font-semibold text-foreground">
                          Vé Phổ thông
                        </div>
                        <div className="text-muted-foreground">Số lượng: 1</div>
                      </div>
                      <div className="font-semibold text-foreground">
                        1.200.000 đ
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <Separator />

              {/* Tóm tắt thanh toán */}
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div>
                  <span className="text-muted-foreground">Phương thức: </span>
                  <Badge variant="outline" className="font-bold text-primary">
                    {paymentMethod}
                  </Badge>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-muted-foreground">Tổng cộng:</span>
                  <span className="text-lg font-bold text-primary">
                    {(totalAmount > 0 ? totalAmount : 1200000).toLocaleString(
                      "vi-VN",
                    )}{" "}
                    đ
                  </span>
                </div>
              </div>

              {/* Thông báo Email an tâm */}
              <div className="flex items-start gap-3 rounded-xl border border-primary/20 bg-primary/5 p-3.5 text-xs">
                <Mail className="mt-0.5 size-4 shrink-0 text-primary" />
                <div className="leading-relaxed text-muted-foreground">
                  Hệ thống đã gửi vé điện tử (E-ticket kèm mã bảo mật check-in)
                  về địa chỉ email{" "}
                  <span className="font-semibold text-foreground">
                    {customerEmail}
                  </span>
                  . Quý khách vui lòng kiểm tra hộp thư đến hoặc thư mục Spam.
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/my-tickets"
              className={cn(
                buttonVariants({ size: "lg" }),
                "w-full sm:flex-1 font-bold",
              )}
            >
              <Ticket className="mr-2 size-4" />
              <span>Xem trong vé của tôi</span>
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

export default function CheckoutSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="py-20 text-center font-medium">Đang tải hóa đơn...</div>
      }
    >
      <SuccessContent />
    </Suspense>
  );
}
