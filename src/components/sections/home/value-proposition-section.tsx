import { Container } from "@/components/layout/container";
import { Separator } from "@/components/ui/separator";
import { valuePropositions } from "@/data/home";

export function ValuePropositionSection() {
  return (
    <section
      className="w-full py-12 md:py-16"
      aria-labelledby="value-proposition-heading"
    >
      {/* Đường phân cách chuẩn Shadcn UI */}
      <Separator className="mb-12 md:mb-16" />

      <Container>
        {/* Section Header: Căn giữa, tiêu đề tím chuẩn mực đồng bộ toàn trang */}
        <div className="mb-10 text-center md:mb-14">
          <h2
            id="value-proposition-heading"
            className="text-2xl font-bold tracking-tight text-primary md:text-3xl"
          >
            Vì sao hàng triệu người chọn TicketLuxe?
          </h2>
        </div>

        {/* Grid 4 cột Desktop, 2 cột Tablet, 1 cột Mobile */}
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-12">
          {valuePropositions.map((prop) => {
            const Icon = prop.icon;
            return (
              <article
                key={prop.id}
                className="group flex flex-col items-center text-center"
              >
                {/* Icon Container: Phẳng, bo tròn lớn, đổi màu khi hover */}
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-muted text-primary transition-all duration-300 group-hover:scale-105 group-hover:bg-primary group-hover:text-primary-foreground md:mb-6 md:h-20 md:w-20">
                  <Icon
                    className="h-8 w-8 md:h-10 md:w-10"
                    aria-hidden="true"
                  />
                </div>

                {/* Tiêu đề tính năng */}
                <h3 className="mb-2 text-lg font-bold text-primary md:text-xl">
                  {prop.title}
                </h3>

                {/* Mô tả tính năng */}
                <p className="text-sm leading-relaxed text-muted-foreground md:text-base">
                  {prop.description}
                </p>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
