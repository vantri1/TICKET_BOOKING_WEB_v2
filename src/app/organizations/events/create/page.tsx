import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function BuildEventPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-xl font-bold tracking-tight sm:text-2xl">
          Build event page
        </h2>
        <p className="text-xs text-muted-foreground sm:text-sm">
          Thiết lập trang thông tin sự kiện với các khối thẻ Card chuẩn
          Eventbrite.
        </p>
      </div>

      <div className="rounded-xl border border-dashed border-border p-8 text-center space-y-3 bg-muted/20">
        <p className="text-sm font-medium text-foreground">
          Khung làm việc bước 1: Thông tin cơ bản, Thời gian & Địa điểm 2 cột,
          Tiện ích
        </p>
        <div className="pt-2">
          <Link
            href="/organizations/events/create/tickets"
            className={cn(buttonVariants({ variant: "default" }))}
          >
            Lưu & Tiếp tục: Sang bước Tạo vé (Add tickets) ➔
          </Link>
        </div>
      </div>
    </div>
  );
}
