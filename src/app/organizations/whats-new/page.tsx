import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function WhatsNewPage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs uppercase font-bold tracking-wider text-muted-foreground">
          Cập nhật
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground mt-1">
          Có gì mới (Updates)
        </h1>
      </div>

      <Card>
        <CardContent className="flex flex-col items-center justify-center p-12 text-center">
          <Badge variant="outline" className="mb-3">
            Nhật ký cập nhật
          </Badge>
          <p className="text-sm font-semibold text-foreground">
            Các tính năng mới nhất vừa được phát hành cho Ban tổ chức
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            TicketLuxe liên tục cải tiến hệ thống để tối ưu trải nghiệm bán vé
            của bạn.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
