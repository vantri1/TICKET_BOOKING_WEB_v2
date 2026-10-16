"use client";

import * as React from "react";
import { Search, MapPin, Calendar, SlidersHorizontal } from "lucide-react";
import { Container } from "@/components/layout/container";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cities } from "@/data/home";
import { eventCategories, sortOptions, dateFilterOptions } from "@/data/events";

export function EventsFilterSection() {
  const [selectedCategory, setSelectedCategory] = React.useState("all");

  return (
    <section
      aria-labelledby="events-filter-heading"
      className="w-full py-4 md:py-6"
    >
      <Container>
        <h2 id="events-filter-heading" className="sr-only">
          Bộ lọc và tìm kiếm sự kiện
        </h2>

        <div className="flex flex-col gap-4">
          {/* ═══ 1. UNIFIED COMMAND CAPSULE ═══ */}
          <form
            action="/events"
            method="GET"
            className="group relative flex flex-col gap-2 rounded-2xl border border-border bg-card/50 p-2 backdrop-blur-xl transition-all duration-300 focus-within:border-primary/50 focus-within:ring-4 focus-within:ring-primary/10 lg:flex-row lg:items-center lg:rounded-full lg:p-1.5"
            aria-label="Thanh tìm kiếm sự kiện"
          >
            {/* Phân đoạn 1: Từ khóa tìm kiếm — Input chỉ bỏ viền để hợp nhất vào Capsule */}
            <div className="relative flex flex-1 items-center px-3">
              <Search
                className="size-4 shrink-0 text-muted-foreground transition-colors group-focus-within:text-primary"
                aria-hidden="true"
              />
              <Input
                name="q"
                type="text"
                placeholder="Tìm tên sự kiện, nghệ sĩ biểu diễn..."
                aria-label="Từ khóa tìm kiếm sự kiện"
                className="border-0 focus-visible:ring-0 dark:bg-transparent"
              />
            </div>

            {/* Vạch phân cách 1 */}
            <div className="hidden h-6 w-px bg-border/60 lg:block" />

            {/* Phân đoạn 2: Chọn địa điểm */}
            <div className="flex w-full items-center px-3 lg:w-44">
              <MapPin
                className="size-4 shrink-0 text-muted-foreground"
                aria-hidden="true"
              />
              <Select name="city">
                <SelectTrigger
                  aria-label="Chọn địa điểm"
                  className="w-full border-0 focus-visible:ring-0 dark:bg-transparent"
                >
                  <SelectValue placeholder="Tất cả địa điểm" />
                </SelectTrigger>
                {/* SelectContent để mặc định, để theme của Shadcn tự quản lý */}
                <SelectContent>
                  <SelectItem value="all">Tất cả địa điểm</SelectItem>
                  {cities.map((city) => (
                    <SelectItem key={city.value} value={city.value}>
                      {city.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Vạch phân cách 2 */}
            <div className="hidden h-6 w-px bg-border/60 lg:block" />

            {/* Phân đoạn 3: Chọn thời gian */}
            <div className="flex w-full items-center px-3 lg:w-44">
              <Calendar
                className="size-4 shrink-0 text-muted-foreground"
                aria-hidden="true"
              />
              <Select name="date">
                <SelectTrigger
                  aria-label="Chọn thời gian"
                  className="w-full border-0 focus-visible:ring-0 dark:bg-transparent"
                >
                  <SelectValue placeholder="Tất cả thời gian" />
                </SelectTrigger>
                <SelectContent>
                  {dateFilterOptions.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Vạch phân cách 3 */}
            <div className="hidden h-6 w-px bg-border/60 lg:block" />

            {/* Phân đoạn 4: Sắp xếp */}
            <div className="flex w-full items-center px-3 lg:w-40">
              <SlidersHorizontal
                className="size-4 shrink-0 text-muted-foreground"
                aria-hidden="true"
              />
              <Select name="sort">
                <SelectTrigger
                  aria-label="Sắp xếp sự kiện"
                  className="w-full border-0 focus-visible:ring-0 dark:bg-transparent"
                >
                  <SelectValue placeholder="Sắp xếp" />
                </SelectTrigger>
                <SelectContent>
                  {sortOptions.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Input ẩn lưu danh mục đã chọn */}
            <input type="hidden" name="category" value={selectedCategory} />

            {/* Nút Tìm kiếm — Chỉ cần px-6 để nút thon gọn */}
            <Button type="submit" size="default" className="px-6">
              Tìm kiếm
            </Button>
          </form>

          {/* ═══ 2. CATEGORY PILLS — Hoàn toàn tuân theo Shadcn Theme ═══ */}
          <div className="flex items-center gap-2 overflow-x-auto px-1 py-1 [-ms-overflow-style:none] scrollbar-none [&::-webkit-scrollbar]:hidden">
            {eventCategories.map((cat) => {
              const isActive = selectedCategory === cat.value;
              return (
                <Button
                  key={cat.value}
                  variant={isActive ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(cat.value)}
                  className="shrink-0"
                >
                  {cat.label}
                </Button>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
