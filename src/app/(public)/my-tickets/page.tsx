import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { MyTicketsListSection } from "@/components/sections/my-tickets/my-tickets-list-section";

export const metadata: Metadata = {
  title: "Vé của tôi | Ticket Booking",
  description:
    "Quản lý toàn bộ vé sự kiện đã đặt, kiểm tra mã QR check-in và vị trí chỗ ngồi.",
};

export default function MyTicketsPage() {
  return (
    <section
      className="w-full py-8 md:py-12"
      aria-labelledby="my-tickets-heading"
    >
      <Container>
        <MyTicketsListSection />
      </Container>
    </section>
  );
}
