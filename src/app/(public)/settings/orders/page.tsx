import type { Metadata } from "next";
import { OrdersSection } from "@/components/sections/settings/orders-section";

export const metadata: Metadata = {
  title: "Đơn hàng & Hóa đơn | TicketLuxe",
  description:
    "Lịch sử đơn hàng, giao dịch mua vé và hóa đơn điện tử tại TicketLuxe.",
};

export default function OrdersSettingsPage() {
  return <OrdersSection />;
}
