import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function CheckinManagementPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs uppercase font-bold tracking-wider text-muted-foreground">
          Soát vé
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground mt-1">
          Cổng soát vé thời gian thực
        </h1>
      </div>

      <Card>
        <CardContent className="flex flex-col items-center justify-center p-12 text-center">
          <Badge variant="outline" className="mb-3">
            Phân hệ Soát vé
          </Badge>
          <p className="text-sm font-semibold text-foreground">
            Cổng soát vé check-in thời gian thực
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            Kết nối với mã QR xuất trình của người mua.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
