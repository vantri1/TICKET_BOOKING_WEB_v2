"use client";

import Link from "next/link";
import {
  Mail,
  Phone,
  Edit3,
  ArrowRight,
  ExternalLink,
  Map,
} from "lucide-react";
import { useAuthUser } from "@/hooks/use-auth-user";
import { mockUserMetrics } from "@/data/user-profile";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function ProfileOverviewSection() {
  const { user } = useAuthUser();

  if (!user) return null;

  const cartoonAvatar =
    user.avatar ||
    `https://api.dicebear.com/10.x/miniavs/svg?seed=${encodeURIComponent(user.email)}&backgroundColor=ffe3ea,e3edff,e2f5e9,fdf1d4,efe6ff`;

  const initials = user.name
    ? user.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .slice(0, 2)
        .toUpperCase()
    : "TL";

  return (
    <div className="space-y-6">
      {/* Tiêu đề chính của trang */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground">
          Thông tin cá nhân
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Thông tin hồ sơ và chỉ số hoạt động của bạn trên hệ thống.
        </p>
      </div>

      {/* 1. THẺ HỒ SƠ TỔNG QUAN */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <Avatar className="size-16 shrink-0 border border-border">
                <AvatarImage src={cartoonAvatar} alt={user.name} />
                <AvatarFallback className="text-lg font-bold bg-secondary text-primary">
                  {initials}
                </AvatarFallback>
              </Avatar>

              <div className="space-y-1">
                <h2 className="text-xl font-bold text-foreground">
                  {user.name}
                </h2>
                <p className="text-sm text-muted-foreground flex items-center gap-1.5">
                  <Mail className="size-3.5 shrink-0" />
                  <span>{user.email}</span>
                </p>
              </div>
            </div>

            <Link
              href="/settings/account"
              className={cn(
                buttonVariants({ variant: "outline", size: "sm" }),
                "self-start sm:self-auto gap-2",
              )}
            >
              <Edit3 className="size-4" />
              <span>Chỉnh sửa hồ sơ</span>
            </Link>
          </div>
        </CardContent>
      </Card>

      {/* 2. LƯỚI 3 CHỈ SỐ THỐNG KÊ */}
      <div>
        <h2 className="mb-3 text-base font-semibold text-foreground">
          Chỉ số hoạt động
        </h2>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {mockUserMetrics.map((metric) => {
            const Icon = metric.icon;
            const isTicket = metric.id === "tickets-bought";
            const isEvent = metric.id === "events-attended";

            return (
              <Card key={metric.id} className="relative overflow-hidden">
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-muted-foreground">
                      {metric.label}
                    </span>
                    <div
                      className={cn(
                        "flex size-8 items-center justify-center rounded-lg bg-primary/10 border",
                      )}
                    >
                      <Icon className="size-4" />
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="pb-3">
                  <p className="text-2xl font-bold tracking-tight text-foreground">
                    {metric.value}
                  </p>
                </CardContent>

                {isTicket && (
                  <div className="px-4 pb-3">
                    <Separator className="mb-2 border-t border-dashed border-border/50 bg-transparent" />
                    <Link
                      href="/my-tickets"
                      className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
                    >
                      <span>Xem danh sách vé</span>
                      <ArrowRight className="size-3" />
                    </Link>
                  </div>
                )}

                {isEvent && (
                  <div className="px-4 pb-3">
                    <Separator className="mb-2 border-t border-dashed border-border/50 bg-transparent" />
                    <Link
                      href="/events"
                      className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
                    >
                      <span>Khám phá sự kiện</span>
                      <ExternalLink className="size-3" />
                    </Link>
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      </div>

      {/* 3. CHI TIẾT TÀI KHOẢN */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base font-semibold">
            Chi tiết liên hệ
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-border/60 bg-muted/20 p-3.5 space-y-1">
              <span className="text-xs text-muted-foreground flex items-center gap-1.5">
                <Mail className="size-3.5" />
                Email
              </span>
              <p className="text-sm font-medium text-foreground">
                {user.email}
              </p>
            </div>

            <div className="rounded-xl border border-border/60 bg-muted/20 p-3.5 space-y-1">
              <span className="text-xs text-muted-foreground flex items-center gap-1.5">
                <Phone className="size-3.5" />
                Số điện thoại
              </span>
              <p className="text-sm font-medium text-foreground">
                {user.phone || "Chưa cập nhật"}
              </p>
            </div>

            <div className="rounded-xl border border-border/60 bg-muted/20 p-3.5 space-y-1 sm:col-span-2">
              <span className="text-xs text-muted-foreground flex items-center gap-1.5">
                <Map className="size-3.5" />
                Địa chỉ
              </span>
              <p className="text-sm font-medium text-foreground">
                {user.address || "Chưa cập nhật"}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
