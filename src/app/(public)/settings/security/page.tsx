import type { Metadata } from "next";
import { SecuritySection } from "@/components/sections/settings/security-section";

export const metadata: Metadata = {
  title: "Mật khẩu & Bảo mật | Ticket Booking",
  description: "Quản lý mật khẩu và thiết lập bảo vệ an toàn cho tài khoản.",
};

export default function SecuritySettingsPage() {
  return <SecuritySection />;
}
