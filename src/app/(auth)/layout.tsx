import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { AuthBanner } from "@/components/sections/auth/auth-banner";
import { Logo } from "@/components/shared/logo";

export const metadata: Metadata = {
  title: {
    template: "%s | TICKETLuxe",
    default: "Tài khoản | TICKETLuxe",
  },
  description:
    "Đăng nhập và quản lý tài khoản đặt vé sự kiện cao cấp TICKETLuxe",
};

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen w-full bg-background flex">
      {/* 1. Cột Banner nghệ thuật bên trái (Ẩn trên Mobile, hiện từ màn hình lg) */}
      <div className="hidden lg:block lg:w-1/2 xl:w-5/12 h-screen sticky top-0">
        <AuthBanner />
      </div>

      {/* 2. Cột Form bên phải */}
      <div className="flex-1 flex flex-col justify-between min-h-screen p-6 sm:p-10 lg:p-12 overflow-y-auto">
        {/* Top Bar: Logo (cho mobile) & Nút về Trang chủ */}
        <div className="flex items-center justify-between w-full max-w-md mx-auto lg:max-w-none">
          <div className="lg:hidden">
            <Logo />
          </div>
          <div className="ml-auto">
            <Link
              href="/"
              className={cn(
                buttonVariants({ variant: "ghost", size: "sm" }),
                "gap-1.5 text-xs text-muted-foreground hover:text-foreground",
              )}
            >
              <ArrowLeft className="size-3.5" />
              <span>Trang chủ</span>
            </Link>
          </div>
        </div>

        {/* Khung nội dung chính (Form Đăng nhập / Đăng ký / Quên MK) */}
        <main className="w-full max-w-md mx-auto my-auto py-8">{children}</main>

        {/* Chân trang Auth: Bản quyền & Điều khoản */}
        <footer className="w-full max-w-md mx-auto pt-6 border-t border-border/40 text-center text-xs text-muted-foreground">
          <p>
            © {new Date().getFullYear()} TICKETLuxe Corp. Mọi quyền được bảo
            lưu.
          </p>
          <div className="flex justify-center gap-4 mt-2">
            <Link href="/about" className="hover:underline">
              Điều khoản
            </Link>
            <span>•</span>
            <Link href="/about" className="hover:underline">
              Bảo mật
            </Link>
            <span>•</span>
            <Link href="/about" className="hover:underline">
              Trợ giúp
            </Link>
          </div>
        </footer>
      </div>
    </div>
  );
}
