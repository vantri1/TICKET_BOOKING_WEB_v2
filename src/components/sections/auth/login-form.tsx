"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { loginSchema, type LoginFormData } from "@/lib/auth-schemas";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { SocialAuthButtons } from "./social-auth-buttons";

export function LoginForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
      rememberMe: false,
    },
  });

  const onSubmit = async (data: LoginFormData) => {
    setAuthError(null);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));

      const mockUser = {
        id: "usr-" + data.email.replace(/[^a-zA-Z0-9]/g, "").slice(0, 12),
        name: data.email.split("@")[0].toUpperCase(),
        email: data.email,
        avatar: `https://api.dicebear.com/10.x/miniavs/svg?seed=${encodeURIComponent(data.email)}&backgroundColor=ffe3ea,e3edff,e2f5e9,fdf1d4,efe6ff`,
      };

      localStorage.setItem("ticketluxe_user", JSON.stringify(mockUser));
      window.dispatchEvent(new Event("auth-change"));
      router.push("/events");
    } catch {
      setAuthError("Email hoặc mật khẩu không chính xác. Vui lòng thử lại.");
    }
  };

  return (
    <div className="space-y-5">
      {/* Thông báo lỗi (nếu có) */}
      {authError && (
        <div className="rounded-lg border border-destructive/30 bg-destructive/10 p-3 text-xs text-destructive">
          {authError}
        </div>
      )}

      {/* 1. Nút Social Auth tinh gọn */}
      <SocialAuthButtons />

      {/* 2. Đường kẻ phân cách mỏng nhẹ */}
      <div className="relative my-4">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t border-border/60" />
        </div>
        <div className="relative flex justify-center text-[11px] uppercase tracking-wider">
          <span className="bg-background px-3 text-muted-foreground font-medium">
            Hoặc tiếp tục với email
          </span>
        </div>
      </div>

      {/* 3. Form nhập liệu thoáng đãng, không nhồi icon rác */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        {/* Ô Email */}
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

        {/* Ô Mật khẩu */}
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
              placeholder="••••••••"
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
        </div>

        {/* Hàng tiện ích: Ghi nhớ bên trái, Quên MK bên phải */}
        <div className="flex items-center justify-between pt-0.5">
          <div className="flex items-center gap-2">
            <Controller
              control={control}
              name="rememberMe"
              render={({ field }) => (
                <Checkbox
                  id="rememberMe"
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              )}
            />
            <Label
              htmlFor="rememberMe"
              className="text-xs text-muted-foreground font-normal cursor-pointer select-none"
            >
              Ghi nhớ đăng nhập
            </Label>
          </div>
          <Link
            href="/forgot-password"
            className="text-xs text-primary hover:underline font-medium"
          >
            Quên mật khẩu?
          </Link>
        </div>

        {/* Nút Submit to bản, sắc nét */}
        <Button
          type="submit"
          disabled={isSubmitting}
          className="w-full h-11 font-bold text-sm mt-2"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="size-4 animate-spin mr-2" />
              Đang đăng nhập...
            </>
          ) : (
            "Đăng nhập"
          )}
        </Button>
      </form>

      {/* Chuyển hướng sang Đăng ký */}
      <div className="text-center text-xs text-muted-foreground pt-3 border-t border-border/40">
        Chưa có tài khoản?{" "}
        <Link
          href="/register"
          className="font-semibold text-primary hover:underline"
        >
          Đăng ký ngay
        </Link>
      </div>
    </div>
  );
}
