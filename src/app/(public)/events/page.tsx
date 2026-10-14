import type { Metadata } from "next";
import { EventsCarouselSection } from "@/components/sections/events/events-carousel-section";

export const metadata: Metadata = {
  title: "Tất cả sự kiện | Ticket Booking",
  description:
    "Khám phá và đặt vé các sự kiện âm nhạc, thể thao, hội thảo hot nhất.",
};

export default function EventsPage() {
  return (
    <>
      <EventsCarouselSection />
      {/* Sau này thêm: <EventsFilterSection /> */}
      {/* Sau này thêm: <EventsGridSection /> */}
    </>
  );
}
