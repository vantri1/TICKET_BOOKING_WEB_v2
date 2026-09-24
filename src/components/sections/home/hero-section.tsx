import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import Image from "next/image";
import { Search, MapPin, Star, Ticket } from "lucide-react";
import { TextMask } from "@/components/shared/text-mask";
import { heroContent, cities, partnerLogos } from "@/data/home";
import { Container } from "@/components/layout/container";

export function HeroSection() {
  return (
    <section className="w-full py-16 md:py-24" aria-labelledby="hero-heading">
      <Container className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
        {/* ═══ CỘT TRÁI ═══ */}
        <div className="flex flex-col gap-8 overflow-hidden text-center lg:text-left">
          {/* Tiêu đề h1 + TextMask */}
          <h1
            id="hero-heading"
            className="text-4xl font-bold tracking-tight text-primary md:text-5xl md:leading-14"
          >
            {heroContent.title}{" "}
            <TextMask variant="moving-image" imageSrc={heroContent.imageMask}>
              {heroContent.highlight}
            </TextMask>{" "}
            {heroContent.titleEnd}
          </h1>

          {/* Mô tả */}
          <p className="mx-auto max-w-xl text-lg text-muted-foreground lg:mx-0">
            {heroContent.description}
          </p>

          {/* ── Thanh tìm kiếm (form chuẩn SEO) ── */}
          <form
            action="/events"
            method="GET"
            className="relative z-10 mt-4 flex flex-col items-center gap-4 rounded-3xl border border-border/50 bg-background/80 p-4 backdrop-blur-md transition-all md:flex-row md:gap-2 md:rounded-full md:p-2"
            aria-label="Tìm kiếm sự kiện"
          >
            <div className="flex w-full flex-row items-center gap-1 border-b border-border/50 pb-4 md:w-auto md:flex-1 md:border-b-0 md:pb-0">
              {/* Input Search — dùng Shadcn Input */}
              <div className="flex flex-1 items-center gap-2 border-r border-border/50 px-2 md:px-4">
                <Search
                  className="h-5 w-5 shrink-0 text-muted-foreground"
                  aria-hidden="true"
                />
                <Input
                  name="q"
                  type="text"
                  placeholder={heroContent.searchPlaceholder}
                  aria-label="Tìm kiếm sự kiện hoặc nghệ sĩ"
                  className="border-none rounded-none bg-transparent dark:bg-transparent px-0 text-sm shadow-none placeholder:text-muted-foreground focus-visible:ring-0 md:text-base"
                />
              </div>

              {/* Select City — dùng Shadcn Select */}
              <div className="flex flex-1 items-center gap-2 px-2 md:px-4">
                <MapPin
                  className="h-5 w-5 shrink-0 text-muted-foreground"
                  aria-hidden="true"
                />
                <Select name="city">
                  <SelectTrigger
                    aria-label="Chọn thành phố"
                    className="border-none bg-transparent dark:bg-transparent px-0 text-sm shadow-none focus:ring-0 md:text-base [&>span]:truncate"
                  >
                    <SelectValue
                      placeholder={heroContent.locationPlaceholder}
                    />
                  </SelectTrigger>
                  <SelectContent>
                    {cities.map((city) => (
                      <SelectItem key={city.value} value={city.value}>
                        {city.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Button Search — dùng Shadcn Button */}
            <Button
              type="submit"
              className="w-full px-8 py-6 font-bold transition-all hover:scale-105 active:scale-95 md:w-auto"
            >
              Tìm kiếm
            </Button>
          </form>

          {/* ── Partner Marquee ── */}
          <div className="mask-horizontal mt-6 w-full overflow-hidden">
            <div className="flex w-max animate-marquee-left text-2xl font-bold uppercase tracking-widest text-muted-foreground opacity-30">
              {[...Array(2)].map((_, i) => (
                <div key={i} className="flex gap-12 pr-12">
                  {partnerLogos.map((name) => (
                    <span key={`${name}-${i}`}>{name}</span>
                  ))}
                </div>
              ))}
            </div>
            <div className="mt-3 flex w-max animate-marquee-right text-2xl font-bold uppercase tracking-widest text-muted-foreground opacity-30">
              {[...Array(2)].map((_, i) => (
                <div key={i} className="flex gap-12 pr-12">
                  {[...partnerLogos].reverse().map((name) => (
                    <span key={`${name}-r-${i}`}>{name}</span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ═══ CỘT PHẢI: Ảnh + Floating Ticket ═══ */}
        <div className="group relative hidden h-125 w-full animate-float-hero overflow-hidden rounded-lg shadow-2xl lg:block lg:h-150">
          {/* Next.js Image — tối ưu hiệu năng */}
          <Image
            src={heroContent.image}
            alt="Không gian âm nhạc sống động"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/10" />

          {/* Floating Ticket — dùng Shadcn Card + Badge + Separator */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center p-8">
            <Card className="w-full max-w-sm rotate-3 transform border-none transition-transform duration-500 group-hover:rotate-0">
              <CardHeader className="flex flex-row items-start justify-between space-y-0">
                <div>
                  <Badge
                    variant="secondary"
                    className="text-[10px] uppercase tracking-widest"
                  >
                    VÉ VIP
                  </Badge>
                  <p className="mt-2 text-2xl font-bold text-primary">
                    ONE WAY
                  </p>
                </div>
                <Ticket className="h-6 w-6 text-primary" />
              </CardHeader>
              <Separator className="border-dashed" />
              <CardContent className="flex items-end justify-between pt-4">
                <div>
                  <span className="block text-xs text-muted-foreground">
                    Hôm nay
                  </span>
                  <span className="mt-1 block text-2xl font-bold text-primary">
                    20:00
                  </span>
                </div>
                <div className="flex gap-1">
                  {[...Array(3)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-primary text-primary"
                    />
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </Container>
    </section>
  );
}
