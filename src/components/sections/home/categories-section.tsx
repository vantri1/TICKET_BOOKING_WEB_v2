import Link from "next/link";
import { Container } from "@/components/layout/container";
import { categories } from "@/data/home";

export function CategoriesSection() {
  return (
    <section
      className="w-full py-8 md:py-12"
      aria-labelledby="categories-heading"
    >
      <Container>
        {/* Tiêu đề Section */}
        <div className="mb-6 md:mb-8">
          <h2
            id="categories-heading"
            className="text-2xl font-bold tracking-tight text-foreground md:text-3xl"
          >
            Khám phá theo danh mục
          </h2>
        </div>

        {/* Lưới danh mục: Mobile 4 cột, Desktop 8 cột */}
        <div className="grid grid-cols-4 gap-3 sm:gap-4 md:grid-cols-8">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <Link
                key={category.name}
                href={category.href}
                className="group flex flex-col items-center justify-start gap-2 rounded-2xl border border-transparent p-2 text-center transition-all duration-300 hover:-translate-y-1 hover:border-border md:gap-3 md:p-4"
                aria-label={`Xem các sự kiện thuộc danh mục ${category.name}`}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-card transition-transform duration-300 group-hover:scale-110 md:h-16 md:w-16 md:bg-card">
                  <Icon
                    className={`h-5 w-5 md:h-8 md:w-8 ${category.color}`}
                    aria-hidden="true"
                  />
                </div>
                <span className="text-[10px] font-semibold leading-tight text-foreground transition-colors group-hover:text-primary md:text-sm">
                  {category.name}
                </span>
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
