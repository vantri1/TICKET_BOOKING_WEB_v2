import type { Metadata } from "next";
import { LoginForm } from "@/components/sections/auth/login-form";

export const metadata: Metadata = {
  title: "Đăng nhập tài khoản",
  description:
    "Đăng nhập vào TicketLuxe để quản lý vé sự kiện và nhận các ưu đãi độc quyền",
};

export default function LoginPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-1.5 text-left">
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Đăng nhập tài khoản
        </h1>
        <p className="text-sm text-muted-foreground">
          Chào mừng bạn trở lại! Nhập thông tin tài khoản bên dưới để tiếp tục.
        </p>
      </div>

      <LoginForm />
    </div>
  );
}
