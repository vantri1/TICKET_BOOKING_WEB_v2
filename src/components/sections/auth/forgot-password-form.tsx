"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, Loader2 } from "lucide-react";
import {
  forgotPasswordSchema,
  type ForgotPasswordFormData,
} from "@/lib/auth-schemas";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

export function ForgotPasswordForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedEmail, setSubmittedEmail] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordFormData>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: "",
    },
  });

  const onSubmit = async (data: ForgotPasswordFormData) => {
    await new Promise((resolve) => setTimeout(resolve, 800));
    setSubmittedEmail(data.email);
    setIsSubmitted(true);
  };

  // ─── Trạng thái 2: Sau khi đã gửi email ───
  if (isSubmitted) {
    return (
      <div className="space-y-5">
        <div className="rounded-lg border border-primary/30 bg-primary/10 p-4 space-y-2">
          <p className="text-sm text-foreground">
            Chúng tôi đã gửi liên kết đặt lại mật khẩu đến:
          </p>
          <p className="font-semibold text-primary text-base">
            {submittedEmail}
          </p>
          <p className="text-xs text-muted-foreground">
            Vui lòng kiểm tra hộp thư đến (và cả mục Spam nếu không thấy).
          </p>
        </div>

        <div className="pt-1">
          <Link
            href="/login"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary hover:underline"
          >
            <ArrowLeft className="size-3.5" />
            Quay lại Đăng nhập
          </Link>
        </div>
      </div>
    );
  }

  // ─── Trạng thái 1: Nhập email ───
  return (
    <div className="space-y-5">
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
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

        <Button
          type="submit"
          disabled={isSubmitting}
          className="w-full h-11 font-bold text-sm cursor-pointer mt-2"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="size-4 animate-spin mr-2" />
              Đang gửi...
            </>
          ) : (
            "Gửi liên kết khôi phục"
          )}
        </Button>
      </form>

      <div className="text-center text-xs text-muted-foreground pt-3 border-t border-border/40">
        Bạn đã nhớ lại mật khẩu?{" "}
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
