import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function FinancePage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs uppercase font-bold tracking-wider text-muted-foreground">
          Tài chính
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground mt-1">
          Tài chính & Quyết toán
        </h1>
      </div>

      <Card>
        <CardContent className="flex flex-col items-center justify-center p-12 text-center">
          <Badge variant="outline" className="mb-3">
            Phân hệ Tài chính
          </Badge>
          <p className="text-sm font-semibold text-foreground">
            Quản lý tài khoản ngân hàng nhận tiền và lịch sử giải ngân
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            Xem hóa đơn dịch vụ và quyết toán doanh thu định kỳ.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
