import Image from "next/image";
import Link from "next/link";
import { CalendarDays, MapPin } from "lucide-react";
import { cn } from "cn";

import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { EventItem } from "@/data/events";

export interface EventCardProps {
  event: EventItem;
  /** Cho phép ẩn/hiện mô tả ngắn. Mặc định: true */
  showDescription?: boolean;
  /** Cho phép ẩn/hiện nút 'Xem chi tiết'. Mặc định: true */
  showCta?: boolean;
  /** Tùy chọn thẻ tiêu đề (h2 hoặc h3) để không nhảy cóc heading SEO. Mặc định: "h3" */
  headingLevel?: "h2" | "h3";
  /** Tùy biến tỉ lệ khung ảnh thumbnail. Mặc định: "aspect-4/3" */
  aspectRatio?: string;
  /** Class tùy biến thêm cho thẻ article */
  className?: string;
}

export function EventCard({
  event,
  showDescription = true,
  showCta = true,
  headingLevel = "h3",
  aspectRatio = "aspect-4/3",
  className,
}: EventCardProps) {
  const HeadingTag = headingLevel;

  return (
    <Link
      href={event.href}
      className="group block h-full"
      aria-label={`Xem chi tiết sự kiện ${event.title}`}
    >
      <article
        className={cn(
          "flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card/20 transition-all duration-300 hover:border-primary/50",
          className,
        )}
      >
        {/* 1. Khung ảnh Thumbnail */}
        <div
          className={cn(
            "relative w-full overflow-hidden bg-muted",
            aspectRatio,
          )}
        >
          <Image
            src={event.image}
            alt={event.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute left-3 top-3">
            <Badge
              variant="secondary"
              className="border rounded-xs border-border/40 bg-background/80 font-semibold backdrop-blur-md"
            >
              {event.category}
            </Badge>
          </div>
        </div>

        {/* 2. Khung nội dung */}
        <div className="flex flex-1 flex-col p-5">
          {/* Ngày diễn ra */}
          <div className="mb-2.5 flex items-center gap-1.5 text-xs font-semibold text-primary">
            <CalendarDays className="size-3.5" />
            <time dateTime={event.dateIso}>{event.date}</time>
          </div>

          {/* Tiêu đề */}
          <HeadingTag className="mb-2 text-lg font-bold leading-snug text-foreground line-clamp-2 transition-colors group-hover:text-primary">
            {event.title}
          </HeadingTag>

          {/* Mô tả ngắn (Tùy chọn) */}
          {showDescription && (
            <p className="mb-4 text-sm text-muted-foreground line-clamp-2">
              {event.description}
            </p>
          )}

          {/* Địa điểm */}
          <div className="mb-5 flex items-center gap-1.5 text-xs text-muted-foreground">
            <MapPin className="size-3.5 shrink-0 text-primary" />
            <span className="truncate">{event.location}</span>
          </div>

          {/* Chân Card: Giá vé & CTA (Tùy chọn) */}
          <div className="mt-auto flex items-center justify-between border-t border-border pt-4">
            <span className="text-base font-bold text-primary">
              {event.price}
            </span>

            {showCta && (
              <span
                className={cn(
                  buttonVariants({ variant: "outline", size: "sm" }),
                  "pointer-events-none font-semibold transition-colors group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground",
                )}
              >
                Xem chi tiết
              </span>
            )}
          </div>
        </div>
      </article>
    </Link>
  );
}
