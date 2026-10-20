import type { Metadata } from "next";
import { ProfileOverviewSection } from "@/components/sections/settings/profile-overview-section";

export const metadata: Metadata = {
  title: "Thông tin cá nhân | Ticket Booking",
  description: "Xem thông tin hồ sơ và chỉ số hoạt động cá nhân.",
};

export default function SettingsOverviewPage() {
  return <ProfileOverviewSection />;
}
