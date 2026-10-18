import type { Metadata } from "next";
import { ForgotPasswordForm } from "@/components/sections/auth/forgot-password-form";

export const metadata: Metadata = {
  title: "Khôi phục mật khẩu",
  description:
    "Nhập email của bạn để nhận liên kết khôi phục mật khẩu tài khoản TicketLuxe",
};

export default function ForgotPasswordPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-1.5 text-left">
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Khôi phục mật khẩu
        </h1>
        <p className="text-sm text-muted-foreground">
          Nhập địa chỉ email tài khoản của bạn để nhận liên kết đặt lại mật
          khẩu.
        </p>
      </div>

      <ForgotPasswordForm />
    </div>
  );
}
