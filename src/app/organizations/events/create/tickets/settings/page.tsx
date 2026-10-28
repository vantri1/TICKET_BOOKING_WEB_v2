import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";

export default function TicketSettingsPage() {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-base sm:text-lg font-semibold text-foreground">
          Cài đặt vé & Đơn hàng
        </h2>
        <p className="text-xs text-muted-foreground">
          Cấu hình chính sách hoàn tiền và giới hạn mua vé cho mỗi khách hàng.
        </p>
      </div>

      <Card className="transition-all ring-1 ring-foreground/10 p-0">
        <CardHeader className="py-4">
          <CardTitle className="text-sm font-semibold">
            Giới hạn vé mỗi đơn hàng
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 pt-0 pb-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <Label htmlFor="min-ticket">Số vé tối thiểu / đơn hàng</Label>
              <Input id="min-ticket" type="number" defaultValue="1" min="1" />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="max-ticket">Số vé tối đa / đơn hàng</Label>
              <Input id="max-ticket" type="number" defaultValue="10" min="1" />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
