import Image from "next/image";
import { Container } from "@/components/layout/container";
import { Badge } from "@/components/ui/badge";
import type { EventItem } from "@/data/events";

interface EventDetailsHeroProps {
  event: EventItem;
}

export function EventDetailsHero({ event }: EventDetailsHeroProps) {
  return (
    <section
      aria-labelledby="event-hero-title"
      className="relative flex h-125 w-full flex-col justify-end md:h-150"
    >
      {/* 1. Ảnh nền tối ưu hiệu năng LCP với Next.js Image */}
      <Image
        src={event.image}
        alt={event.title}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />

      {/* 2. Lớp phủ Gradient chuẩn Tailwind v4 */}
      <div
        className="absolute inset-0 bg-linear-to-t from-black/90 via-black/40 to-transparent"
        aria-hidden="true"
      />

      {/* 3. Nội dung gióng hàng bằng Container */}
      <div className="relative z-10 w-full pb-10 md:pb-16">
        <Container>
          {/* Badge thể loại — Không còn class thừa text-xs */}
          <Badge
            variant="outline"
            className="mb-4 border-white/30 bg-white/10 px-3 py-1 font-semibold text-white backdrop-blur-md"
          >
            {event.category}
          </Badge>

          {/* Tiêu đề chính h1 duy nhất của trang */}
          <h1
            id="event-hero-title"
            className="mb-4 max-w-4xl text-3xl font-extrabold tracking-tight text-white md:text-5xl lg:text-6xl"
          >
            {event.title}
          </h1>

          {/* Mô tả ngắn */}
          <p className="max-w-2xl text-base font-medium text-white/80 md:text-lg">
            {event.description}
          </p>
        </Container>
      </div>
    </section>
  );
}
