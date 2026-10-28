import { Plus, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function TicketPromoCodesPage() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base sm:text-lg font-semibold text-foreground">
            Mã khuyến mãi & Giảm giá
          </h2>
          <p className="text-xs text-muted-foreground">
            Tạo các mã giảm giá theo phần trăm hoặc số tiền cố định cho các nhóm khán giả.
          </p>
        </div>
        <Button variant="outline" size="sm">
          <Plus />
          <span>Tạo mã giảm giá</span>
        </Button>
      </div>

      <div className="text-center py-12 border border-dashed border-border rounded-xl space-y-2 bg-card/40">
        <div className="size-10 rounded-full bg-muted flex items-center justify-center mx-auto text-muted-foreground">
          <Tag className="size-5" />
        </div>
        <p className="text-sm font-medium text-foreground">
          Chưa có mã khuyến mãi nào
        </p>
        <p className="text-xs text-muted-foreground max-w-sm mx-auto">
          Tạo mã ưu đãi để kích cầu mua sắm sớm (Early Bird) hoặc dành riêng cho đối tác truyền thông.
        </p>
      </div>
    </div>
  );
}
