import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Container } from "@/components/layout/container";
import { getOrderById } from "@/data/user-profile";
import { InvoiceDetailView } from "@/components/sections/invoices/invoice-detail-view";

interface PageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { id } = await params;
  const order = getOrderById(id);

  if (!order) {
    return {
      title: "Không tìm thấy hóa đơn | TicketLuxe",
    };
  }

  return {
    title: `Hóa đơn ${order.orderNumber} | TicketLuxe`,
    description: `Chi tiết hóa đơn điện tử đơn hàng ${order.orderNumber} cho sự kiện ${order.eventTitle}`,
  };
}

export default async function InvoiceDetailPage({ params }: PageProps) {
  const { id } = await params;
  const order = getOrderById(id);

  if (!order) {
    notFound();
  }

  return (
    <section className="w-full py-8 md:py-12" aria-label="Chi tiết hóa đơn">
      <Container className="max-w-4xl">
        <InvoiceDetailView order={order} />
      </Container>
    </section>
  );
}
