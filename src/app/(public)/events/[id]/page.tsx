import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getEventById } from "@/data/events";
import { EventDetailsHero } from "@/components/sections/events/event-details-hero";
import { EventInfoStrip } from "@/components/sections/events/event-info-strip";

interface PageProps {
  params: Promise<{ id: string }>;
}

// 1. Dynamic Metadata tối ưu SEO
export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { id } = await params;
  const event = getEventById(id);

  if (!event) {
    return {
      title: "Không tìm thấy sự kiện",
    };
  }

  return {
    title: event.title,
    description: event.description,
    openGraph: {
      title: event.title,
      description: event.description,
      images: [event.image],
    },
  };
}

// 2. Page Component
export default async function EventDetailPage({ params }: PageProps) {
  const { id } = await params;
  const event = getEventById(id);

  if (!event) {
    notFound();
  }

  return (
    <>
      <EventDetailsHero event={event} />
      <EventInfoStrip event={event} />
      {/* Các section tiếp theo của trang chi tiết: Ticket Booking Box, Thông tin địa điểm, Ban tổ chức... */}
    </>
  );
}
