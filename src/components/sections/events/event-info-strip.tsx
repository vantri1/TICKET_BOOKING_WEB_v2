import { CalendarDays, Clock, MapPin, Share2, Heart } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import type { EventItem } from "@/data/events";

interface EventInfoStripProps {
  event: EventItem;
}

export function EventInfoStrip({ event }: EventInfoStripProps) {
  return (
    <section
      aria-label="Thông tin nhanh về sự kiện"
      className="border-b border-border bg-background py-5 md:py-6"
    >
      <Container className="flex flex-wrap items-center justify-between gap-6">
        {/* Nhóm thông tin chi tiết */}
        <div className="flex flex-wrap items-center gap-6 md:gap-10">
          {/* 1. Ngày diễn ra */}
          <div className="flex items-center gap-3">
            <CalendarDays
              className="size-8 text-muted-foreground"
              aria-hidden="true"
            />
            <div>
              <span className="block text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                Ngày
              </span>
              <time
                dateTime={event.dateIso}
                className="text-sm font-bold text-foreground md:text-base"
              >
                {event.date}
              </time>
            </div>
          </div>

          <Separator orientation="vertical" className="hidden h-10 md:block" />

          {/* 2. Khung giờ */}
          <div className="flex items-center gap-3">
            <Clock
              className="size-8 text-muted-foreground"
              aria-hidden="true"
            />
            <div>
              <span className="block text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                Thời gian
              </span>
              <span className="text-sm font-bold text-foreground md:text-base">
                {event.time || "19:00 - 22:00"}
              </span>
            </div>
          </div>

          <Separator orientation="vertical" className="hidden h-10 lg:block" />

          {/* 3. Địa điểm & Địa chỉ cụ thể */}
          <div className="flex items-center gap-3">
            <MapPin
              className="size-8 text-muted-foreground"
              aria-hidden="true"
            />
            <div>
              <span className="block text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                Địa điểm
              </span>
              <div className="text-sm font-bold text-foreground md:text-base">
                {event.location}
                {event.address && (
                  <span className="ml-2 hidden text-xs font-normal text-muted-foreground md:inline">
                    ({event.address})
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Nhóm nút tương tác — Đã dọn sạch class thừa, đầy đủ aria-label */}
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="icon"
            aria-label="Chia sẻ sự kiện"
            className="transition-transform hover:scale-105"
          >
            <Share2 className="size-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            aria-label="Lưu vào danh sách yêu thích"
            className="transition-transform hover:scale-105"
          >
            <Heart className="size-4" />
          </Button>
        </div>
      </Container>
    </section>
  );
}
