import { Plus, Package } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function TicketAddOnsPage() {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-base sm:text-lg font-semibold text-foreground">
            Tiện ích bổ sung (Add-ons)
          </h2>
          <p className="text-xs text-muted-foreground">
            Bán thêm các vật phẩm, đồ uống, áo thun hoặc dịch vụ kèm theo vé.
          </p>
        </div>
        <Button variant="outline" size="sm">
          <Plus />
          <span>Thêm tiện ích</span>
        </Button>
      </div>

      <div className="text-center py-12 border border-dashed border-border rounded-xl space-y-2 bg-card/40">
        <div className="size-10 rounded-full bg-muted flex items-center justify-center mx-auto text-muted-foreground">
          <Package className="size-5" />
        </div>
        <p className="text-sm font-medium text-foreground">
          Chưa có tiện ích bổ sung nào
        </p>
        <p className="text-xs text-muted-foreground max-w-sm mx-auto">
          Tăng doanh thu sự kiện bằng cách cung cấp các gói tiện ích hoặc hàng hóa lưu niệm cho khán giả.
        </p>
      </div>
    </div>
  );
}
