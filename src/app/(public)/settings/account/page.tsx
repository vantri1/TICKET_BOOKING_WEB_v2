import type { Metadata } from "next";
import { AccountEditSection } from "@/components/sections/settings/account-edit-section";

export const metadata: Metadata = {
  title: "Chỉnh sửa tài khoản | Ticket Booking",
  description: "Cập nhật hồ sơ cá nhân, avatar và quản lý mật khẩu.",
};

export default function AccountSettingsPage() {
  return <AccountEditSection />;
}
