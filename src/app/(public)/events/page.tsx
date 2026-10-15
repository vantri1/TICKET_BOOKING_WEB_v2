import type { Metadata } from "next";
import { EventsCarouselSection } from "@/components/sections/events/events-carousel-section";
import { EventsFilterSection } from "@/components/sections/events/events-filter-section";
import { EventsGridSection } from "@/components/sections/events/events-grid-section";

export const metadata: Metadata = {
  title: "Tất cả sự kiện | Ticket Booking",
  description:
    "Khám phá và đặt vé các sự kiện âm nhạc, thể thao, hội thảo hot nhất.",
};

export default function EventsPage() {
  return (
    <>
      <EventsCarouselSection />
      <EventsFilterSection />
      <EventsGridSection />
    </>
  );
}
