"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import Autoplay from "embla-carousel-autoplay";
import { MapPin, CalendarDays } from "lucide-react";
import { cn } from "cn";

import { Container } from "@/components/layout/container";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselPrevious,
  CarouselNext,
} from "@/components/ui/carousel";
import { featuredCarouselEvents } from "@/data/events";

export function EventsCarouselSection() {
  const plugin = React.useMemo(
    () => Autoplay({ delay: 5000, stopOnInteraction: true }),
    [],
  );

  return (
    <section
      aria-labelledby="events-carousel-heading"
      className="w-full py-6 md:py-8"
    >
      <Container>
        {/* Hidden heading for WAI-ARIA landmark requirement */}
        <h1 id="events-carousel-heading" className="sr-only">
          Khám phá tất cả sự kiện và vé nổi bật
        </h1>

        <div className="relative w-full">
          <Carousel
            plugins={[plugin]}
            className="w-full group"
            onMouseEnter={plugin.stop}
            onMouseLeave={plugin.reset}
            opts={{
              loop: true,
            }}
          >
            <CarouselContent>
              {featuredCarouselEvents.map((event, index) => (
                <CarouselItem key={event.id}>
                  <article className="relative h-100 w-full overflow-hidden rounded-3xl border border-border md:h-125">
                    {/* Tối ưu ảnh đại diện bằng Next.js Image */}
                    <Image
                      src={event.image}
                      alt={event.title}
                      fill
                      priority={index === 0}
                      sizes="(max-width: 768px) 100vw, 1280px"
                      className="object-cover transition-transform duration-700 hover:scale-105"
                    />

                    {/* Gradient Overlay dùng Tailwind v4 token */}
                    <div className="absolute inset-0 bg-linear-to-t from-black/95 via-black/40 to-transparent" />

                    {/* Content */}
                    <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-12 lg:p-16">
                      {/* Badges thông tin */}
                      <div className="mb-4 flex flex-wrap items-center gap-2">
                        <Badge
                          variant="outline"
                          className="border-white/30 bg-white/10 px-3 py-1 font-semibold text-white backdrop-blur-md"
                        >
                          {event.category}
                        </Badge>
                        <Badge
                          variant="outline"
                          className="border-white/30 bg-white/10 px-3 py-1 font-semibold text-white backdrop-blur-md"
                        >
                          <MapPin />
                          <span>{event.location}</span>
                        </Badge>
                        <Badge
                          variant="outline"
                          className="border-white/30 bg-white/10 px-3 py-1 font-semibold text-white backdrop-blur-md"
                        >
                          <CalendarDays />
                          <time dateTime={event.dateIso}>{event.date}</time>
                        </Badge>
                      </div>

                      {/* Heading level 3 cho item con */}
                      <h3 className="mb-3 max-w-4xl text-2xl font-bold tracking-tight text-white md:text-4xl lg:text-5xl">
                        {event.title}
                      </h3>

                      <p className="mb-6 max-w-2xl line-clamp-2 text-sm font-medium text-white/80 md:text-base">
                        {event.description}
                      </p>

                      {/* Navigation CTA: Dùng Link thay vì Button */}
                      <div className="flex flex-wrap items-center gap-3">
                        <Link
                          href={event.href}
                          className={cn(
                            buttonVariants({ variant: "default" }),
                            "bg-white px-8 py-6 font-bold text-black hover:bg-white/90 dark:bg-white dark:text-black dark:hover:bg-white/90",
                          )}
                        >
                          Mua vé ngay
                        </Link>
                        <Link
                          href={event.href}
                          className={cn(
                            buttonVariants({ variant: "outline" }),
                            "border-white/30 bg-transparent px-8 py-6 font-bold text-white hover:bg-white/10 hover:text-white/80 dark:border-white/30 dark:bg-transparent dark:text-white dark:hover:bg-white/10 dark:hover:text-white/80",
                          )}
                        >
                          Xem chi tiết
                        </Link>
                      </div>
                    </div>
                  </article>
                </CarouselItem>
              ))}
            </CarouselContent>

            {/* Các nút điều hướng thủ công ẩn trên mobile, hiện trên desktop */}
            <CarouselPrevious
              size={"icon-lg"}
              className="left-4 hidden md:flex opacity-0 transition-opacity duration-300 group-hover:opacity-100 border-white/20 bg-white/10 text-white backdrop-blur-md hover:bg-black/70 hover:text-white dark:border-white/20 dark:bg-white/10 dark:text-white dark:hover:bg-black/70"
            />
            <CarouselNext
              size={"icon-lg"}
              className="right-4 hidden md:flex opacity-0 transition-opacity duration-300 group-hover:opacity-100 border-white/20 bg-white/10 text-white backdrop-blur-md hover:bg-black/70 hover:text-white dark:border-white/20 dark:bg-white/10 dark:text-white dark:hover:bg-black/70"
            />
          </Carousel>
        </div>
      </Container>
    </section>
  );
}
