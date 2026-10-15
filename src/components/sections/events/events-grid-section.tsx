import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { eventsListData } from "@/data/events";
import { EventCard } from "@/components/shared/event-card";

export function EventsGridSection() {
  return (
    <section
      aria-labelledby="events-grid-heading"
      className="w-full py-8 md:py-12"
    >
      <Container>
        {/* Header danh sách */}
        <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2
              id="events-grid-heading"
              className="text-2xl font-bold tracking-tight text-foreground md:text-3xl"
            >
              Danh sách sự kiện
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Tìm thấy {eventsListData.length} sự kiện phù hợp
            </p>
          </div>
        </div>

        {/* Lưới Grid: 3 cột Desktop, 2 cột Tablet, 1 cột Mobile */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {eventsListData.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>

        {/* Nút Tải thêm sự kiện */}
        <div className="mt-12 flex justify-center">
          <Button variant="outline" size="lg" className="px-8 py-6 font-bold">
            Tải thêm sự kiện
          </Button>
        </div>
      </Container>
    </section>
  );
}
