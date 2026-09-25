import Image from "next/image";
import Link from "next/link";
import { MapPin, ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Button, buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { upcomingEventsData, upcomingTabs } from "@/data/home";

export function UpcomingEventsSection() {
  return (
    <section
      className="w-full py-12 md:py-16"
      aria-labelledby="upcoming-events-heading"
    >
      <Container>
        {/* Header Section: Tiêu đề + Tabs */}
        <div className="mb-6 flex flex-col items-start gap-4 md:mb-8 md:flex-row md:items-end md:justify-between">
          <h2
            id="upcoming-events-heading"
            className="text-2xl font-bold tracking-tight text-primary md:text-3xl"
          >
            Sự kiện sắp diễn ra
          </h2>

          {/* Mobile: vuốt ngang tab, Desktop: hiển thị đủ */}
          <div className="flex w-full gap-2 overflow-x-auto pb-2 [-ms-overflow-style:none] scrollbar-none [&::-webkit-scrollbar]:hidden md:w-auto md:pb-0">
            {upcomingTabs.map((tab, index) => (
              <Button
                key={tab}
                variant={index === 0 ? "default" : "outline"}
                className={cn(
                  index !== 0 &&
                    "bg-transparent text-muted-foreground hover:text-primary",
                )}
              >
                {tab}
              </Button>
            ))}
          </div>
        </div>

        {/* Danh sách sự kiện: Vuốt ngang (Mobile) - Grid (Desktop) */}
        <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory [-ms-overflow-style:none] scrollbar-none [&::-webkit-scrollbar]:hidden md:grid md:grid-cols-2 lg:grid-cols-4 md:gap-6 lg:gap-8 md:pb-0">
          {upcomingEventsData.map((event) => (
            <Link
              key={event.id}
              href={event.href}
              className="w-[80vw] shrink-0 snap-start sm:w-[45vw] md:w-auto"
              aria-label={`Xem chi tiết sự kiện ${event.title}`}
            >
              {/* Thẻ sự kiện dùng Shadcn Card */}
              <article className="group rounded-xl flex h-full flex-col overflow-hidden border border-transparent bg-transparent p-0 ring-0 transition-all hover:border-border hover:bg-muted/30">
                {/* Thumbnail Box */}
                <div className="relative aspect-4/3 w-full overflow-hidden rounded-xl bg-muted">
                  <Image
                    src={event.image}
                    alt={event.title}
                    fill
                    sizes="(max-width: 768px) 80vw, (max-width: 1024px) 45vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Badge giá vé dùng Shadcn Badge */}
                  <Badge
                    variant="secondary"
                    className="absolute right-3 top-3 border-none bg-background/90 text-xs font-bold text-primary backdrop-blur-md"
                  >
                    {event.price}
                  </Badge>
                </div>

                {/* Event Info */}
                <div className="flex flex-col p-4">
                  <div className="mb-2 flex items-center justify-between gap-2 text-xs">
                    <time
                      dateTime={event.dateIso}
                      className="font-bold uppercase tracking-wider text-primary shrink-0"
                    >
                      {event.date}
                    </time>
                    <span className="truncate font-medium text-muted-foreground">
                      {event.category}
                    </span>
                  </div>
                  <h3 className="line-clamp-2 min-h-12 text-lg font-bold text-primary">
                    {event.title}
                  </h3>
                  <div className="mt-3 flex items-center text-sm text-muted-foreground">
                    <MapPin
                      className="mr-1 h-4 w-4 shrink-0"
                      aria-hidden="true"
                    />
                    <span className="truncate">{event.location}</span>
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>

        {/* Button Xem thêm toàn bộ dưới cùng */}
        <div className="mt-10 flex justify-center md:mt-12">
          <Link
            href="/events"
            className={cn(
              buttonVariants({ variant: "outline" }),
              "px-8 py-6 font-bold",
            )}
            aria-label="Xem toàn bộ lịch trình"
          >
            Xem toàn bộ lịch trình
            <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
