import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "cn";

import { Container } from "@/components/layout/container";
import { buttonVariants } from "@/components/ui/button";
import { EventCard } from "@/components/shared/event-card";
import { getRelatedEvents, type EventItem } from "@/data/events";

interface RelatedEventsSectionProps {
  currentEvent: EventItem;
}

export function RelatedEventsSection({
  currentEvent,
}: RelatedEventsSectionProps) {
  const relatedEvents = getRelatedEvents(currentEvent.id, 3);

  if (relatedEvents.length === 0) return null;

  return (
    <section
      aria-labelledby="related-events-heading"
      className="w-full border-t border-border py-12 md:py-16"
    >
      <Container>
        {/* Header Section */}
        <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2
              id="related-events-heading"
              className="text-2xl font-bold tracking-tight text-foreground md:text-3xl"
            >
              Sự kiện tương tự
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Khám phá các sự kiện thuộc chủ đề{" "}
              <span className="font-medium text-foreground">
                {currentEvent.category}
              </span>{" "}
              và các sự kiện hấp dẫn khác
            </p>
          </div>

          <Link
            href="/events"
            className={cn(
              buttonVariants({ variant: "ghost", size: "sm" }),
              "gap-1 text-primary",
            )}
          >
            <span>Xem tất cả sự kiện</span>
            <ArrowRight className="size-4" />
          </Link>
        </div>

        {/* Lưới 3 sự kiện: Bạn có thể bật/tắt showDescription hoặc showCta tùy ý! */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {relatedEvents.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              showDescription={false}
              showCta={false}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}
