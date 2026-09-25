import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/layout/container";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { featuredEventsData } from "@/data/home";
import { Separator } from "@/components/ui/separator";

export function FeaturedEventsSection() {
  const { main, secondary } = featuredEventsData;

  return (
    <section
      className="w-full py-12 md:py-16"
      aria-labelledby="featured-events-heading"
    >
      <Container>
        {/* Tiêu đề Section */}
        <div className="mb-8">
          <h2
            id="featured-events-heading"
            className="text-2xl font-bold tracking-tight text-foreground md:text-3xl"
          >
            Sự kiện nổi bật
          </h2>
        </div>

        {/* Lưới Grid: Mobile 1 cột, Desktop 12 cột (8 cho sự kiện chính, 4 cho sự kiện phụ) */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:gap-6">
          {/* ═══ SỰ KIỆN CHÍNH (8 CỘT) ═══ */}
          <article className="group relative flex h-125 flex-col overflow-hidden rounded-2xl lg:col-span-8 lg:h-150">
            {/* Ảnh dùng Next.js Image tối ưu */}
            <Image
              src={main.image}
              alt={main.title}
              fill
              sizes="(max-width: 1024px) 100vw, 66vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            {/* Lớp phủ mờ Gradient gốc */}
            <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/30 to-transparent" />

            {/* Badge đếm ngược — Giữ nguyên 100% style kính mờ gốc */}
            {main.countdown && (
              <div className="absolute left-4 top-4 min-w-40 rounded-xl border border-border bg-background/95 p-4 backdrop-blur-md md:left-6 md:top-6 md:min-w-45">
                <span className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                  Thời gian còn lại
                </span>
                <time
                  className="text-lg font-bold tracking-widest text-primary md:text-xl"
                  dateTime={main.countdown.isoDuration}
                >
                  {main.countdown.time}
                </time>
                <Separator className="my-3 border-t border-dashed border-border/50 bg-transparent" />
                <span className="mb-1 block text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                  Giá từ
                </span>
                <div className="text-sm font-bold text-primary">
                  {main.price}
                </div>
              </div>
            )}

            {/* Nội dung sự kiện chính */}
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
              <span className="mb-4 inline-block rounded-full border border-white/20 bg-black/50 px-3 py-1 text-xs font-medium uppercase tracking-wider text-white backdrop-blur-md">
                {main.category}
              </span>
              <h3 className="mb-3 text-2xl font-bold leading-tight text-white md:text-4xl lg:text-5xl">
                {main.title}
              </h3>
              {main.description && (
                <p className="mb-6 max-w-2xl text-sm text-gray-200 md:text-base lg:text-lg">
                  {main.description}
                </p>
              )}
              {/* Nút to bản, căng lực và hiệu ứng nhún nhảy y hệt code gốc */}
              <Link
                href={main.href}
                className={cn(
                  buttonVariants({ variant: "secondary" }),
                  "w-full px-6 py-6 font-bold transition-all hover:scale-105 active:scale-95 md:w-auto",
                )}
                aria-label={`Tham gia ngay sự kiện ${main.title}`}
              >
                THAM GIA NGAY
                <ArrowUpRight className="ml-2 h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </article>

          {/* ═══ 2 SỰ KIỆN PHỤ (4 CỘT) ═══ */}
          <div className="flex h-125 flex-col gap-4 lg:col-span-4 lg:h-150 lg:gap-6">
            {secondary.map((event) => (
              <article
                key={event.id}
                className="group relative flex flex-1 flex-col overflow-hidden rounded-2xl"
              >
                <Link
                  href={event.href}
                  className="absolute inset-0 z-10"
                  aria-label={`Xem chi tiết sự kiện ${event.title}`}
                />
                <Image
                  src={event.image}
                  alt={event.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/40 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <span className="mb-2 block text-[10px] font-bold uppercase tracking-wider text-gray-300">
                    <time dateTime={event.dateIso}>{event.date}</time> •{" "}
                    {event.category}
                  </span>
                  <h3 className="mb-2 text-xl font-bold text-white">
                    {event.title}
                  </h3>
                  <span className="text-sm font-bold text-gray-300">
                    Từ {event.price}
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Nút Khám phá thêm dưới cùng — To đẹp và nổi bật */}
        <div className="mt-10 flex justify-center md:mt-12">
          <Link
            href="/events"
            className={cn(buttonVariants(), "px-8 py-6 font-bold")}
            aria-label="Khám phá các sự kiện nổi bật khác"
          >
            Khám phá sự kiện khác
          </Link>
        </div>
      </Container>
    </section>
  );
}
