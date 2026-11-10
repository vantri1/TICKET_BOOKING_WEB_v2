"use client";

import { useState } from "react";
import {
  User,
  Mail,
  Phone,
  QrCode,
  CreditCard,
  Smartphone,
  Building2,
  CheckCircle2,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { cn } from "@/lib/utils";

export type PaymentMethod = "vietqr" | "momo" | "card" | "napas";

export interface CustomerFormData {
  fullName: string;
  email: string;
  phone: string;
  agreeTerms: boolean;
}

interface CheckoutPaymentFormProps {
  formData: CustomerFormData;
  onChangeFormData: (data: Partial<CustomerFormData>) => void;
  selectedPayment: PaymentMethod;
  onSelectPayment: (method: PaymentMethod) => void;
  formErrors: Record<string, string>;
}

const PAYMENT_OPTIONS = [
  {
    id: "vietqr" as PaymentMethod,
    name: "Chuyển khoản VietQR Pro",
    badge: "Khuyên dùng",
    icon: QrCode,
  },
  {
    id: "momo" as PaymentMethod,
    name: "Ví điện tử MoMo",
    icon: Smartphone,
  },
  {
    id: "card" as PaymentMethod,
    name: "Thẻ Quốc tế (Visa, Mastercard, JCB)",
    icon: CreditCard,
  },
  {
    id: "napas" as PaymentMethod,
    name: "Thẻ ATM Nội địa (Napas)",
    icon: Building2,
  },
];

export function CheckoutPaymentForm({
  formData,
  onChangeFormData,
  selectedPayment,
  onSelectPayment,
  formErrors,
}: CheckoutPaymentFormProps) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Đăng nhập nhanh Google
  const handleGoogleLogin = () => {
    setIsLoggedIn(true);
    onChangeFormData({
      fullName: "Nguyễn Hoàng Nam",
      email: "nam.nguyen@example.com",
      phone: "0912345678",
    });
  };

  return (
    <div className="flex flex-col gap-6 lg:col-span-7">
      {/* 1. THÔNG TIN KHÁCH HÀNG */}
      <section
        aria-labelledby="customer-info-title"
        className="rounded-xl border border-border bg-card/40 p-6 backdrop-blur-md md:p-8"
      >
        <div className="flex flex-col gap-3 pb-5 border-b border-border/50 sm:flex-row sm:items-center sm:justify-between">
          <h2
            id="customer-info-title"
            className="text-lg font-bold text-foreground md:text-xl"
          >
            Thông tin người nhận vé
          </h2>

          {!isLoggedIn ? (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleGoogleLogin}
              className="w-full sm:w-auto justify-center gap-2 font-semibold text-xs"
            >
              <svg className="size-3.5" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                />
              </svg>
              Đăng nhập với Google
            </Button>
          ) : (
            <Badge
              variant="outline"
              className="gap-1 border-emerald-500/40 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
            >
              <CheckCircle2 className="size-3" />
              Tài khoản đã xác thực
            </Badge>
          )}
        </div>

        <div className="mt-6 space-y-4">
          {/* Họ và tên */}
          <div className="space-y-1.5">
            <Label
              htmlFor="fullName"
              className="text-xs font-semibold text-muted-foreground uppercase"
            >
              Họ và tên <span className="text-destructive">*</span>
            </Label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="fullName"
                value={formData.fullName}
                onChange={(e) => onChangeFormData({ fullName: e.target.value })}
                placeholder="Nguyễn Văn A"
                className="pl-9"
              />
            </div>
            {formErrors.fullName && (
              <p className="mt-1 text-xs text-destructive">
                {formErrors.fullName}
              </p>
            )}
          </div>

          {/* Email và Số điện thoại (Chia 2 cột) */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label
                htmlFor="email"
                className="text-xs font-semibold text-muted-foreground uppercase"
              >
                Địa chỉ Email <span className="text-destructive">*</span>
              </Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => onChangeFormData({ email: e.target.value })}
                  placeholder="name@example.com"
                  className="pl-9"
                />
              </div>
              {formErrors.email && (
                <p className="mt-1 text-xs text-destructive">
                  {formErrors.email}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label
                htmlFor="phone"
                className="text-xs font-semibold text-muted-foreground uppercase"
              >
                Số điện thoại <span className="text-destructive">*</span>
              </Label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => onChangeFormData({ phone: e.target.value })}
                  placeholder="0912 345 678"
                  className="pl-9"
                />
              </div>
              {formErrors.phone && (
                <p className="mt-1 text-xs text-destructive">
                  {formErrors.phone}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 2. CHỌN CỔNG THANH TOÁN (COMPACT) */}
      <section
        aria-labelledby="payment-title"
        className="rounded-xl border border-border bg-card/40 p-6 backdrop-blur-md md:p-8"
      >
        <h2
          id="payment-title"
          className="text-lg font-bold text-foreground md:text-xl pb-4 border-b border-border/50"
        >
          Phương thức thanh toán
        </h2>

        <RadioGroup
          value={selectedPayment}
          onValueChange={(val) => onSelectPayment(val as PaymentMethod)}
          className="mt-4 gap-2.5"
        >
          {PAYMENT_OPTIONS.map((option) => {
            const Icon = option.icon;
            const isSelected = selectedPayment === option.id;

            return (
              <div
                key={option.id}
                onClick={() => onSelectPayment(option.id)}
                className={cn(
                  "flex items-center justify-between gap-3 rounded-xl p-3.5 border transition-all cursor-pointer",
                  isSelected
                    ? "border-primary/40 bg-primary/5 ring-1 ring-primary/20"
                    : "border-border bg-muted/20 hover:bg-muted/30 hover:border-border/80",
                )}
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div
                    className={cn(
                      "shrink-0 rounded-lg p-2 transition-colors",
                      isSelected
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted text-muted-foreground",
                    )}
                  >
                    <Icon className="size-4 shrink-0" />
                  </div>
                  <div className="flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1">
                    <Label
                      htmlFor={`payment-${option.id}`}
                      className="text-sm font-semibold text-foreground cursor-pointer"
                    >
                      {option.name}
                    </Label>
                    {option.badge && (
                      <Badge
                        variant="secondary"
                        className="shrink-0 border-primary/30 bg-primary/10 px-1.5 py-0 text-[10px] font-bold text-primary"
                      >
                        {option.badge}
                      </Badge>
                    )}
                  </div>
                </div>

                <RadioGroupItem
                  value={option.id}
                  id={`payment-${option.id}`}
                  className="shrink-0"
                />
              </div>
            );
          })}
        </RadioGroup>
      </section>
    </div>
  );
}
