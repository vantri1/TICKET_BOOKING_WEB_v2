import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function OrdersManagementPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs uppercase font-bold tracking-wider text-muted-foreground">
          Đơn hàng
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground mt-1">
          Quản lý đơn hàng
        </h1>
      </div>

      <Card>
        <CardContent className="flex flex-col items-center justify-center p-12 text-center">
          <Badge variant="outline" className="mb-3">
            Phân hệ Quản lý đơn hàng
          </Badge>
          <p className="text-sm font-semibold text-foreground">
            Quản lý thông tin người mua
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            Theo dõi đơn hàng đã thanh toán và hành vi khách hàng.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
