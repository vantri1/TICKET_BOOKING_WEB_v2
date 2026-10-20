import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { SettingsAuthGuard } from "@/components/sections/settings/settings-auth-guard";
import { SettingsSidebar } from "@/components/sections/settings/settings-sidebar";

export const metadata: Metadata = {
  title: "Cài đặt tài khoản | Ticket Booking",
  description:
    "Quản lý hồ sơ cá nhân, theo dõi chỉ số hoạt động và thiết lập bảo mật tài khoản.",
};

export default function SettingsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SettingsAuthGuard>
      <section className="w-full py-8 md:py-12" aria-label="Cài đặt tài khoản">
        <Container>
          {/* Lưới bố cục: Sidebar thu nhỏ bên trái + Nội dung chính bên phải */}
          <div className="flex flex-col gap-6 md:flex-row md:items-start md:gap-8">
            <SettingsSidebar />
            <main className="min-w-0 flex-1">{children}</main>
          </div>
        </Container>
      </section>
    </SettingsAuthGuard>
  );
}
