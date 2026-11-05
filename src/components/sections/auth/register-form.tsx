"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm, useWatch, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, Loader2, Check } from "lucide-react";
import { registerSchema, type RegisterFormData } from "@/lib/auth-schemas";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { SocialAuthButtons } from "./social-auth-buttons";

export function RegisterForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      password: "",
      confirmPassword: "",
      agreeTerms: false,
    },
  });

  const passwordValue = useWatch({ control, name: "password" }) || "";

  // Đánh giá độ mạnh mật khẩu (0 - 4)
  const passwordStrength = useMemo(() => {
    let score = 0;
    if (passwordValue.length >= 8) score += 1;
    if (/[a-z]/.test(passwordValue) && /[A-Z]/.test(passwordValue)) score += 1;
    if (/[0-9]/.test(passwordValue)) score += 1;
    if (/[^a-zA-Z0-9]/.test(passwordValue)) score += 1;
    return score;
  }, [passwordValue]);

  const strengthLabels = [
    "Rất yếu",
    "Yếu",
    "Trung bình",
    "Khá mạnh",
    "Rất an toàn",
  ];
  const strengthColors = [
    "bg-muted",
    "bg-red-500",
    "bg-amber-500",
    "bg-blue-500",
    "bg-emerald-500",
  ];

  const onSubmit = async (data: RegisterFormData) => {
    setAuthError(null);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));

      const mockUser = {
        id: "usr-" + data.email.replace(/[^a-zA-Z0-9]/g, "").slice(0, 12),
        name: data.fullName,
        email: data.email,
        phone: data.phone,
        avatar: `https://api.dicebear.com/10.x/miniavs/svg?seed=${encodeURIComponent(data.email)}&backgroundColor=ffe3ea,e3edff,e2f5e9,fdf1d4,efe6ff`,
      };

      localStorage.setItem("ticketluxe_user", JSON.stringify(mockUser));
      window.dispatchEvent(new Event("auth-change"));
      router.push("/events");
    } catch {
      setAuthError(
        "Đăng ký không thành công. Vui lòng kiểm tra lại thông tin.",
      );
    }
  };

  return (
    <div className="space-y-5">
      {/* Thông báo lỗi tổng (nếu có) */}
      {authError && (
        <div className="rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-xs text-destructive">
          {authError}
        </div>
      )}

      {/* 1. Nút Social Auth */}
      <SocialAuthButtons />

      {/* 2. Đường kẻ phân cách */}
      <div className="relative my-4">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t border-border/60" />
        </div>
        <div className="relative flex justify-center text-[11px] uppercase tracking-wider">
          <span className="bg-background px-3 text-muted-foreground font-medium">
            Hoặc đăng ký bằng email
          </span>
        </div>
      </div>

      {/* 3. Form Đăng ký */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        {/* Họ và tên */}
        <div className="space-y-1.5">
          <Label
            htmlFor="fullName"
            className="text-xs font-semibold text-foreground"
          >
            Họ và tên
          </Label>
          <Input
            id="fullName"
            placeholder="Nguyễn Văn A"
            {...register("fullName")}
            className="h-10 px-3 bg-muted/20"
            aria-invalid={!!errors.fullName}
          />
          {errors.fullName && (
            <p className="text-xs text-destructive font-medium">
              {errors.fullName.message}
            </p>
          )}
        </div>

        {/* Email & Số điện thoại (Chia 2 cột) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="space-y-1.5">
            <Label
              htmlFor="email"
              className="text-xs font-semibold text-foreground"
            >
              Email
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="name@example.com"
              {...register("email")}
              className="h-10 px-3 bg-muted/20"
              aria-invalid={!!errors.email}
            />
            {errors.email && (
              <p className="text-xs text-destructive font-medium">
                {errors.email.message}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label
              htmlFor="phone"
              className="text-xs font-semibold text-foreground"
            >
              Số điện thoại
            </Label>
            <Input
              id="phone"
              type="tel"
              placeholder="0912 345 678"
              {...register("phone")}
              className="h-10 px-3 bg-muted/20"
              aria-invalid={!!errors.phone}
            />
            {errors.phone && (
              <p className="text-xs text-destructive font-medium">
                {errors.phone.message}
              </p>
            )}
          </div>
        </div>

        {/* Mật khẩu */}
        <div className="space-y-1.5">
          <Label
            htmlFor="password"
            className="text-xs font-semibold text-foreground"
          >
            Mật khẩu
          </Label>
          <div className="relative">
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="Tối thiểu 8 ký tự"
              {...register("password")}
              className="h-10 px-3 pr-10 bg-muted/20"
              aria-invalid={!!errors.password}
            />
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-1 top-1/2 -translate-y-1/2 size-8 text-muted-foreground hover:text-foreground"
              aria-label={showPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
            >
              {showPassword ? (
                <EyeOff className="size-4" />
              ) : (
                <Eye className="size-4" />
              )}
            </Button>
          </div>
          {errors.password && (
            <p className="text-xs text-destructive font-medium">
              {errors.password.message}
            </p>
          )}

          {/* Thanh đo độ mạnh mật khẩu */}
          {passwordValue.length > 0 && (
            <div className="pt-1.5 space-y-1">
              <div className="flex gap-1 h-1 w-full">
                {[1, 2, 3, 4].map((step) => (
                  <div
                    key={step}
                    className={`h-full flex-1 rounded-full transition-all duration-300 ${
                      passwordStrength >= step
                        ? strengthColors[passwordStrength]
                        : "bg-muted"
                    }`}
                  />
                ))}
              </div>
              <div className="flex justify-between items-center text-[11px] text-muted-foreground">
                <span>
                  Độ mạnh:{" "}
                  <strong className="text-foreground">
                    {strengthLabels[passwordStrength]}
                  </strong>
                </span>
                {passwordStrength >= 3 && (
                  <span className="text-emerald-500 flex items-center gap-0.5">
                    <Check className="size-3" /> Đạt chuẩn
                  </span>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Xác nhận mật khẩu */}
        <div className="space-y-1.5">
          <Label
            htmlFor="confirmPassword"
            className="text-xs font-semibold text-foreground"
          >
            Xác nhận lại mật khẩu
          </Label>
          <div className="relative">
            <Input
              id="confirmPassword"
              type={showConfirmPassword ? "text" : "password"}
              placeholder="••••••••"
              {...register("confirmPassword")}
              className="h-10 px-3 pr-10 bg-muted/20"
              aria-invalid={!!errors.confirmPassword}
            />
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-1 top-1/2 -translate-y-1/2 size-8 text-muted-foreground hover:text-foreground"
              aria-label={showConfirmPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
            >
              {showConfirmPassword ? (
                <EyeOff className="size-4" />
              ) : (
                <Eye className="size-4" />
              )}
            </Button>
          </div>
          {errors.confirmPassword && (
            <p className="text-xs text-destructive font-medium">
              {errors.confirmPassword.message}
            </p>
          )}
        </div>

        {/* Checkbox Điều khoản (Dùng thẻ label thuần, không dùng <Label> flex) */}
        <div className="pt-0.5">
          <div className="flex items-start gap-2 pt-1">
            <Controller
              control={control}
              name="agreeTerms"
              render={({ field }) => (
                <Checkbox
                  id="agreeTerms"
                  checked={field.value}
                  onCheckedChange={field.onChange}
                  className="mt-0.5 shrink-0"
                />
              )}
            />
            <Label
              htmlFor="agreeTerms"
              className="text-xs text-muted-foreground leading-normal select-none block font-normal cursor-pointer"
            >
              Tôi đồng ý với{" "}
              <Link
                href="/terms"
                className="text-foreground underline hover:text-primary"
              >
                Điều khoản dịch vụ
              </Link>{" "}
              và{" "}
              <Link
                href="/privacy"
                className="text-foreground underline hover:text-primary"
              >
                Chính sách bảo mật
              </Link>
            </Label>
          </div>

          {errors.agreeTerms && (
            <p className="text-xs text-destructive font-medium mt-1">
              {errors.agreeTerms.message}
            </p>
          )}
        </div>

        {/* Nút Submit đồng bộ h-11 to bản */}
        <Button
          type="submit"
          disabled={isSubmitting}
          className="w-full h-11 font-bold text-sm mt-2"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="size-4 animate-spin mr-2" />
              Đang tạo tài khoản...
            </>
          ) : (
            "Tạo tài khoản"
          )}
        </Button>
      </form>

      {/* Chuyển hướng sang Đăng nhập */}
      <div className="text-center text-xs text-muted-foreground pt-3 border-t border-border/40">
        Đã có tài khoản?{" "}
        <Link
          href="/login"
          className="font-semibold text-primary hover:underline"
        >
          Đăng nhập ngay
        </Link>
      </div>
    </div>
  );
}
