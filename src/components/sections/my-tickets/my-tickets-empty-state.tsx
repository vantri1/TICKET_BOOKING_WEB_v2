import Link from "next/link";
import { TicketX, SearchX, Compass } from "lucide-react";
import { cn } from "cn";

import { Button, buttonVariants } from "@/components/ui/button";

interface MyTicketsEmptyStateProps {
  searchQuery?: string;
  onClearSearch?: () => void;
}

export function MyTicketsEmptyState({
  searchQuery,
  onClearSearch,
}: MyTicketsEmptyStateProps) {
  const isSearching = Boolean(searchQuery && searchQuery.trim() !== "");

  return (
    <div className="flex min-h-90 flex-col items-center justify-center rounded-2xl border border-dashed border-border/80 bg-card/20 px-4 py-16 text-center">
      {/* Icon minh họa */}
      <div className="flex size-16 items-center justify-center rounded-2xl bg-muted/60 text-muted-foreground ring-1 ring-border/50">
        {isSearching ? (
          <SearchX className="size-8" />
        ) : (
          <TicketX className="size-8" />
        )}
      </div>

      {/* Thông điệp */}
      <div className="mt-5 max-w-sm space-y-1.5">
        <h3 className="font-heading text-lg font-bold text-foreground">
          {isSearching
            ? "Không tìm thấy vé phù hợp"
            : "Chưa có vé nào trong mục này"}
        </h3>
        <p className="text-xs text-muted-foreground leading-relaxed">
          {isSearching
            ? `Không có vé nào khớp với từ khóa "${searchQuery}". Vui lòng thử tìm với mã vé hoặc tên sự kiện khác.`
            : "Bạn chưa có vé nào ở danh mục này. Hãy khám phá ngay các sự kiện âm nhạc, thể thao và nghệ thuật hot nhất!"}
        </p>
      </div>

      {/* Hành động CTA */}
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        {isSearching && onClearSearch ? (
          <Button variant="outline" size="sm" onClick={onClearSearch}>
            Xóa tìm kiếm
          </Button>
        ) : (
          <Link
            href="/events"
            className={cn(buttonVariants({ variant: "default", size: "sm" }))}
          >
            <Compass className="size-4 mr-1.5" />
            Khám phá sự kiện ngay
          </Link>
        )}
      </div>
    </div>
  );
}
