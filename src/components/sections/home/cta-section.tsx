import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/container";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ctaStats } from "@/data/home";

export function CtaSection() {
  return (
    <section className="w-full py-12 md:py-20" aria-labelledby="cta-heading">
      <Container>
        {/* Banner Card bo tròn lớn với màu tím Primary */}
        <div className="group relative overflow-hidden rounded-xl bg-primary">
          <div className="grid md:grid-cols-2">
            {/* Cột Trái: Nội dung & Nút bấm */}
            <div className="relative z-10 flex flex-col justify-center p-8 md:p-12 lg:p-16">
              <h2
                id="cta-heading"
                className="mb-4 text-3xl font-extrabold tracking-tight text-primary-foreground md:text-4xl lg:text-5xl"
              >
                Sẵn sàng tổ chức sự kiện của riêng bạn?
              </h2>
              <p className="mb-8 text-base text-primary-foreground/80 md:text-lg">
                Tham gia cùng hàng ngàn nhà tổ chức đang sử dụng nền tảng của
                chúng tôi để quản lý, phân phối và bán vé sự kiện một cách
                chuyên nghiệp và tối ưu nhất.
              </p>

              {/* Nhóm Nút Navigation chuẩn WAI-ARIA & Polymorphism */}
              <div className="flex flex-col gap-4 sm:flex-row">
                <Link
                  href="/organizer/create"
                  className={cn(
                    buttonVariants({ variant: "secondary", size: "lg" }),
                    "px-8 py-6 font-bold hover:bg-primary-foreground/90",
                  )}
                  aria-label="Tạo sự kiện ngay bây giờ"
                >
                  Tạo sự kiện ngay
                  <ArrowRight className="ml-2 h-5 w-5" aria-hidden="true" />
                </Link>
                <Link
                  href="/organizer"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "px-8 py-6 font-bold border-primary-foreground/30 bg-transparent text-primary-foreground hover:text-primary-foreground/90 hover:bg-primary-foreground/10 dark:border-primary-foreground/30 dark:bg-transparent dark:text-primary-foreground dark:hover:bg-primary-foreground/10",
                  )}
                  aria-label="Tìm hiểu thêm về nền tảng dành cho nhà tổ chức"
                >
                  Tìm hiểu thêm
                </Link>
              </div>

              {/* Social Proof Stats */}
              <div className="mt-10 grid grid-cols-3 gap-4 border-t border-primary-foreground/20 pt-8">
                {ctaStats.map((stat) => (
                  <div key={stat.id} className="flex flex-col">
                    <span className="text-xl font-bold text-primary-foreground lg:text-3xl">
                      {stat.value}
                    </span>
                    <span className="text-xs text-primary-foreground/75 lg:text-sm">
                      {stat.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Cột Phải: Hình ảnh với Next.js Image & Gradient Overlay */}
            <div className="relative hidden w-full overflow-hidden md:block">
              {/* Vệt gradient mượt mà nối liền phần chữ sang ảnh theo chuẩn Tailwind v4 */}
              <div
                className="absolute inset-0 z-10 bg-linear-to-t from-primary/90 to-transparent md:w-32 md:bg-linear-to-r md:from-primary md:to-transparent"
                aria-hidden="true"
              />
              <Image
                src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=2070&auto=format&fit=crop"
                alt="Nhà tổ chức sự kiện chuyên nghiệp cùng TicketLuxe"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
