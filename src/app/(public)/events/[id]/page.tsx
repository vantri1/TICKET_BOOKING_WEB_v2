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

// 2. Page Component kèm GEO (JSON-LD Schema.org W3C)
export default async function EventDetailPage({ params }: PageProps) {
  const { id } = await params;
  const event = getEventById(id);

  if (!event) {
    notFound();
  }

  // Cấu trúc Schema.org chuẩn GEO cho AI Search Engines (ChatGPT, Perplexity, Gemini)
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: event.title,
    description: event.description,
    startDate: `${event.dateIso}T19:00:00+07:00`,
    endDate: `${event.dateIso}T22:30:00+07:00`,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    image: [event.image],
    location: {
      "@type": "Place",
      name: event.location,
      address: {
        "@type": "PostalAddress",
        streetAddress: event.address || event.location,
        addressLocality: event.location.includes("Hà Nội")
          ? "Hà Nội"
          : "Hồ Chí Minh",
        addressCountry: "VN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: event.location.includes("Hà Nội") ? 21.028511 : 10.776889,
        longitude: event.location.includes("Hà Nội") ? 105.854444 : 106.700806,
      },
    },
    offers: {
      "@type": "Offer",
      url: `https://ticketluxe.vn${event.href}`,
      price: event.price ? event.price.replace(/[^\d]/g, "") : "0",
      priceCurrency: "VND",
      availability: "https://schema.org/InStock",
      validFrom: "2024-01-01T00:00:00+07:00",
    },
    organizer: {
      "@type": "Organization",
      name: "TicketLuxe Entertainment",
      url: "https://ticketluxe.vn",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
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
