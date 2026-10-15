import Image from "next/image";
import Link from "next/link";
import { CalendarDays, MapPin } from "lucide-react";
import { cn } from "cn";

import { Container } from "@/components/layout/container";
import { Button, buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { eventsListData } from "@/data/events";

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
            <Link
              key={event.id}
              href={event.href}
              className="group block"
              aria-label={`Xem chi tiết sự kiện ${event.title}`}
            >
              <article className="flex h-full flex-col overflow-hidden rounded-xl border border-border transition-all duration-300 hover:border-primary/50">
                {/* Khung ảnh Thumbnail */}
                <div className="relative aspect-4/3 w-full overflow-hidden bg-muted">
                  <Image
                    src={event.image}
                    alt={event.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  {/* Badge thể loại nổi trên ảnh */}
                  <div className="absolute left-3 top-3">
                    <Badge
                      variant="secondary"
                      className="border border-border/40 bg-background/80 font-semibold backdrop-blur-md"
                    >
                      {event.category}
                    </Badge>
                  </div>
                </div>

                {/* Khung nội dung */}
                <div className="flex flex-1 flex-col p-6">
                  {/* 1. Ngày diễn ra sự kiện — Độc lập ở trên đầu, thoáng đãng */}
                  <div className="mb-3 flex items-center gap-1.5 text-xs font-semibold text-primary">
                    <CalendarDays className="size-3.5" />
                    <time dateTime={event.dateIso}>{event.date}</time>
                  </div>

                  {/* 2. Tiêu đề sự kiện (Level 3) */}
                  <h3 className="mb-2 text-lg font-bold leading-snug text-foreground line-clamp-2 transition-colors group-hover:text-primary md:text-xl">
                    {event.title}
                  </h3>

                  {/* 3. Mô tả ngắn */}
                  <p className="mb-4 text-sm text-muted-foreground line-clamp-2">
                    {event.description}
                  </p>

                  {/* 4. Địa điểm sự kiện — Đặt ngay dưới mô tả, có truncate chống tràn chữ */}
                  <div className="mb-6 flex items-center gap-1.5 text-xs text-muted-foreground">
                    <MapPin className="size-3.5 shrink-0 text-primary" />
                    <span className="truncate">{event.location}</span>
                  </div>

                  {/* 5. Chân Card: Giá vé & Nút giả lập CTA */}
                  <div className="mt-auto flex items-center justify-between border-t border-border pt-4">
                    <span className="text-base font-bold text-primary">
                      {event.price}
                    </span>

                    <span
                      className={cn(
                        buttonVariants({ variant: "outline", size: "lg" }),
                        "pointer-events-none font-semibold transition-colors group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary",
                      )}
                    >
                      Xem chi tiết
                    </span>
                  </div>
                </div>
              </article>
            </Link>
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
