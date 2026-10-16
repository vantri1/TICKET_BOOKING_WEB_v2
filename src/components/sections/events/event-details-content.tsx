import Image from "next/image";
import { Info, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { EventItem } from "@/data/events";

interface EventDetailsContentProps {
  event: EventItem;
}

const SCHEDULE_ITEMS = [
  { time: "19:00", title: "Đón khách & Tiệc nhẹ", active: true },
  { time: "20:00", title: "Tiết mục mở màn" },
  { time: "21:30", title: "Nghỉ giải lao" },
  { time: "21:45", title: "Biểu diễn Giao hưởng Điện tử" },
  { time: "23:30", title: "Bế mạc sự kiện", active: true },
];

export function EventDetailsContent({ event }: EventDetailsContentProps) {
  return (
    <div className="flex flex-col gap-10 lg:col-span-8">
      {/* 1. Giới thiệu sự kiện */}
      <section aria-labelledby="about-event-heading">
        <h2
          id="about-event-heading"
          className="text-2xl font-bold tracking-tight text-foreground md:text-3xl"
        >
          Về sự kiện
        </h2>
        <div className="mt-4 space-y-4 text-base leading-relaxed text-muted-foreground">
          <p>{event.description}</p>
          <p>
            Sự kiện hứa hẹn mang đến một trải nghiệm thính giác và thị giác chưa
            từng có. Sự giao thoa tinh tế giữa âm thanh đương đại và các nghệ sĩ
            hàng đầu tạo ra một không gian nghệ thuật đa chiều, vươn xa khỏi
            những giới hạn thông thường.
          </p>

          <h3 className="pt-4 text-lg font-bold text-foreground">
            Điểm nổi bật của chương trình
          </h3>
          <ul className="list-disc space-y-2 pl-5 font-medium text-foreground/80">
            <li>
              Dàn dựng sân khấu chuẩn quốc tế với hệ thống âm thanh, ánh sáng
              hiện đại.
            </li>
            <li>Sự góp mặt của các nghệ sĩ và khách mời tên tuổi.</li>
            <li>Hiệu ứng visual 3D mapping tương tác mãn nhãn.</li>
            <li>Khu vực check-in nghệ thuật và quà tặng lưu niệm độc quyền.</li>
          </ul>
        </div>
      </section>

      {/* 2. Bản đồ địa điểm */}
      <section aria-labelledby="location-map-heading" className="space-y-4">
        <h3
          id="location-map-heading"
          className="text-xl font-bold text-foreground"
        >
          Bản đồ vị trí
        </h3>
        <div className="h-64 w-full overflow-hidden rounded-2xl border border-border bg-muted md:h-80">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3724.113115878411!2d105.85532551533207!3d21.02815969317544!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3135abeb17f3bd19%3A0xc3c544e3e3eb238b!2zTmjDoCBIw6F0IEzhu5tuIEjDoCBO4buZaQ!5e0!3m2!1svi!2s!4v1700000000000!5m2!1svi!2s"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title={`Bản đồ địa điểm ${event.location}`}
          />
        </div>
      </section>

      {/* 3. Lịch trình sự kiện (Timeline) */}
      <section aria-labelledby="schedule-heading">
        <h3
          id="schedule-heading"
          className="mb-6 text-xl font-bold text-foreground"
        >
          Lịch trình sự kiện
        </h3>
        <div className="relative space-y-6 before:absolute before:bottom-2 before:left-1.75 before:top-2 before:w-0.5 before:bg-border">
          {SCHEDULE_ITEMS.map((item) => (
            <div key={item.time} className="relative pl-8">
              <div
                className={`absolute left-0 top-1.5 size-4 rounded-full border-4 border-background ${
                  item.active ? "bg-primary" : "bg-border"
                }`}
              />
              <div className="text-xs font-bold uppercase text-muted-foreground">
                {item.time}
              </div>
              <div className="font-semibold text-foreground">{item.title}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Lưu ý quan trọng */}
      <section
        aria-labelledby="important-notes-heading"
        className="rounded-2xl border border-destructive/20 bg-destructive/5 p-6 md:p-8"
      >
        <h3
          id="important-notes-heading"
          className="mb-4 flex items-center gap-2 text-lg font-bold text-destructive"
        >
          <Info className="size-5 shrink-0" />
          Lưu ý quan trọng
        </h3>
        <ul className="space-y-2.5 text-sm font-medium text-foreground/80">
          <li className="flex gap-2">
            <span className="font-bold text-foreground">•</span>
            <span>
              <strong>Trang phục:</strong> Lịch sự, phù hợp với không gian sự
              kiện.
            </span>
          </li>
          <li className="flex gap-2">
            <span className="font-bold text-foreground">•</span>
            <span>Vui lòng không mang theo đồ ăn thức uống từ bên ngoài.</span>
          </li>
          <li className="flex gap-2">
            <span className="font-bold text-foreground">•</span>
            <span>
              Có mặt trước giờ bắt đầu ít nhất 30 phút để hoàn tất thủ tục soát
              vé và ổn định chỗ ngồi.
            </span>
          </li>
        </ul>
      </section>

      {/* 5. Thông tin đơn vị tổ chức */}
      <section
        aria-labelledby="organizer-heading"
        className="rounded-2xl border border-border bg-card/40 p-6 md:p-8"
      >
        <h3
          id="organizer-heading"
          className="mb-6 text-lg font-bold text-foreground"
        >
          Đơn vị tổ chức
        </h3>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Image
              src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=150"
              alt="Logo đơn vị tổ chức"
              width={64}
              height={64}
              className="size-16 rounded-full border border-border object-cover"
            />
            <div>
              <div className="text-base font-bold text-foreground">
                Luxe Entertainment Group
              </div>
              <div className="text-sm text-muted-foreground">
                Đã tổ chức 42 sự kiện thành công
              </div>
            </div>
          </div>
          <Button
            variant="outline"
            className="border-foreground/30 font-semibold text-foreground"
          >
            <UserPlus className="mr-2 size-4" />
            Theo dõi
          </Button>
        </div>
      </section>
    </div>
  );
}
