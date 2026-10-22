import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function MarketingPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs uppercase font-bold tracking-wider text-muted-foreground">
          Marketing
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground mt-1">
          Chiến dịch & Khuyến mãi
        </h1>
      </div>

      <Card>
        <CardContent className="flex flex-col items-center justify-center p-12 text-center">
          <Badge variant="outline" className="mb-3">
            Phân hệ Marketing
          </Badge>
          <p className="text-sm font-semibold text-foreground">
            Tạo mã giảm giá (Promo codes) và chiến dịch Email nhắc hẹn
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            Theo dõi nguồn khách mua vé từ Facebook, TikTok và Google.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
