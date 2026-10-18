import type { Metadata } from "next";
import { RegisterForm } from "@/components/sections/auth/register-form";

export const metadata: Metadata = {
  title: "Tạo tài khoản",
  description:
    "Trở thành thành viên của TicketLuxe để nhận quyền ưu tiên đặt vé và các ưu đãi sự kiện độc quyền",
};

export default function RegisterPage() {
  return (
    <div className="space-y-6">
      <div className="space-y-1.5 text-left">
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Tạo tài khoản mới
        </h1>
        <p className="text-sm text-muted-foreground">
          Trở thành thành viên của TicketLuxe để mở khóa trải nghiệm sự kiện
          đỉnh cao.
        </p>
      </div>

      <RegisterForm />
    </div>
  );
}
