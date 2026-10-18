import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { getTicketById } from "@/data/tickets";
import { TicketDetailView } from "@/components/sections/my-tickets/ticket-detail-view";

interface PageProps {
  params: Promise<{ id: string }>;
}

// 1. Dynamic Metadata tối ưu SEO
export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { id } = await params;
  const ticket = getTicketById(id);

  if (!ticket) {
    return {
      title: "Không tìm thấy vé | Ticket Booking",
    };
  }

  return {
    title: `Vé: ${ticket.eventTitle} | Ticket Booking`,
    description: `Vé điện tử sự kiện ${ticket.eventTitle} - Mã đơn #${ticket.orderId}`,
  };
}

// 2. Server Component Page
export default async function TicketDetailPage({ params }: PageProps) {
  const { id } = await params;
  const ticket = getTicketById(id);

  if (!ticket) {
    notFound();
  }

  return (
    <section
      className="w-full py-8 md:py-12"
      aria-labelledby="ticket-detail-heading"
    >
      <Container className="max-w-3xl">
        <TicketDetailView ticket={ticket} />
      </Container>
    </section>
  );
}
