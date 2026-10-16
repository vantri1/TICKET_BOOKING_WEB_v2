import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getEventById } from "@/data/events";
import { EventDetailsHero } from "@/components/sections/events/event-details-hero";
import { EventInfoStrip } from "@/components/sections/events/event-info-strip";
import { Container } from "@/components/layout/container";
import { EventDetailsContent } from "@/components/sections/events/event-details-content";
import { EventTicketSidebar } from "@/components/sections/events/event-ticket-sidebar";
import { MobileTicketBar } from "@/components/sections/events/mobile-ticket-bar";
import { RelatedEventsSection } from "@/components/sections/events/related-events-section";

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
      {/* 3. Main Content & Booking Sidebar */}
      <section
        className="w-full py-10 md:py-14"
        aria-labelledby="about-event-heading"
      >
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <EventDetailsContent event={event} />
            <EventTicketSidebar event={event} />
          </div>
        </Container>
      </section>
      <RelatedEventsSection currentEvent={event} />
      <MobileTicketBar event={event} />
    </>
  );
}
